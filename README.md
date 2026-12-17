# Yousecop-GRC-AI-Audit

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-06b6d4?style=flat-square)](https://y0c3f.github.io/Yousecop-GRC-AI-Audit/)

> **Plateforme Exécutive de Gouvernance, Risque, Conformité (GRC) & Audit des Systèmes d'Intelligence Artificielle — 28 Référentiels, 161 Contrôles Auditables, Thème Cyber Cyan par défaut, Workflow Animé & Export PDF / Excel (.xlsx).**

![Executive Overview — Cyber Cyan](docs/screenshots/dashboard-cyber-cyan.png)

---

## Contexte du Projet (Project Context)

Les entreprises déployant des systèmes d'IA (ML, GenAI, LLM) et des infrastructures Cloud critiques doivent répondre simultanément à des audits internationaux, sectoriels et réglementaires : **ISO/IEC 42001**, **EU AI Act**, **NIST AI RMF**, **OWASP Top 10 LLM**, **ISO/IEC 27001**, **DORA**, **RGPD**, ainsi que les cadres nationaux marocains (**Loi 05-20 / DNSSI**, **Loi 09-08 / CNDP**, **Directives Bank Al-Maghrib 1/W/2023**).

**Yousecop-GRC-AI-Audit** extrait et étend le module GRC de la plateforme **YouSecOps** en une application web autonome, 100 % côté client, permettant aux auditeurs, RSSI, DPO et AI Officers de :
1. **Conduire un audit complet directement dans l'outil** (statuts, maturité `M0–M5`, responsables, constats & CAPA).
2. **Piloter l'audit via 4 thèmes professionnels** (**Cyber Cyan** par défaut, *Obsidian Gold*, *Ember Flow*, *Violet Tracker*).
3. **Qualifier le niveau de risque IA** via l'arbre de décision interactif **EU AI Act / ISO 42005**.
4. **Générer des livrables prêts pour Comité d'Audit** en **PDF Exécutif** et **Classeur Excel (`.xlsx` multi-onglets)**.

---

## Captures d'Écran (Screenshots)

| Studio d'Audit Live (161 Contrôles) | Cycle d'Audit (6 Phases) & Arbre Risque IA |
| :---: | :---: |
| ![Studio d'Audit Live](docs/screenshots/audit-studio.png) | ![Cycle d'Audit & Arbre IA](docs/screenshots/blueprint-ai-tree.png) |

| Centre d'Export PDF Exécutif & Excel (.xlsx) |
| :---: |
| ![Rapports PDF & Excel](docs/screenshots/reports-export.png) |

---

## Les 28 Normes & Référentiels Couverts

### 1. Intelligence Artificielle (AI — 8 Référentiels)
- **ISO/IEC 42001** — Système de management de l'IA (AIMS certifiable)
- **ISO/IEC 23894** — Management des risques IA (biais, drift, explicabilité XAI)
- **ISO/IEC 22989 & 23053** — Terminologie, concepts et cycle de vie Machine Learning
- **ISO/IEC 24028 & 24029** — Fiabilité (*Trustworthiness*) et robustesse des réseaux de neurones
- **ISO/IEC 42005 & 42006** — Analyse d'impact IA (AIIA) et exigences organismes d'audit
- **NIST AI RMF 1.0 & GenAI Profile** — Govern, Map, Measure, Manage
- **EU AI Act** — Pratiques interdites (Art. 5), Haut Risque (Annexe III), GPAI (Art. 50)
- **OWASP Top 10 for LLM & AI Security** — `LLM01` à `LLM10` (Prompt Injection, fuite PII, Supply Chain, Excessive Agency...)

### 2. Cybersécurité & Gouvernance IT (7 Référentiels)
- **ISO/IEC 27001 & 27002**, **ISO/IEC 27005**, **ISO/IEC 27017 & 27018** (Cloud & PII)
- **COBIT 2019 (ISACA)**, **NIST CSF 2.0**, **CIS Controls v8**, **SOC 1 / SOC 2 / SOC 3 (AICPA)**

### 3. Protection des Données & Vie Privée (3 Référentiels)
- **ISO/IEC 27701 (PIMS)**, **RGPD / GDPR**, **Loi 09-08 (Maroc) / CNDP**

### 4. Résilience, Continuité & Risques (4 Référentiels)
- **ISO 22301 (PCA/PRA)**, **ISO 31000 (ERM)**, **ISO/IEC 20000-1 (ITSM)**, **DORA (UE)**

### 5. Référentiels Sectoriels & Maroc (6 Référentiels)
- **PCI-DSS v4.0**, **HDS / HIPAA**, **TISAX**, **ISO/IEC 62443 (OT/ICS)**
- **Directives BAM (Bank Al-Maghrib 1/W/2023)**, **Loi 05-20 & DNSSI (Maroc / maCERT)**

---

## Fonctionnalités Clés

- **4 Thèmes Intégrés** : `Cyber Cyan` *(défaut)*, `Obsidian Gold`, `Ember Flow`, `Violet Tracker` (raccourci `T`).
- **Studio d'Audit Interactif** : Filtrage par catégorie, norme, pack combiné, priorité, statut et recherche texte ; édition directe du statut, de la maturité (`M0–M5`), du propriétaire et des preuves/constats CAPA.
- **Synthèse par Objectif d'Audit (Section 6)** : 5 cartes d'accès rapide alignées sur les objectifs de mission.
- **Blueprint Animé en 6 Phases & Arbre Risque IA** : Suivi interactif de la mission + qualification EU AI Act en temps réel.
- **Exports Professionnels** :
  - **PDF Exécutif** prêt pour impression / Comité d'Audit.
  - **Excel (`.xlsx` — 4 onglets)** via SheetJS : `Executive Summary`, `All Controls Audit`, `Non-Conformities CAPA`, `Audit Phases`.
  - **JSON Backup / Restore** pour sauvegarder et reprendre vos sessions d'audit.

---

## Démarrage Rapide

```bash
git clone https://github.com/Y0C3F/Yousecop-GRC-AI-Audit.git
cd Yousecop-GRC-AI-Audit
python -m http.server 8772 --bind 127.0.0.1
```

Ouvrez ensuite `http://127.0.0.1:8772/` dans votre navigateur (ou consultez [MODE_OPERATOIRE.md](MODE_OPERATOIRE.md)).

---

## Licence

Distribué sous licence **MIT** — voir [LICENSE](LICENSE).
