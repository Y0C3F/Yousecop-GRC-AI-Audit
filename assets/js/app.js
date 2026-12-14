/* ============================================================================
   Yousecop-GRC-AI-Audit — Interactive Audit Engine, Scoring, PDF & XLSX Export
   ============================================================================ */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STORAGE_KEY = "yousecop_grc_audit_v2";
  const THEMES = ["obsidian-gold", "ember-flow", "violet-tracker", "cyber-cyan"];
  const STATUS_LABELS = {
    "not-started": "Not Started",
    "non-compliant": "Non-Compliant",
    partial: "Partial",
    compliant: "Compliant",
    na: "N/A"
  };

  let activeView = "dashboard";
  let activeTheme = "cyber-cyan";
  let activePackId = "pack-iso-dual";
  let modalCtrlId = null;

  // Persistent state
  let auditMap = {}; // { [ctrlId]: { status, maturity, owner, notes } }
  let phaseChecks = {}; // { "phase-1::0": true }
  let meta = {
    org: "Entreprise / Direction SI & IA",
    auditor: "Youssef Rhanem — Lead GRC & AI Auditor",
    scope: "Plateformes IA/LLM, Infrastructure Cloud, SMSI & Conformité Réglementaire",
    date: new Date().toISOString().slice(0, 10),
    summary:
      "Audit de maturité GRC couvrant la gouvernance IA (ISO 42001, NIST AI RMF, EU AI Act, OWASP LLM), la cybersécurité (ISO 27001, NIST CSF 2.0, CIS v8), la vie privée (RGPD, Loi 09-08) et la résilience opérationnelle (DORA, ISO 22301, BAM, Loi 05-20)."
  };

  function toast(msg) {
    document.querySelectorAll(".grc-toast").forEach((t) => t.remove());
    const el = document.createElement("div");
    el.className = "grc-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function loadState() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch {
      saved = null;
    }
    if (saved && saved.auditMap) {
      auditMap = saved.auditMap;
      phaseChecks = saved.phaseChecks || {};
      meta = { ...meta, ...(saved.meta || {}) };
      if (THEMES.includes(saved.theme)) activeTheme = saved.theme;
    } else {
      auditMap = {};
      window.GRC_CONTROLS.forEach((c) => {
        auditMap[c.id] = { status: "not-started", maturity: 0, owner: "", notes: "" };
      });
      phaseChecks = {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ auditMap, phaseChecks, meta, theme: activeTheme }));
    } catch {
      /* ignore quota errors */
    }
  }

  function seedBaseline(notify = true) {
    auditMap = {};
    window.GRC_CONTROLS.forEach((c) => {
      const mat = c.defaultStatus === "compliant" ? 4 : c.defaultStatus === "partial" ? 2 : c.defaultStatus === "non-compliant" ? 1 : 0;
      auditMap[c.id] = { status: c.defaultStatus || "not-started", maturity: mat, owner: "", notes: "" };
    });
    saveState();
    if (notify) {
      renderAll();
      toast("Baseline de démonstration rechargée");
    }
  }

  function resetBlankAudit() {
    auditMap = {};
    window.GRC_CONTROLS.forEach((c) => {
      auditMap[c.id] = { status: "not-started", maturity: 0, owner: "", notes: "" };
    });
    phaseChecks = {};
    saveState();
    renderAll();
    toast("Audit réinitialisé (tous les contrôles à Not Started)");
  }

  function getCtrlState(id) {
    return auditMap[id] || { status: "not-started", maturity: 0, owner: "", notes: "" };
  }

  function setCtrlState(id, patch) {
    auditMap[id] = { ...getCtrlState(id), ...patch };
    saveState();
  }

  // ── Scoring Helpers ────────────────────────────────────────────────────────
  function computeStats(controls) {
    let compliant = 0, partial = 0, nonComp = 0, notStarted = 0, na = 0;
    controls.forEach((c) => {
      const st = getCtrlState(c.id).status;
      if (st === "compliant") compliant++;
      else if (st === "partial") partial++;
      else if (st === "non-compliant") nonComp++;
      else if (st === "na") na++;
      else notStarted++;
    });
    const applicable = Math.max(1, controls.length - na);
    const score = Math.round(((compliant + partial * 0.5) / applicable) * 100);
    return { total: controls.length, compliant, partial, nonComp, notStarted, na, score };
  }

  function gradeFor(pct) {
    if (pct >= 85) return ["EXCELLENT", "var(--ok)"];
    if (pct >= 65) return ["BON / EN PROGRÈS", "var(--accent-2)"];
    if (pct >= 40) return ["MODÉRÉ", "var(--warn)"];
    return ["CRITIQUE", "var(--bad)"];
  }

  // ── Theme & Navigation ─────────────────────────────────────────────────────
  function setTheme(theme) {
    if (!THEMES.includes(theme)) return;
    activeTheme = theme;
    document.body.setAttribute("data-theme", theme);
    if ($("grc-theme-select")) $("grc-theme-select").value = theme;
    saveState();
  }

  const VIEW_TITLES = {
    dashboard: "Executive GRC & AI Audit Overview",
    frameworks: "Catalogue des 28 Normes & Référentiels",
    audit: "Studio d'Audit Interactif & Preuves",
    blueprint: "Cycle de Vie d'Audit (6 Phases) & Arbre Risque IA",
    checklists: "Checklists Rapides & Packs Combinés",
    reports: "Rapports Exécutifs PDF & Classeur Excel (.xlsx)"
  };

  function switchView(id) {
    if (!VIEW_TITLES[id]) return;
    activeView = id;
    document.querySelectorAll(".grc-view").forEach((v) => v.classList.toggle("active", v.id === `view-${id}`));
    document.querySelectorAll(".grc-nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
    $("grc-page-title").textContent = VIEW_TITLES[id];
    renderAll();
  }

  // ── Render: Dashboard ──────────────────────────────────────────────────────
  function renderDashboard() {
    const st = computeStats(window.GRC_CONTROLS);
    $("dash-score").textContent = `${st.score}%`;
    const [gradeTxt, gradeCol] = gradeFor(st.score);
    $("dash-grade").textContent = gradeTxt;
    $("dash-grade").style.color = gradeCol;

    const circ = 2 * Math.PI * 56;
    $("dash-ring").style.strokeDashoffset = String(circ * (1 - st.score / 100));

    $("kpi-compliant").textContent = String(st.compliant);
    $("kpi-partial").textContent = String(st.partial);
    $("kpi-noncomp").textContent = String(st.nonComp);
    $("kpi-pending").textContent = String(st.notStarted);

    // Category Cards
    $("dash-categories").innerHTML = window.GRC_CATEGORIES.map((cat) => {
      const ctrls = window.GRC_CONTROLS.filter((c) => c.cat === cat.id);
      const cst = computeStats(ctrls);
      const fwCount = window.GRC_FRAMEWORKS.filter((f) => f.cat === cat.id).length;
      return `
        <div class="grc-card space-y-2 cursor-pointer" data-cat-jump="${cat.id}">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold" style="color: var(--accent-2);">${esc(cat.short)}</span>
            <span class="font-mono text-sm font-extrabold">${cst.score}%</span>
          </div>
          <div class="text-[11px]" style="color: var(--text-muted);">${fwCount} normes · ${ctrls.length} contrôles</div>
          <div class="grc-bar-track"><div class="grc-bar-fill" style="width:${cst.score}%"></div></div>
          <div class="flex justify-between text-[10px] font-mono" style="color: var(--text-dim);">
            <span>OK: ${cst.compliant}</span>
            <span>Partiel: ${cst.partial}</span>
            <span>Écart: ${cst.nonComp}</span>
          </div>
        </div>`;
    }).join("");

    document.querySelectorAll("[data-cat-jump]").forEach((el) =>
      el.addEventListener("click", () => {
        $("aud-cat").value = el.dataset.catJump;
        $("aud-fw").value = "all";
        $("aud-pack").value = "all";
        switchView("audit");
      })
    );

    // Section 6 Objectives
    $("dash-objectives").innerHTML = window.GRC_OBJECTIVES.map((obj) => {
      const ctrls = window.GRC_CONTROLS.filter((c) => obj.frameworks.includes(c.fw));
      const ost = computeStats(ctrls);
      return `
        <button type="button" class="text-left p-3 rounded-xl border transition hover:scale-[1.01]" data-obj-id="${obj.id}" style="border-color: var(--border-subtle); background: var(--bg-input);">
          <div class="flex items-center justify-between mb-1">
            <span class="w-2.5 h-2.5 rounded-full" style="background:${obj.color}"></span>
            <span class="font-mono text-xs font-bold" style="color: var(--accent-2);">${ost.score}%</span>
          </div>
          <div class="text-xs font-bold leading-snug">${esc(obj.title)}</div>
          <div class="text-[11px] mt-1" style="color: var(--text-muted);">${esc(obj.subtitle)}</div>
        </button>`;
    }).join("");

    document.querySelectorAll("[data-obj-id]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const obj = window.GRC_OBJECTIVES.find((o) => o.id === btn.dataset.objId);
        if (!obj) return;
        $("aud-cat").value = "all";
        $("aud-fw").value = obj.frameworks[0] || "all";
        $("aud-pack").value = "all";
        switchView("audit");
        toast(`Scope appliqué : ${obj.title}`);
      })
    );

    // Heatmap
    $("dash-heatmap").innerHTML = window.GRC_FRAMEWORKS.map((fw) => {
      const ctrls = window.GRC_CONTROLS.filter((c) => c.fw === fw.id);
      const fst = computeStats(ctrls);
      const dots = ctrls
        .map((c) => {
          const cst = getCtrlState(c.id).status;
          return `<span class="grc-dot ${cst}" title="${esc(c.id)} — ${esc(c.title)} (${STATUS_LABELS[cst]})"></span>`;
        })
        .join("");
      return `
        <div class="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b" style="border-color: rgba(255,255,255,0.05);">
          <div class="min-w-[190px]">
            <button type="button" class="text-xs font-bold hover:underline text-left" data-fw-jump="${fw.id}">${esc(fw.name)}</button>
            <div class="text-[10px]" style="color: var(--text-dim);">${fst.compliant}/${ctrls.length} conformes (${fst.score}%)</div>
          </div>
          <div class="grc-dot-grid flex-1 justify-end">${dots}</div>
        </div>`;
    }).join("");

    document.querySelectorAll("[data-fw-jump]").forEach((b) =>
      b.addEventListener("click", () => {
        $("aud-cat").value = "all";
        $("aud-fw").value = b.dataset.fwJump;
        $("aud-pack").value = "all";
        switchView("audit");
      })
    );

    // Top Non-Compliant / Partial Priority Items
    const gaps = window.GRC_CONTROLS.filter((c) => {
      const s = getCtrlState(c.id).status;
      return s === "non-compliant" || (s === "partial" && c.priority === "Critical");
    });
    $("dash-nc-badge").textContent = `${gaps.filter((g) => getCtrlState(g.id).status === "non-compliant").length} écarts`;
    $("dash-remediation").innerHTML =
      gaps
        .slice(0, 12)
        .map((g) => {
          const stCode = getCtrlState(g.id).status;
          return `
            <div class="p-2.5 rounded-lg border flex items-start justify-between gap-2" style="border-color: var(--border-subtle); background: var(--bg-input);">
              <div>
                <div class="text-xs font-bold">${esc(g.id)} · ${esc(g.fwLabel)}</div>
                <div class="text-[11px]" style="color: var(--text-muted);">${esc(g.title)}</div>
              </div>
              <button type="button" class="grc-pill ${stCode} cursor-pointer" data-edit-ctrl="${g.id}">${STATUS_LABELS[stCode]}</button>
            </div>`;
        })
        .join("") || '<div class="text-xs" style="color: var(--ok);">Aucune non-conformité critique ouverte.</div>';

    bindEditModalButtons();
  }

  // ── Render: 28 Frameworks Catalog ──────────────────────────────────────────
  function renderFrameworks() {
    const catFilter = $("fw-cat-filter").value;
    const q = $("fw-search").value.trim().toLowerCase();
    const list = window.GRC_FRAMEWORKS.filter(
      (f) =>
        (catFilter === "all" || f.cat === catFilter) &&
        (!q || f.name.toLowerCase().includes(q) || f.scope.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q))
    );
    $("fw-count-label").textContent = `${list.length} / ${window.GRC_FRAMEWORKS.length} normes`;

    $("fw-grid").innerHTML = list
      .map((f) => {
        const ctrls = window.GRC_CONTROLS.filter((c) => c.fw === f.id);
        const fst = computeStats(ctrls);
        return `
          <div class="grc-card flex flex-col justify-between gap-3">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="grc-pill accent">${esc(f.scope)}</span>
                <span class="font-mono text-sm font-extrabold" style="color: var(--accent-2);">${fst.score}%</span>
              </div>
              <h3 class="text-base font-extrabold">${esc(f.name)}</h3>
              <p class="text-xs leading-relaxed" style="color: var(--text-muted);">${esc(f.desc)}</p>
            </div>
            <div class="space-y-2 pt-2 border-t" style="border-color: var(--border-subtle);">
              <div class="grc-bar-track"><div class="grc-bar-fill" style="width:${fst.score}%"></div></div>
              <div class="flex items-center justify-between text-[11px]">
                <span style="color: var(--text-dim);">${ctrls.length} contrôles · ${fst.compliant} OK · ${fst.nonComp} Écart</span>
                <button type="button" class="grc-btn sm" data-fw-open="${f.id}">Auditer →</button>
              </div>
            </div>
          </div>`;
      })
      .join("");

    document.querySelectorAll("[data-fw-open]").forEach((b) =>
      b.addEventListener("click", () => {
        $("aud-cat").value = "all";
        $("aud-fw").value = b.dataset.fwOpen;
        $("aud-pack").value = "all";
        switchView("audit");
      })
    );
  }

  // ── Render: In-App Audit Studio ────────────────────────────────────────────
  function getFilteredAuditControls() {
    const cat = $("aud-cat").value;
    const fw = $("aud-fw").value;
    const packId = $("aud-pack").value;
    const st = $("aud-status").value;
    const prio = $("aud-prio").value;
    const q = $("aud-search").value.trim().toLowerCase();
    const pack = window.GRC_PACKS.find((p) => p.id === packId);

    return window.GRC_CONTROLS.filter((c) => {
      if (cat !== "all" && c.cat !== cat) return false;
      if (fw !== "all" && c.fw !== fw) return false;
      if (pack && !pack.frameworks.includes(c.fw)) return false;
      const cs = getCtrlState(c.id);
      if (st !== "all" && cs.status !== st) return false;
      if (prio !== "all" && c.priority !== prio) return false;
      if (q && !`${c.id} ${c.fwLabel} ${c.domain} ${c.title} ${c.auditCheck} ${c.evidenceReq}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderAuditStudio() {
    const items = getFilteredAuditControls();
    const st = computeStats(items);
    $("aud-summary").textContent = `${items.length} contrôles affichés · Score périmètre: ${st.score}% (${st.compliant} Conformes, ${st.partial} Partiels, ${st.nonComp} Non-Conformes)`;

    $("aud-table-body").innerHTML =
      items
        .map((c) => {
          const cs = getCtrlState(c.id);
          const prioColor = c.priority === "Critical" ? "var(--bad)" : c.priority === "High" ? "var(--warn)" : "var(--info)";
          return `
            <tr>
              <td class="whitespace-nowrap">
                <div class="font-mono font-bold text-xs" style="color: var(--accent-2);">${esc(c.id)}</div>
                <div class="text-[11px]" style="color: var(--text-muted);">${esc(c.fwLabel)}</div>
                <div class="text-[10px]" style="color: var(--text-dim);">${esc(c.domain)}</div>
              </td>
              <td class="max-w-md">
                <div class="font-bold text-xs">${esc(c.title)}</div>
                <div class="text-[11px] mt-0.5" style="color: var(--text-muted);">${esc(c.auditCheck)}</div>
                <div class="text-[10px] mt-0.5 font-mono" style="color: var(--text-dim);">Preuve: ${esc(c.evidenceReq)}</div>
              </td>
              <td><span class="grc-pill" style="color:${prioColor};border-color:${prioColor}55;background:${prioColor}18;">${esc(c.priority)}</span></td>
              <td>
                <select class="grc-select text-xs aud-row-status" data-id="${c.id}">
                  <option value="not-started" ${cs.status === "not-started" ? "selected" : ""}>Not Started</option>
                  <option value="non-compliant" ${cs.status === "non-compliant" ? "selected" : ""}>Non-Compliant</option>
                  <option value="partial" ${cs.status === "partial" ? "selected" : ""}>Partial</option>
                  <option value="compliant" ${cs.status === "compliant" ? "selected" : ""}>Compliant</option>
                  <option value="na" ${cs.status === "na" ? "selected" : ""}>N/A</option>
                </select>
              </td>
              <td>
                <select class="grc-select text-xs aud-row-mat" data-id="${c.id}">
                  ${[0, 1, 2, 3, 4, 5].map((m) => `<option value="${m}" ${Number(cs.maturity) === m ? "selected" : ""}>M${m}</option>`).join("")}
                </select>
              </td>
              <td>
                <input class="grc-input text-xs w-28 aud-row-owner" data-id="${c.id}" value="${esc(cs.owner)}" placeholder="Owner..." />
              </td>
              <td>
                <button type="button" class="grc-btn sm ${cs.notes ? "" : "ghost"}" data-edit-ctrl="${c.id}">
                  ${cs.notes ? "Constat ✓" : "Notes / Preuve"}
                </button>
              </td>
            </tr>`;
        })
        .join("") || '<tr><td colspan="7" class="text-center py-8" style="color: var(--text-muted);">Aucun contrôle ne correspond aux filtres sélectionnés.</td></tr>';

    document.querySelectorAll(".aud-row-status").forEach((sel) =>
      sel.addEventListener("change", () => {
        const val = sel.value;
        const autoMat = val === "compliant" ? 4 : val === "partial" ? 2 : val === "non-compliant" ? 1 : 0;
        setCtrlState(sel.dataset.id, { status: val, maturity: autoMat });
        renderAuditStudio();
      })
    );
    document.querySelectorAll(".aud-row-mat").forEach((sel) =>
      sel.addEventListener("change", () => {
        setCtrlState(sel.dataset.id, { maturity: Number(sel.value) });
      })
    );
    document.querySelectorAll(".aud-row-owner").forEach((inp) =>
      inp.addEventListener("change", () => {
        setCtrlState(inp.dataset.id, { owner: inp.value.trim() });
      })
    );
    bindEditModalButtons();
  }

  // ── Render: Blueprint & AI Risk Decision Tree ──────────────────────────────
  function renderBlueprint() {
    let totalSteps = 0;
    let doneSteps = 0;
    window.GRC_AUDIT_PHASES.forEach((p) => {
      p.steps.forEach((_, idx) => {
        totalSteps++;
        if (phaseChecks[`${p.id}::${idx}`]) doneSteps++;
      });
    });
    const overallPct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
    $("bp-overall-pct").textContent = `${overallPct}% (${doneSteps}/${totalSteps})`;

    $("bp-phases-grid").innerHTML = window.GRC_AUDIT_PHASES.map((p) => {
      const done = p.steps.filter((_, idx) => phaseChecks[`${p.id}::${idx}`]).length;
      const pct = Math.round((done / p.steps.length) * 100);
      const stepsHtml = p.steps
        .map((s, idx) => {
          const key = `${p.id}::${idx}`;
          const checked = !!phaseChecks[key];
          return `
            <label class="flex items-start gap-2 text-xs cursor-pointer py-1">
              <input type="checkbox" class="mt-0.5 bp-step-chk" data-key="${key}" ${checked ? "checked" : ""} />
              <span style="color:${checked ? "var(--text-dim)" : "var(--text-main)"};${checked ? "text-decoration:line-through;" : ""}">${esc(s)}</span>
            </label>`;
        })
        .join("");
      return `
        <div class="grc-card space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="grc-pill accent">PHASE ${p.num} · ${esc(p.duration)}</span>
            <span class="font-mono text-xs font-bold" style="color: var(--accent-2);">${pct}%</span>
          </div>
          <h3 class="text-sm font-extrabold">${esc(p.title)}</h3>
          <p class="text-[11.5px]" style="color: var(--text-muted);">${esc(p.desc)}</p>
          <div class="grc-bar-track"><div class="grc-bar-fill" style="width:${pct}%"></div></div>
          <div class="pt-1 space-y-0.5">${stepsHtml}</div>
        </div>`;
    }).join("");

    document.querySelectorAll(".bp-step-chk").forEach((chk) =>
      chk.addEventListener("change", () => {
        phaseChecks[chk.dataset.key] = chk.checked;
        saveState();
        renderBlueprint();
      })
    );

    updateAITree();
  }

  function updateAITree() {
    const proh = $("tree-prohibited")?.checked;
    const high = $("tree-high-infra")?.checked;
    const gpai = $("tree-gpai")?.checked;
    const pii = $("tree-pii")?.checked;

    const badge = $("ai-tree-badge");
    const verdict = $("ai-tree-verdict");
    const obList = $("ai-tree-obligations");
    const obligations = [];

    if (proh) {
      badge.textContent = "RISQUE INACCEPTABLE (INTERDIT)";
      badge.className = "grc-pill non-compliant";
      verdict.textContent = "Déploiement interdit par l'Article 5 de l'EU AI Act — Arrêt immédiat requis.";
      obligations.push("Décommissionner ou reconcevoir le cas d'usage avant toute mise en production.");
      obligations.push("Documenter l'avis juridique & AIIA (ISO/IEC 42005).");
    } else if (high) {
      badge.textContent = "HAUT RISQUE (ANNEXE III)";
      badge.className = "grc-pill partial";
      verdict.textContent = "Système IA à Haut Risque — Audit de conformité obligatoire avant mise sur le marché.";
      obligations.push("Système de management des risques continu (EU AI Act Art. 9 + ISO/IEC 23894 + ISO 42001).");
      obligations.push("Gouvernance des données sans biais (Art. 10) et Documentation Technique Annexe IV (Art. 11).");
      obligations.push("Supervision humaine effective (Human-in-the-Loop Art. 14) et marquage CE.");
    } else if (gpai) {
      badge.textContent = "RISQUE LIMITÉ / GPAI";
      badge.className = "grc-pill accent";
      verdict.textContent = "Système GPAI / IA Générative — Obligations de transparence & AppSec LLM.";
      obligations.push("Mentionner clairement l'interaction IA et marquer les contenus générés (EU AI Act Art. 50).");
      obligations.push("Auditer les 10 vulnérabilités OWASP Top 10 LLM (Prompt Injection, fuite PII, Excessive Agency).");
    } else {
      badge.textContent = "RISQUE MINIMAL";
      badge.className = "grc-pill compliant";
      verdict.textContent = "Système à Risque Minimal — Bonnes pratiques volontaires recommandées.";
      obligations.push("Appliquer les principes de fiabilité ISO/IEC 24028 et la veille de dérive MLOps.");
    }

    if (pii) {
      obligations.push("Réaliser une AIPD/DPIA (RGPD Art. 35), ISO/IEC 27701 & obtenir autorisation/transfert CNDP (Loi 09-08 Maroc).");
    }

    obList.innerHTML = obligations.map((o) => `<li>${esc(o)}</li>`).join("");
  }

  // ── Render: Checklists & Packs ─────────────────────────────────────────────
  function renderChecklists() {
    $("chk-pack-buttons").innerHTML = window.GRC_PACKS.map(
      (p) => `<button type="button" class="grc-btn ${p.id === activePackId ? "" : "ghost"} sm" data-chk-pack="${p.id}">${esc(p.name)}</button>`
    ).join("");

    document.querySelectorAll("[data-chk-pack]").forEach((b) =>
      b.addEventListener("click", () => {
        activePackId = b.dataset.chkPack;
        renderChecklists();
      })
    );

    const pack = window.GRC_PACKS.find((p) => p.id === activePackId) || window.GRC_PACKS[0];
    const items = window.GRC_CONTROLS.filter((c) => pack.frameworks.includes(c.fw));
    $("chk-list").innerHTML = items
      .map((c) => {
        const cs = getCtrlState(c.id);
        const checked = cs.status === "compliant";
        return `
          <label class="grc-card flex items-start gap-3 cursor-pointer">
            <input type="checkbox" class="mt-1 chk-toggle" data-id="${c.id}" ${checked ? "checked" : ""} />
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs font-bold" style="color: var(--accent-2);">${esc(c.id)} · ${esc(c.fwLabel)}</span>
                <span class="grc-pill ${cs.status}">${STATUS_LABELS[cs.status]}</span>
              </div>
              <div class="text-xs font-bold mt-1">${esc(c.title)}</div>
              <div class="text-[11px] mt-0.5" style="color: var(--text-muted);">${esc(c.auditCheck)}</div>
            </div>
          </label>`;
      })
      .join("");

    document.querySelectorAll(".chk-toggle").forEach((chk) =>
      chk.addEventListener("change", () => {
        setCtrlState(chk.dataset.id, { status: chk.checked ? "compliant" : "not-started", maturity: chk.checked ? 4 : 0 });
        renderChecklists();
      })
    );
  }

  // ── Render: Reports & Export Center ────────────────────────────────────────
  function syncMetaInputs() {
    if ($("rep-org")) $("rep-org").value = meta.org;
    if ($("rep-auditor")) $("rep-auditor").value = meta.auditor;
    if ($("rep-scope")) $("rep-scope").value = meta.scope;
    if ($("rep-date")) $("rep-date").value = meta.date;
    if ($("rep-summary")) $("rep-summary").value = meta.summary;
  }

  function readMetaInputs() {
    meta.org = $("rep-org")?.value.trim() || meta.org;
    meta.auditor = $("rep-auditor")?.value.trim() || meta.auditor;
    meta.scope = $("rep-scope")?.value.trim() || meta.scope;
    meta.date = $("rep-date")?.value || meta.date;
    meta.summary = $("rep-summary")?.value.trim() || meta.summary;
    saveState();
  }

  function renderReports() {
    syncMetaInputs();
    const st = computeStats(window.GRC_CONTROLS);
    $("rep-preview-stats").innerHTML =
      `Score Global: <strong style="color:var(--accent-2)">${st.score}%</strong> | Normes: <strong>${window.GRC_FRAMEWORKS.length}</strong> | Contrôles: <strong>${st.total}</strong><br/>` +
      `Conformes: ${st.compliant} · Partiels: ${st.partial} · Non-Conformes: ${st.nonComp} · Not Started: ${st.notStarted}`;
  }

  // ── Export: Multi-Sheet Excel (.xlsx) ──────────────────────────────────────
  function exportExcelXlsx() {
    readMetaInputs();
    const st = computeStats(window.GRC_CONTROLS);
    const fname = `Yousecop_GRC_AI_Audit_${meta.date || new Date().toISOString().slice(0, 10)}.xlsx`;

    if (typeof XLSX === "undefined") {
      // CSV fallback if SheetJS CDN unavailable
      const rows = ["ID;Norme;Catégorie;Domaine;Contrôle;Priorité;Statut;Maturité;Responsable;Constats"]
        .concat(
          window.GRC_CONTROLS.map((c) => {
            const cs = getCtrlState(c.id);
            return `"${c.id}";"${c.fwLabel}";"${c.cat}";"${c.domain}";"${c.title.replace(/"/g, '""')}";"${c.priority}";"${STATUS_LABELS[cs.status]}";"M${cs.maturity}";"${cs.owner.replace(/"/g, '""')}";"${cs.notes.replace(/"/g, '""')}"`;
          })
        )
        .join("\n");
      const blob = new Blob(["\uFEFF" + rows], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname.replace(".xlsx", ".csv");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Export CSV généré (librairie XLSX hors ligne)");
      return;
    }

    const wb = XLSX.utils.book_new();

    // Sheet 1: Executive Summary
    const summaryRows = [
      { Indicateur: "Organisation Auditée", Valeur: meta.org },
      { Indicateur: "Lead Auditor", Valeur: meta.auditor },
      { Indicateur: "Périmètre", Valeur: meta.scope },
      { Indicateur: "Date d'Audit", Valeur: meta.date },
      { Indicateur: "Score Global de Conformité (%)", Valeur: st.score },
      { Indicateur: "Contrôles Conformes", Valeur: st.compliant },
      { Indicateur: "Contrôles Partiels", Valeur: st.partial },
      { Indicateur: "Non-Conformités", Valeur: st.nonComp },
      { Indicateur: "Non Démarrés", Valeur: st.notStarted },
      { Indicateur: "Synthèse", Valeur: meta.summary }
    ];
    window.GRC_FRAMEWORKS.forEach((f) => {
      const fst = computeStats(window.GRC_CONTROLS.filter((c) => c.fw === f.id));
      summaryRows.push({ Indicateur: `Norme: ${f.name}`, Valeur: `${fst.score}% (${fst.compliant}/${fst.total} conformes, ${fst.nonComp} écarts)` });
    });
    const ws1 = XLSX.utils.json_to_sheet(summaryRows);
    ws1["!cols"] = [{ wch: 36 }, { wch: 70 }];
    XLSX.utils.book_append_sheet(wb, ws1, "Executive Summary");

    // Sheet 2: All Controls Audit
    const ctrlRows = window.GRC_CONTROLS.map((c) => {
      const cs = getCtrlState(c.id);
      return {
        ID: c.id,
        Norme: c.fwLabel,
        Catégorie: c.cat.toUpperCase(),
        Domaine: c.domain,
        Contrôle: c.title,
        Vérification_Audit: c.auditCheck,
        Preuve_Attendue: c.evidenceReq,
        Priorité: c.priority,
        Statut: STATUS_LABELS[cs.status],
        Maturité: `M${cs.maturity}`,
        Responsable: cs.owner,
        Constats_et_CAPA: cs.notes
      };
    });
    const ws2 = XLSX.utils.json_to_sheet(ctrlRows);
    ws2["!cols"] = [{ wch: 14 }, { wch: 24 }, { wch: 12 }, { wch: 20 }, { wch: 40 }, { wch: 48 }, { wch: 32 }, { wch: 10 }, { wch: 15 }, { wch: 10 }, { wch: 18 }, { wch: 36 }];
    XLSX.utils.book_append_sheet(wb, ws2, "All Controls Audit");

    // Sheet 3: Non-Conformities CAPA
    const capaRows = window.GRC_CONTROLS.filter((c) => {
      const s = getCtrlState(c.id).status;
      return s === "non-compliant" || s === "partial";
    }).map((c) => {
      const cs = getCtrlState(c.id);
      return {
        ID: c.id,
        Norme: c.fwLabel,
        Priorité: c.priority,
        Statut: STATUS_LABELS[cs.status],
        Contrôle: c.title,
        Responsable: cs.owner || "À assigner",
        Plan_Action_CAPA: cs.notes || `Mettre en conformité : ${c.evidenceReq}`
      };
    });
    const ws3 = XLSX.utils.json_to_sheet(capaRows.length ? capaRows : [{ Info: "Aucune non-conformité ouverte" }]);
    ws3["!cols"] = [{ wch: 14 }, { wch: 24 }, { wch: 12 }, { wch: 15 }, { wch: 42 }, { wch: 20 }, { wch: 48 }];
    XLSX.utils.book_append_sheet(wb, ws3, "Non-Conformities CAPA");

    // Sheet 4: Audit Phases
    const phaseRows = [];
    window.GRC_AUDIT_PHASES.forEach((p) => {
      p.steps.forEach((step, idx) => {
        phaseRows.push({
          Phase: `${p.num} — ${p.title}`,
          Durée: p.duration,
          Étape: step,
          Complété: phaseChecks[`${p.id}::${idx}`] ? "OUI" : "NON"
        });
      });
    });
    const ws4 = XLSX.utils.json_to_sheet(phaseRows);
    ws4["!cols"] = [{ wch: 34 }, { wch: 12 }, { wch: 62 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(wb, ws4, "Audit Phases");

    XLSX.writeFile(wb, fname);
    toast(`Classeur Excel exporté : ${fname}`);
  }

  // ── Export: Executive PDF Report ───────────────────────────────────────────
  function exportExecutivePdf() {
    readMetaInputs();
    const st = computeStats(window.GRC_CONTROLS);
    const [gradeTxt] = gradeFor(st.score);

    const fwRows = window.GRC_FRAMEWORKS.map((f) => {
      const fst = computeStats(window.GRC_CONTROLS.filter((c) => c.fw === f.id));
      return `<tr><td><strong>${esc(f.name)}</strong></td><td>${esc(f.scope)}</td><td>${fst.total}</td><td>${fst.compliant}</td><td>${fst.partial}</td><td>${fst.nonComp}</td><td><strong>${fst.score}%</strong></td></tr>`;
    }).join("");

    const capaRows = window.GRC_CONTROLS.filter((c) => ["non-compliant", "partial"].includes(getCtrlState(c.id).status))
      .slice(0, 45)
      .map((c) => {
        const cs = getCtrlState(c.id);
        return `<tr><td class="mono">${esc(c.id)}</td><td>${esc(c.fwLabel)}</td><td>${esc(c.priority)}</td><td>${esc(STATUS_LABELS[cs.status])}</td><td>${esc(c.title)}</td><td>${esc(cs.notes || c.evidenceReq)}</td></tr>`;
      })
      .join("");

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Rapport Exécutif d'Audit GRC &amp; IA — ${esc(meta.org)}</title>
  <style>
    body { font-family: "Segoe UI", Roboto, sans-serif; color: #111827; margin: 28px; line-height: 1.45; }
    .hdr { border-bottom: 3px solid #b47b2b; padding-bottom: 12px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: flex-end; }
    .hdr h1 { margin: 0; font-size: 22px; color: #0f172a; }
    .sub { font-size: 12px; color: #475569; }
    .kpis { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 16px 0; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; background: #f8fafc; }
    .kpi .l { font-size: 10px; text-transform: uppercase; color: #64748b; }
    .kpi .v { font-size: 20px; font-weight: 800; color: #0f172a; margin-top: 2px; }
    h2 { font-size: 14px; margin: 20px 0 8px; border-left: 4px solid #b47b2b; padding-left: 8px; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 16px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
    .mono { font-family: ui-monospace, Menlo, monospace; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <h1>Rapport Exécutif d'Audit GRC &amp; Intelligence Artificielle</h1>
      <div class="sub"><strong>Organisation :</strong> ${esc(meta.org)} · <strong>Auditeur :</strong> ${esc(meta.auditor)}</div>
      <div class="sub"><strong>Périmètre :</strong> ${esc(meta.scope)}</div>
    </div>
    <div class="sub mono">${esc(meta.date)}</div>
  </div>
  <p style="font-size:12.5px;background:#fefce8;border:1px solid #fde68a;padding:10px;border-radius:8px;">${esc(meta.summary)}</p>
  <div class="kpis">
    <div class="kpi"><div class="l">Health Score</div><div class="v">${st.score}%</div><div class="sub">${gradeTxt}</div></div>
    <div class="kpi"><div class="l">Conformes</div><div class="v">${st.compliant}</div></div>
    <div class="kpi"><div class="l">Partiels</div><div class="v">${st.partial}</div></div>
    <div class="kpi"><div class="l">Non-Conformes</div><div class="v">${st.nonComp}</div></div>
    <div class="kpi"><div class="l">Contrôles Total</div><div class="v">${st.total}</div></div>
  </div>
  <h2>Synthèse par Norme &amp; Référentiel (28 Standards)</h2>
  <table><thead><tr><th>Référentiel</th><th>Portée</th><th>Contrôles</th><th>Conformes</th><th>Partiels</th><th>Écarts</th><th>Score</th></tr></thead><tbody>${fwRows}</tbody></table>
  <h2>Plan de Remédiation &amp; Non-Conformités Prioritaires (CAPA)</h2>
  <table><thead><tr><th>ID</th><th>Norme</th><th>Priorité</th><th>Statut</th><th>Contrôle</th><th>Constat / Action</th></tr></thead><tbody>${capaRows || '<tr><td colspan="6">Aucune non-conformité ouverte.</td></tr>'}</tbody></table>
</body>
</html>`;

    const win = window.open("", "_blank", "width=1020,height=800");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 250);
      toast("Rapport PDF ouvert — sélectionnez 'Enregistrer au format PDF'");
    } else {
      const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Yousecop_GRC_AI_Report_${meta.date}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Popup bloquée — rapport imprimable téléchargé en HTML");
    }
  }

  // ── Control Modal ──────────────────────────────────────────────────────────
  function openEditModal(ctrlId) {
    const c = window.GRC_CONTROLS.find((x) => x.id === ctrlId);
    if (!c) return;
    modalCtrlId = ctrlId;
    const cs = getCtrlState(ctrlId);
    $("md-ctrl-id").textContent = `${c.id} · ${c.fwLabel} (${c.domain})`;
    $("md-ctrl-title").textContent = c.title;
    $("md-ctrl-check").textContent = c.auditCheck;
    $("md-ctrl-evidence").textContent = c.evidenceReq;
    $("md-status").value = cs.status;
    $("md-maturity").value = String(cs.maturity ?? 0);
    $("md-owner").value = cs.owner || "";
    $("md-notes").value = cs.notes || "";
    $("ctrl-modal").classList.remove("hidden");
    $("ctrl-modal").classList.add("flex");
  }

  function closeEditModal() {
    modalCtrlId = null;
    $("ctrl-modal").classList.add("hidden");
    $("ctrl-modal").classList.remove("flex");
  }

  function bindEditModalButtons() {
    document.querySelectorAll("[data-edit-ctrl]").forEach((btn) =>
      btn.addEventListener("click", () => openEditModal(btn.dataset.editCtrl))
    );
  }

  // ── Master Render ──────────────────────────────────────────────────────────
  function renderAll() {
    if ($("sb-ctrl-count")) $("sb-ctrl-count").textContent = String(window.GRC_CONTROLS.length);
    if (activeView === "dashboard") renderDashboard();
    else if (activeView === "frameworks") renderFrameworks();
    else if (activeView === "audit") renderAuditStudio();
    else if (activeView === "blueprint") renderBlueprint();
    else if (activeView === "checklists") renderChecklists();
    else if (activeView === "reports") renderReports();
  }

  function clearFilters() {
    $("fw-cat-filter").value = "all";
    $("fw-search").value = "";
    $("aud-cat").value = "all";
    $("aud-fw").value = "all";
    $("aud-pack").value = "all";
    $("aud-status").value = "all";
    $("aud-prio").value = "all";
    $("aud-search").value = "";
    renderAll();
    toast("Filtres réinitialisés");
  }

  // ── Bootstrap ──────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    setTheme(activeTheme);
    if (typeof lucide !== "undefined") lucide.createIcons();

    // Populate filter dropdowns
    window.GRC_CATEGORIES.forEach((cat) => {
      const o1 = new Option(cat.label, cat.id);
      const o2 = new Option(cat.label, cat.id);
      $("fw-cat-filter").appendChild(o1);
      $("aud-cat").appendChild(o2);
    });
    window.GRC_FRAMEWORKS.forEach((fw) => {
      $("aud-fw").appendChild(new Option(`${fw.name} (${fw.scope})`, fw.id));
    });
    window.GRC_PACKS.forEach((pk) => {
      $("aud-pack").appendChild(new Option(pk.name, pk.id));
    });

    // Navigation
    document.querySelectorAll(".grc-nav-btn[data-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
    document.querySelectorAll("[data-jump-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.jumpView)));

    // Topbar actions
    $("grc-theme-select").addEventListener("change", (e) => setTheme(e.target.value));
    $("btn-top-pdf").addEventListener("click", exportExecutivePdf);
    $("btn-top-xlsx").addEventListener("click", exportExcelXlsx);
    $("btn-clear-filters").addEventListener("click", clearFilters);

    // Frameworks filters
    $("fw-cat-filter").addEventListener("change", renderFrameworks);
    $("fw-search").addEventListener("input", renderFrameworks);

    // Audit studio filters & actions
    ["aud-cat", "aud-fw", "aud-pack", "aud-status", "aud-prio"].forEach((id) => $(id).addEventListener("change", renderAuditStudio));
    $("aud-search").addEventListener("input", renderAuditStudio);
    $("btn-audit-mark-view").addEventListener("click", () => {
      const items = getFilteredAuditControls();
      items.forEach((c) => setCtrlState(c.id, { status: "compliant", maturity: 4 }));
      renderAuditStudio();
      toast(`${items.length} contrôles marqués "Compliant"`);
    });
    $("btn-audit-reset-blank").addEventListener("click", resetBlankAudit);
    $("btn-audit-seed-demo").addEventListener("click", () => seedBaseline(true));

    // AI Tree toggles
    ["tree-prohibited", "tree-high-infra", "tree-gpai", "tree-pii"].forEach((id) => $(id).addEventListener("change", updateAITree));

    // Reports & Export
    $("btn-rep-pdf").addEventListener("click", exportExecutivePdf);
    $("btn-rep-xlsx").addEventListener("click", exportExcelXlsx);
    $("btn-rep-json").addEventListener("click", () => {
      readMetaInputs();
      const blob = new Blob([JSON.stringify({ meta, auditMap, phaseChecks }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Yousecop_GRC_Session_${meta.date}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Session JSON exportée");
    });
    $("rep-import-file").addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(String(r.result || "{}"));
          if (parsed.auditMap) auditMap = parsed.auditMap;
          if (parsed.phaseChecks) phaseChecks = parsed.phaseChecks;
          if (parsed.meta) meta = { ...meta, ...parsed.meta };
          saveState();
          renderAll();
          toast("Session d'audit importée");
        } catch {
          toast("Fichier JSON invalide");
        } finally {
          e.target.value = "";
        }
      };
      r.readAsText(f);
    });

    // Modal
    $("btn-md-close").addEventListener("click", closeEditModal);
    $("btn-md-cancel").addEventListener("click", closeEditModal);
    $("btn-md-save").addEventListener("click", () => {
      if (!modalCtrlId) return;
      setCtrlState(modalCtrlId, {
        status: $("md-status").value,
        maturity: Number($("md-maturity").value),
        owner: $("md-owner").value.trim(),
        notes: $("md-notes").value.trim()
      });
      closeEditModal();
      renderAll();
      toast("Constat d'audit enregistré");
    });

    // 1s Live Clock & Heartbeat
    const updateClock = () => {
      if ($("grc-clock")) $("grc-clock").textContent = new Date().toLocaleTimeString([], { hour12: false });
    };
    updateClock();
    setInterval(updateClock, 1000);

    // Keyboard shortcuts (1-6 views, T cycle themes)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || e.metaKey || e.ctrlKey || e.altKey) return;
      const views = ["dashboard", "frameworks", "audit", "blueprint", "checklists", "reports"];
      const idx = parseInt(e.key, 10);
      if (idx >= 1 && idx <= 6) {
        switchView(views[idx - 1]);
      } else if (e.key.toLowerCase() === "t") {
        const next = THEMES[(THEMES.indexOf(activeTheme) + 1) % THEMES.length];
        setTheme(next);
        toast(`Thème : ${next}`);
      }
    });

    renderAll();
  });
})();
