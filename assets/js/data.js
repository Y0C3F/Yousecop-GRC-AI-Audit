/* ============================================================================
   Yousecop-GRC-AI-Audit — Comprehensive 28-Framework GRC & AI Audit Dataset
   ============================================================================ */

window.GRC_CATEGORIES = [
  { id: "ai", label: "Intelligence Artificielle (AI)", short: "AI & LLM", icon: "cpu", desc: "Gouvernance IA, gestion des biais, fiabilité, EU AI Act, NIST AI RMF et OWASP LLM." },
  { id: "cyber", label: "Cybersécurité & Gouvernance IT", short: "Cyber & IT", icon: "shield-check", desc: "SMSI ISO 27001/27002, risques 27005, Cloud 27017/18, COBIT 2019, NIST CSF 2.0, CIS, SOC." },
  { id: "privacy", label: "Protection des Données & Vie Privée", short: "Privacy", icon: "lock", desc: "PIMS ISO 27701, RGPD européen, Loi 09-08 (Maroc) & conformité CNDP." },
  { id: "resilience", label: "Résilience, Continuité & Risques", short: "Resilience", icon: "activity", desc: "PCA/PRA ISO 22301, ERM ISO 31000, ITSM ISO 20000-1 et règlement européen DORA." },
  { id: "sectoral", label: "Référentiels Sectoriels & Maroc", short: "Sectoral", icon: "building-2", desc: "PCI-DSS v4.0, HDS/HIPAA, TISAX, ISO 62443 OT, Directives BAM & Loi 05-20 / DNSSI." }
];

window.GRC_FRAMEWORKS = [
  // 1. AI (8)
  { id: "iso42001", cat: "ai", name: "ISO/IEC 42001", scope: "Certifiable AIMS", desc: "Système de management de l'IA : gouvernance, transparence, cycle de vie et maîtrise des risques." },
  { id: "iso23894", cat: "ai", name: "ISO/IEC 23894", scope: "AI Risk Mgmt", desc: "Lignes directrices pour le management des risques IA : biais, dérive (drift), explicabilité." },
  { id: "iso22989", cat: "ai", name: "ISO/IEC 22989 & 23053", scope: "AI Concepts & ML", desc: "Terminologie, concepts fondamentaux et architecture des systèmes d'IA basés sur le Machine Learning." },
  { id: "iso24028", cat: "ai", name: "ISO/IEC 24028 & 24029", scope: "Trust & Robustness", desc: "Fiabilité (trustworthiness) et évaluation formelle de la robustesse des réseaux de neurones." },
  { id: "iso42005", cat: "ai", name: "ISO/IEC 42005 & 42006", scope: "Impact & Audit Body", desc: "Analyse d'impact des systèmes d'IA (AIIA) et exigences pour les organismes d'audit/certification ISO 42001." },
  { id: "nist_ai_rmf", cat: "ai", name: "NIST AI RMF 1.0 & GenAI", scope: "Govern/Map/Measure/Manage", desc: "Référentiel américain structurant l'audit des risques IA et IA générative autour de 4 axes." },
  { id: "eu_ai_act", cat: "ai", name: "EU AI Act", scope: "Règlement Européen", desc: "Cadre légal européen imposant des audits obligatoires pour les systèmes d'IA à haut risque et GPAI." },
  { id: "owasp_llm", cat: "ai", name: "OWASP Top 10 LLM & AI", scope: "AppSec IA / LLM", desc: "Référentiel technique d'audit applicatif IA : prompt injection, fuite de données, empoisonnement." },

  // 2. Cyber & IT Gov (7)
  { id: "iso27001", cat: "cyber", name: "ISO/IEC 27001 & 27002", scope: "Certifiable SMSI", desc: "Norme centrale de sécurité de l'information (SMSI) et catalogue de mesures de contrôle A.5–A.8." },
  { id: "iso27005", cat: "cyber", name: "ISO/IEC 27005", scope: "Cyber Risk Mgmt", desc: "Méthodologie structurée d'appréciation et de traitement des risques liés à la sécurité de l'information." },
  { id: "iso27017", cat: "cyber", name: "ISO/IEC 27017 & 27018", scope: "Cloud Security & PII", desc: "Contrôles de sécurité spécifiques au Cloud et protection des données personnelles dans le Cloud public." },
  { id: "cobit2019", cat: "cyber", name: "COBIT 2019 (ISACA)", scope: "IT Governance / ITGC", desc: "Référentiel d'audit de la gouvernance IT, alignement stratégique et contrôles généraux informatiques." },
  { id: "nist_csf2", cat: "cyber", name: "NIST CSF 2.0", scope: "Cyber Maturity", desc: "Évaluation de maturité cyber : Govern, Identify, Protect, Detect, Respond, Recover." },
  { id: "cis_v8", cat: "cyber", name: "CIS Controls v8", scope: "Technical Hardening", desc: "Liste priorisée de contrôles techniques pour auditer le durcissement des systèmes, endpoints et réseaux." },
  { id: "soc2", cat: "cyber", name: "SOC 1 / SOC 2 / SOC 3", scope: "AICPA Trust Services", desc: "Rapports d'audit SaaS/Cloud/IA basés sur sécurité, disponibilité, intégrité, confidentialité et vie privée." },

  // 3. Privacy (3)
  { id: "iso27701", cat: "privacy", name: "ISO/IEC 27701", scope: "Certifiable PIMS", desc: "Extension de l'ISO 27001 dédiée au management de la protection de la vie privée (responsable & sous-traitant)." },
  { id: "rgpd", cat: "privacy", name: "RGPD / GDPR", scope: "Règlement UE", desc: "Licéité des traitements, AIPD/DPIA, profilage automatisé (Art. 22), droits des personnes et transferts." },
  { id: "loi0908", cat: "privacy", name: "Loi 09-08 (Maroc) / CNDP", scope: "Législation Maroc", desc: "Protection des personnes physiques à l'égard du traitement des données personnelles, autorisations & transferts CNDP." },

  // 4. Resilience & Risk (4)
  { id: "iso22301", cat: "resilience", name: "ISO 22301", scope: "Certifiable BCMS", desc: "Système de management de la continuité d'activité (BIA, PCA, PRA, tests de reprise)." },
  { id: "iso31000", cat: "resilience", name: "ISO 31000", scope: "Enterprise Risk (ERM)", desc: "Cadre global et principes de management des risques d'entreprise (ERM)." },
  { id: "iso20000", cat: "resilience", name: "ISO/IEC 20000-1", scope: "Certifiable ITSM", desc: "Gestion des services informatiques alignée ITIL : incidents, changements, SLA et amélioration continue." },
  { id: "dora", cat: "resilience", name: "DORA (UE)", scope: "Operational Resilience", desc: "Résilience opérationnelle numérique du secteur financier et de ses prestataires TIC/IA critiques." },

  // 5. Sectoral & Regulatory (6)
  { id: "pcidss4", cat: "sectoral", name: "PCI-DSS v4.0", scope: "Payment Card Security", desc: "Sécurité des données de cartes bancaires : segmentation CDE, chiffrement, MFA, tests d'intrusion." },
  { id: "hds_hipaa", cat: "sectoral", name: "HDS / HIPAA", scope: "Healthcare Data", desc: "Protection et hébergement certifié des données de santé à caractère personnel." },
  { id: "tisax", cat: "sectoral", name: "TISAX", scope: "Automotive Audit", desc: "Standard d'audit de sécurité de l'information exigé dans l'industrie automobile (VDA ISA)." },
  { id: "iso62443", cat: "sectoral", name: "ISO/IEC 62443", scope: "OT / ICS / IoT", desc: "Cybersécurité des systèmes industriels, automates SCADA et réseaux OT (zones & conduits)." },
  { id: "bam", cat: "sectoral", name: "Directives BAM (1/W/2023)", scope: "Bank Al-Maghrib", desc: "Exigences réglementaires au Maroc : risques cyber, Cloud, externalisation et résilience bancaire." },
  { id: "loi0520", cat: "sectoral", name: "Loi 05-20 & DNSSI (Maroc)", scope: "OIV & Cybersécurité", desc: "Cadre légal marocain de cybersécurité pour les infrastructures d'importance vitale et administrations." }
];

// Compact builder for clean, rich, auditable controls
const C = (id, fw, domain, title, auditCheck, evidenceReq, type = "Preventive", priority = "High", defaultStatus = "not-started") => {
  const fwMeta = window.GRC_FRAMEWORKS.find((f) => f.id === fw);
  return {
    id,
    fw,
    fwLabel: fwMeta ? fwMeta.name : fw,
    cat: fwMeta ? fwMeta.cat : "cyber",
    domain,
    title,
    auditCheck,
    evidenceReq,
    type,
    priority,
    defaultStatus
  };
};

window.GRC_CONTROLS = [
  // ── ISO/IEC 42001 (10 controls) ──
  C("42001-4.1", "iso42001", "Contexte & Gouvernance", "Périmètre du Système de Management de l'IA (AIMS)", "Vérifier l'identification des parties intéressées et le périmètre documenté des systèmes IA.", "Charte AIMS, registre des cas d'usage IA", "Preventive", "Critical", "compliant"),
  C("42001-5.1", "iso42001", "Leadership", "Politique IA responsable et Comité Éthique", "Confirmer l'approbation par la Direction d'une politique IA et la désignation d'un AI Officer.", "Politique IA signée, PV Comité IA", "Preventive", "Critical", "compliant"),
  C("42001-6.1", "iso42001", "Planification", "Registre des risques et opportunités IA", "Auditer l'évaluation périodique des risques de biais, sécurité, vie privée et dérive.", "Matrice des risques IA mise à jour", "Detective", "Critical", "partial"),
  C("42001-7.2", "iso42001", "Support", "Compétences et sensibilisation des équipes IA", "Vérifier la formation des data scientists, MLOps et auditeurs sur la sécurité et l'éthique IA.", "Attestations de formation, plan de compétences", "Preventive", "Medium", "compliant"),
  C("42001-8.2", "iso42001", "Opérations", "Analyse d'impact des systèmes d'IA (AIIA)", "Contrôler qu'une analyse d'impact sur les droits et la société précède chaque mise en production.", "Dossiers AIIA signés par projet", "Preventive", "Critical", "partial"),
  C("42001-8.4", "iso42001", "Cycle de vie IA", "Traçabilité des jeux de données & Model Cards", "Examiner le lignage des données d'entraînement, licences et fiches modèles (Model Cards).", "Datasheets for Datasets, Model Cards", "Detective", "High", "partial"),
  C("42001-9.1", "iso42001", "Évaluation", "Surveillance continue de la dérive (Model Drift)", "Tester les alertes automatiques sur la dégradation de précision et la dérive statistique.", "Dashboards MLOps, logs de drift", "Detective", "High", "not-started"),
  C("42001-9.2", "iso42001", "Audit Interne", "Programme d'audit interne AIMS", "Vérifier l'existence d'audits internes indépendants couvrant les exigences ISO 42001.", "Rapport d'audit interne, plan d'échantillonnage", "Detective", "High", "non-compliant"),
  C("42001-10.1", "iso42001", "Amélioration", "Gestion des non-conformités et incidents IA", "Auditer le processus de correction suite à une hallucination critique ou un biais avéré.", "Registre CAPA IA, post-mortems", "Corrective", "High", "not-started"),
  C("42001-A.9", "iso42001", "Annexe A", "Transparence et information des utilisateurs", "Vérifier l'affichage clair que l'utilisateur interagit avec un système d'IA.", "Captures UI, mentions légales IA", "Preventive", "Medium", "compliant"),

  // ── ISO/IEC 23894 (6 controls) ──
  C("23894-5.2", "iso23894", "Cadre de risque", "Intégration des risques IA dans l'ERM global", "Vérifier l'alignement entre le registre des risques IA et la cartographie des risques entreprise.", "Cartographie ERM incluant l'IA", "Preventive", "High", "partial"),
  C("23894-6.3", "iso23894", "Identification", "Détection des biais algorithmiques et représentativité", "Auditer les métriques d'équité (Demographic Parity, Equalized Odds) avant mise en prod.", "Rapports de test de biais (Fairlearn/AIF360)", "Detective", "Critical", "non-compliant"),
  C("23894-6.4", "iso23894", "Analyse", "Évaluation de l'explicabilité (XAI)", "Tester la capacité à justifier les décisions critiques (SHAP, LIME, attention maps).", "Rapports d'explicabilité sur cas réels", "Detective", "High", "partial"),
  C("23894-6.5", "iso23894", "Traitement", "Plan de repli et supervision humaine (Human-in-the-Loop)", "Vérifier la possibilité de désactiver ou overrider un modèle défaillant en < 15 min.", "Procédure Kill-Switch, tests HITL", "Corrective", "Critical", "compliant"),
  C("23894-7.1", "iso23894", "Communication", "Documentation des limites et domaines de validité", "Contrôler que les cas hors périmètre (Out-of-Distribution) sont documentés et bloqués.", "Spécifications OOD, garde-fous", "Preventive", "Medium", "not-started"),
  C("23894-7.3", "iso23894", "Revue", "Réévaluation post-réentraînement des modèles", "Confirmer qu'une revue de risque est déclenchée à chaque réentraînement majeur.", "Logs CI/CD ML, validation gate", "Detective", "High", "not-started"),

  // ── ISO/IEC 22989 & 23053 (5 controls) ──
  C("22989-5.1", "iso22989", "Taxonomie", "Classification normalisée des systèmes IA (ML, GenAI, Symbolique)", "Vérifier que chaque système du registre utilise la taxonomie ISO 22989.", "Inventaire IA normalisé", "Preventive", "Medium", "compliant"),
  C("22989-6.2", "iso22989", "Cycle de vie", "Définition formelle des phases ML (23053)", "Auditer la séparation Acquisition, Prétraitement, Entraînement, Validation, Déploiement.", "Architecture pipeline MLOps", "Preventive", "High", "compliant"),
  C("23053-7.1", "iso22989", "Données ML", "Contrôle qualité des jeux d'entraînement / test", "Vérifier l'absence de fuite de données (Data Leakage) entre train, validation et test.", "Scripts de split, hashes datasets", "Detective", "High", "partial"),
  C("23053-8.2", "iso22989", "Architecture", "Sécurisation des artefacts et registres de modèles", "Contrôler la signature cryptographique des poids et conteneurs de modèles.", "MLflow/Registry signé, contrôle d'accès", "Preventive", "High", "not-started"),
  C("22989-9.1", "iso22989", "Rôles", "Clarification des rôles Fournisseur / Déployeur / Utilisateur", "Vérifier la répartition contractuelle des responsabilités tout au long de la chaîne IA.", "Contrats fournisseurs IA, RACI", "Preventive", "Medium", "partial"),

  // ── ISO/IEC 24028 & 24029 (5 controls) ──
  C("24028-6.1", "iso24028", "Fiabilité", "Évaluation des attributs de confiance (Trustworthiness)", "Auditer disponibilité, résilience, sécurité, vie privée et prévisibilité des modèles.", "Grille d'évaluation 24028", "Detective", "High", "partial"),
  C("24028-7.2", "iso24028", "Résilience", "Protection contre l'extraction et l'inversion de modèle", "Vérifier le rate-limiting des API d'inférence et l'absence de scores de confiance bruts exposés.", "Config API Gateway, tests Red Team", "Preventive", "High", "not-started"),
  C("24029-5.1", "iso24028", "Robustesse NN", "Tests de robustesse face aux perturbations adversariales", "Examiner les résultats de tests FGSM/PGD ou perturbations sémantiques sur les modèles.", "Rapports de robustesse adversariale", "Detective", "High", "non-compliant"),
  C("24029-6.2", "iso24028", "Vérification", "Bornes de stabilité et tests hors distribution (OOD)", "Vérifier les taux d'erreur sur données bruitées ou synthétiques limites.", "Benchmarks OOD et stress-tests", "Detective", "Medium", "not-started"),
  C("24028-8.1", "iso24028", "Transparence", "Traçabilité des décisions et journaux d'inférence", "Confirmer la journalisation horodatée des entrées/sorties pour audit a posteriori.", "Logs d'inférence immuables", "Detective", "High", "compliant"),

  // ── ISO/IEC 42005 & 42006 (5 controls) ──
  C("42005-5.1", "iso42005", "Analyse d'impact", "Méthodologie structurée d'AIIA (42005)", "Vérifier l'évaluation des impacts individuels, collectifs et sociétaux avant déploiement.", "Modèle AIIA complété et validé", "Preventive", "Critical", "partial"),
  C("42005-6.3", "iso42005", "Parties prenantes", "Consultation des parties prenantes affectées", "Contrôler la prise en compte des retours métiers, DPO, CSE et représentants utilisateurs.", "Comptes-rendus de consultation", "Preventive", "Medium", "not-started"),
  C("42005-7.1", "iso42005", "Mise à jour", "Révision périodique de l'analyse d'impact", "Vérifier que toute modification substantielle déclenche une mise à jour de l'AIIA.", "Historique de révision AIIA", "Detective", "High", "not-started"),
  C("42006-5.2", "iso42005", "Organisme d'audit", "Indépendance et impartialité de l'équipe d'audit (42006)", "Vérifier l'absence de conflit d'intérêts des auditeurs internes/externes ISO 42001.", "Déclarations d'impartialité", "Preventive", "High", "compliant"),
  C("42006-7.1", "iso42005", "Compétence audit", "Qualification technique IA des auditeurs", "Contrôler les compétences combinées SMSI + ML/IA des auditeurs mandatés.", "CV, certifications auditeurs IA", "Detective", "Medium", "compliant"),

  // ── NIST AI RMF 1.0 & GenAI Profile (8 controls) ──
  C("NISTAI-GOV-1", "nist_ai_rmf", "GOVERN", "Politiques, rôles et culture de gestion des risques IA", "Vérifier l'existence de politiques IA approuvées et d'une structure de gouvernance dédiée.", "Charte IA, organigramme RACI", "Preventive", "Critical", "compliant"),
  C("NISTAI-GOV-4", "nist_ai_rmf", "GOVERN", "Gestion des risques liés aux tiers et modèles fondation (GPAI)", "Auditer les clauses de responsabilité, provenance et SLA des fournisseurs LLM/API.", "Contrats API LLM, due diligence", "Preventive", "High", "partial"),
  C("NISTAI-MAP-1", "nist_ai_rmf", "MAP", "Cartographie du contexte d'utilisation et des impacts", "Vérifier la documentation du contexte métier, des utilisateurs finaux et des usages interdits.", "Fiches contexte système IA", "Preventive", "High", "compliant"),
  C("NISTAI-MAP-3", "nist_ai_rmf", "MAP", "Identification des risques spécifiques GenAI (hallucination, IP, CBRN)", "Évaluer les risques propres à l'IA générative dans le profil GenAI du NIST.", "Registre risques GenAI", "Detective", "Critical", "partial"),
  C("NISTAI-MEA-1", "nist_ai_rmf", "MEASURE", "Métriques quantitatives de performance, biais et toxicité", "Auditer les benchmarks automatisés (TEVV : Test, Evaluation, Verification, Validation).", "Rapports d'évaluation TEVV", "Detective", "Critical", "partial"),
  C("NISTAI-MEA-2", "nist_ai_rmf", "MEASURE", "Red Teaming IA et tests adversariaux continus", "Vérifier l'exécution de campagnes Red Team sur les prompts et garde-fous.", "Rapports Red Teaming LLM", "Detective", "High", "non-compliant"),
  C("NISTAI-MAN-1", "nist_ai_rmf", "MANAGE", "Priorisation et traitement des risques identifiés", "Contrôler le suivi des plans d'atténuation avec échéances et responsables.", "Plan de traitement des risques IA", "Corrective", "High", "partial"),
  C("NISTAI-MAN-4", "nist_ai_rmf", "MANAGE", "Monitoring post-déploiement et boucle de feedback utilisateur", "Vérifier la collecte des signalements d'erreurs et mécanismes de rollback rapide.", "Workflow feedback, runbook rollback", "Corrective", "High", "not-started"),

  // ── EU AI Act (7 controls) ──
  C("EUAIA-ART5", "eu_ai_act", "Pratiques Interdites", "Absence de systèmes IA interdits (scoring social, manipulation)", "Auditer le portefeuille IA pour garantir zéro cas d'usage prohibé par l'Article 5.", "Attestation de filtrage Art. 5", "Preventive", "Critical", "compliant"),
  C("EUAIA-ART6", "eu_ai_act", "Classification", "Classification des systèmes IA à Haut Risque (Annexe III)", "Vérifier l'évaluation formelle de chaque système (RH, crédit, santé, justice, OIV).", "Registre de classification EU AI Act", "Detective", "Critical", "compliant"),
  C("EUAIA-ART9", "eu_ai_act", "Haut Risque", "Système continu de gestion des risques (Art. 9)", "Contrôler l'identification et l'atténuation des risques prévisibles tout au long du cycle.", "Dossier gestion des risques Art. 9", "Preventive", "Critical", "partial"),
  C("EUAIA-ART10", "eu_ai_act", "Données & Gouvernance", "Qualité, pertinence et représentativité des données (Art. 10)", "Auditer la gouvernance des datasets d'entraînement, validation et test contre les biais.", "Rapport qualité données Art. 10", "Detective", "Critical", "partial"),
  C("EUAIA-ART11", "eu_ai_act", "Documentation", "Documentation technique Annexe IV & journalisation (Art. 11-12)", "Vérifier l'exhaustivité du dossier technique et la conservation automatique des logs.", "Dossier Annexe IV, logs conservés", "Detective", "High", "not-started"),
  C("EUAIA-ART14", "eu_ai_act", "Supervision Humaine", "Mesures effectives de contrôle humain (Art. 14)", "Tester les interfaces permettant à l'opérateur humain de comprendre et interrompre l'IA.", "Procédures HITL, captures UI", "Preventive", "Critical", "partial"),
  C("EUAIA-ART50", "eu_ai_act", "Transparence & GPAI", "Obligations de transparence (deepfakes, chatbots) & droits d'auteur", "Vérifier le marquage des contenus synthétiques (C2PA/watermark) et le résumé d'entraînement.", "Mentions UI, politique copyright GPAI", "Preventive", "High", "not-started"),

  // ── OWASP Top 10 for LLM & AI Security (10 controls: LLM01-LLM10) ──
  C("LLM01", "owasp_llm", "OWASP LLM", "LLM01 — Protection contre Prompt Injection (Direct & Indirect)", "Tester la séparation instructions système / données non fiables et filtres RAG.", "Tests d'intrusion LLM, garde-fous", "Preventive", "Critical", "partial"),
  C("LLM02", "owasp_llm", "OWASP LLM", "LLM02 — Divulgation d'informations sensibles (PII / Secrets)", "Vérifier le masquage PII en entrée/sortie (DLP) et l'absence de secrets en contexte.", "Règles DLP, tests de fuite", "Preventive", "Critical", "non-compliant"),
  C("LLM03", "owasp_llm", "OWASP LLM", "LLM03 — Sécurité de la chaîne logistique (Supply Chain)", "Auditer la provenance des modèles HuggingFace/tiers, fichiers pickle/safetensors et plugins.", "SBOM / AIBOM, scan safetensors", "Preventive", "High", "partial"),
  C("LLM04", "owasp_llm", "OWASP LLM", "LLM04 — Prévention de l'empoisonnement des données et modèles", "Contrôler l'intégrité des corpus RAG et datasets de fine-tuning.", "Validation corpus, signatures SHA-256", "Detective", "High", "not-started"),
  C("LLM05", "owasp_llm", "OWASP LLM", "LLM05 — Gestion sécurisée des sorties (Improper Output Handling)", "Vérifier l'encodage/validation des sorties LLM avant exécution SQL, HTML ou shell.", "Tests XSS/SQLi sur sorties LLM", "Preventive", "Critical", "compliant"),
  C("LLM06", "owasp_llm", "OWASP LLM", "LLM06 — Limitation des privilèges des agents (Excessive Agency)", "Auditer le principe du moindre privilège sur les tools/API appelés par les agents IA.", "Matrice permissions tools, HITL write", "Preventive", "Critical", "partial"),
  C("LLM07", "owasp_llm", "OWASP LLM", "LLM07 — Protection contre la fuite du System Prompt", "Tester la résistance à l'extraction du prompt système et l'absence de secrets dedans.", "Tests Red Team prompt extraction", "Detective", "Medium", "compliant"),
  C("LLM08", "owasp_llm", "OWASP LLM", "LLM08 — Sécurité des bases vectorielles et embeddings (RAG)", "Contrôler l'isolation multi-tenant (ACL) lors des requêtes de similarité vectorielle.", "Tests d'isolation ACL VectorDB", "Preventive", "High", "not-started"),
  C("LLM09", "owasp_llm", "OWASP LLM", "LLM09 — Maîtrise de la désinformation & hallucinations", "Vérifier les citations de sources (grounding) et avertissements de fiabilité.", "Métriques faithfulness RAG", "Detective", "Medium", "partial"),
  C("LLM10", "owasp_llm", "OWASP LLM", "LLM10 — Consommation non bornée (Unbounded Consumption / DoS)", "Auditer les quotas de tokens, rate-limits et alertes de facturation GPU/API.", "Quotas API, alertes coûts/tokens", "Preventive", "High", "compliant"),

  // ── ISO/IEC 27001 & 27002 (10 controls) ──
  C("27001-A5.1", "iso27001", "A.5 Organisationnel", "Politiques de sécurité de l'information (PSSI)", "Vérifier l'approbation annuelle, la diffusion et la revue de la PSSI.", "PSSI signée, accusés de lecture", "Preventive", "Critical", "compliant"),
  C("27001-A5.7", "iso27001", "A.5 Organisationnel", "Renseignement sur les menaces (Threat Intelligence)", "Contrôler la collecte et l'exploitation des flux CERT/CVE dans la remédiation.", "Flux CTI, tickets vulnérabilités", "Detective", "High", "compliant"),
  C("27001-A5.15", "iso27001", "A.5 Organisationnel", "Contrôle d'accès et revue périodique des droits", "Auditer les revues trimestrielles des comptes privilégiés et suppressions post-départ.", "Rapports de revue IAM", "Preventive", "Critical", "partial"),
  C("27001-A5.24", "iso27001", "A.5 Organisationnel", "Gestion et réponse aux incidents de sécurité", "Vérifier les playbooks IR, l'astreinte SOC et les exercices de simulation.", "Playbooks IR, rapport exercice crise", "Corrective", "Critical", "compliant"),
  C("27001-A6.3", "iso27001", "A.6 Personnes", "Sensibilisation et formation cybersécurité", "Contrôler le taux de complétion des campagnes anti-phishing et formations annuelles.", "KPIs sensibilisation, stats phishing", "Preventive", "High", "compliant"),
  C("27001-A7.1", "iso27001", "A.7 Physique", "Périmètres de sécurité physique et salles serveurs", "Vérifier le contrôle d'accès par badge/biométrie et les registres visiteurs.", "Logs d'accès physique, vidéosurveillance", "Preventive", "Medium", "compliant"),
  C("27001-A8.5", "iso27001", "A.8 Technologique", "Authentification forte (MFA) généralisée", "Tester l'activation obligatoire du MFA sur VPN, Cloud, messagerie et accès admin.", "Exports IdP (Entra/Okta), config VPN", "Preventive", "Critical", "compliant"),
  C("27001-A8.8", "iso27001", "A.8 Technologique", "Gestion des vulnérabilités techniques et patchs", "Auditer les SLA de correction des CVE critiques (< 15 jours) et scans hebdomadaires.", "Rapports Nessus/Qualys, SLA patchs", "Detective", "Critical", "partial"),
  C("27001-A8.13", "iso27001", "A.8 Technologique", "Sauvegardes immuables et tests de restauration", "Vérifier la règle 3-2-1-1-0 et le dernier PV de test de restauration réel.", "Logs backup immuable, PV test PRA", "Corrective", "Critical", "compliant"),
  C("27001-A8.15", "iso27001", "A.8 Technologique", "Journalisation centralisée (SIEM) et synchronisation NTP", "Contrôler la collecte des logs critiques vers le SIEM et leur rétention.", "Config SIEM, rétention logs", "Detective", "High", "partial"),

  // ── ISO/IEC 27005 (5 controls) ──
  C("27005-7", "iso27005", "Contexte", "Critères d'acceptation et échelles de risque", "Vérifier la définition formelle des seuils d'impact, vraisemblance et appétit au risque.", "Méthodologie EBIOS RM / 27005", "Preventive", "High", "compliant"),
  C("27005-8.2", "iso27005", "Appréciation", "Identification des actifs, menaces et vulnérabilités", "Auditer la complétude de l'analyse des risques sur les systèmes critiques et IA.", "Matrice des risques SSI", "Detective", "Critical", "partial"),
  C("27005-8.3", "iso27005", "Analyse", "Calcul des risques bruts et résiduels", "Contrôler la justification documentée des niveaux de risque après mesures existantes.", "Tableau risques bruts/résiduels", "Detective", "High", "partial"),
  C("27005-9", "iso27005", "Traitement", "Plan de traitement des risques (PTR) & acceptation", "Vérifier la signature des risques résiduels élevés par les propriétaires métiers.", "PTR signé, fiches d'acceptation", "Corrective", "Critical", "not-started"),
  C("27005-10", "iso27005", "Surveillance", "Revue annuelle et déclenchement sur changement majeur", "Confirmer la mise à jour de l'analyse de risque suite à tout projet majeur ou incident.", "PV revue annuelle des risques", "Detective", "Medium", "compliant"),

  // ── ISO/IEC 27017 & 27018 (5 controls) ──
  C("27017-CLD6", "iso27017", "Cloud Shared Resp.", "Matrice de responsabilité partagée IaaS/PaaS/SaaS", "Vérifier la formalisation des responsabilités client vs fournisseur Cloud.", "Matrice RACI Cloud par fournisseur", "Preventive", "High", "compliant"),
  C("27017-CLD9", "iso27017", "Isolation Cloud", "Ségrégation des environnements multi-tenants et VPC", "Auditer l'isolation réseau, KMS dédié et séparation dev/prod dans le Cloud.", "Schéma VPC, config IAM/KMS", "Preventive", "Critical", "partial"),
  C("27017-CLD12", "iso27017", "Monitoring Cloud", "Surveillance des configurations Cloud (CSPM)", "Vérifier l'alerte temps réel sur buckets publics, ports ouverts et dérives IaC.", "Exports CSPM / Defender / GuardDuty", "Detective", "High", "partial"),
  C("27018-PII1", "iso27017", "Cloud PII (27018)", "Interdiction d'utiliser les PII clients pour entraîner des modèles sans consentement", "Auditer les clauses contractuelles interdisant la réutilisation des données Cloud/IA.", "DPA fournisseur Cloud, opt-out IA", "Preventive", "Critical", "compliant"),
  C("27018-PII5", "iso27017", "Cloud PII (27018)", "Notification de violation et restitution/suppression des données", "Vérifier les engagements de notification < 24h et de purge certifiée en fin de contrat.", "Clauses SLA sortie & purge", "Corrective", "High", "not-started"),

  // ── COBIT 2019 (5 controls) ──
  C("COBIT-EDM03", "cobit2019", "EDM Gouvernance", "Optimisation du risque IT alignée avec le Conseil", "Vérifier le reporting trimestriel des risques IT/IA au Comité d'Audit.", "Présentations Comité d'Audit", "Preventive", "High", "compliant"),
  C("COBIT-APO12", "cobit2019", "APO Alignement", "Gestion structurée du risque technologique (APO12)", "Auditer le registre centralisé des risques IT et son intégration budgétaire.", "Registre risques IT, budgets SSI", "Detective", "High", "partial"),
  C("COBIT-BAI06", "cobit2019", "BAI Changements", "Contrôle des changements ITGC (CAB, séparation dev/prod)", "Tester un échantillon de mises en production pour vérifier approbation et tests.", "Tickets Change Mgmt, logs Git", "Preventive", "Critical", "compliant"),
  C("COBIT-DSS05", "cobit2019", "DSS Opérations", "Services de sécurité opérationnelle (DSS05)", "Auditer l'efficacité des contrôles d'accès, malware, réseau et endpoints.", "KPIs SOC, rapports EDR", "Detective", "High", "partial"),
  C("COBIT-MEA02", "cobit2019", "MEA Surveillance", "Évaluation du contrôle interne et conformité (MEA02)", "Vérifier les auto-évaluations ITGC et le suivi des recommandations d'audit.", "Plan d'actions d'audit ITGC", "Detective", "Medium", "not-started"),

  // ── NIST CSF 2.0 (6 controls) ──
  C("CSF2-GV", "nist_csf2", "GOVERN (GV)", "Stratégie cyber, rôles et gestion des risques supply chain", "Évaluer la maturité de la gouvernance cyber et du suivi des fournisseurs critiques.", "Tiering CSF Govern, charte cyber", "Preventive", "Critical", "compliant"),
  C("CSF2-ID", "nist_csf2", "IDENTIFY (ID)", "Inventaire complet des actifs (CMDB), données et flux", "Vérifier la couverture de l'inventaire matériel, logiciel, API et modèles IA.", "Exports CMDB, cartographie flux", "Detective", "High", "partial"),
  C("CSF2-PR", "nist_csf2", "PROTECT (PR)", "IAM, chiffrement, durcissement et formation", "Auditer le chiffrement au repos/en transit (TLS 1.3/AES-256) et gestion des clés.", "Politique crypto, audits IAM", "Preventive", "Critical", "compliant"),
  C("CSF2-DE", "nist_csf2", "DETECT (DE)", "Détection continue SOC/EDR et corrélation d'anomalies", "Tester le MTTD sur scénarios d'attaque et la couverture des règles SIEM.", "Métriques SOC, tests détection", "Detective", "Critical", "partial"),
  C("CSF2-RS", "nist_csf2", "RESPOND (RS)", "Exécution des plans de réponse et communication de crise", "Auditer le MTTR et les exercices de simulation ransomware/fuite de données.", "Rapports exercices crise, runbooks", "Corrective", "High", "compliant"),
  C("CSF2-RC", "nist_csf2", "RECOVER (RC)", "Restauration maîtrisée et retour d'expérience (RETEX)", "Vérifier les procédures de reprise propre (Clean Room) et rapports post-incident.", "Procédures Clean Room, RETEX", "Corrective", "High", "not-started"),

  // ── CIS Controls v8 (6 controls) ──
  C("CIS-01-02", "cis_v8", "Inventaire (IG1)", "Contrôle 1 & 2 : Inventaire actifs matériels et logiciels autorisés", "Vérifier le blocage des équipements non autorisés (NAC) et logiciels non approuvés.", "Exports EDR/MDM, config NAC", "Preventive", "High", "partial"),
  C("CIS-04", "cis_v8", "Configuration (IG1)", "Contrôle 4 : Configuration sécurisée (CIS Benchmarks)", "Auditer les baselines de durcissement OS, serveurs, Cloud et navigateurs.", "Rapports conformité CIS-CAT", "Preventive", "Critical", "partial"),
  C("CIS-05-06", "cis_v8", "Comptes & Accès", "Contrôle 5 & 6 : Gestion des comptes admin (PAM) et MFA", "Vérifier l'utilisation de coffres-forts PAM et la séparation des comptes admin.", "Config PAM/Bastion, logs MFA", "Preventive", "Critical", "compliant"),
  C("CIS-07", "cis_v8", "Vulnérabilités", "Contrôle 7 : Gestion continue des vulnérabilités", "Auditer la fréquence des scans authentifiés et le taux de remédiation.", "Rapports scans vulnérabilités", "Detective", "High", "partial"),
  C("CIS-10-13", "cis_v8", "Défense Malware/Réseau", "Contrôle 10 & 13 : EDR actif et segmentation réseau", "Vérifier le déploiement EDR > 98% du parc et la segmentation VLAN/pare-feu.", "Console EDR, matrice flux firewall", "Preventive", "Critical", "compliant"),
  C("CIS-17", "cis_v8", "Incident & Pentest", "Contrôle 17 & 18 : Réponse aux incidents et tests d'intrusion", "Auditer le dernier rapport de pentest annuel et le suivi des corrections.", "Rapport pentest, tickets correctifs", "Detective", "High", "not-started"),

  // ── SOC 1 / SOC 2 / SOC 3 (5 controls) ──
  C("SOC2-SEC", "soc2", "Security (CC6)", "Contrôles d'accès logiques et protection périmétrique (CC6)", "Auditer le cycle de vie des accès, MFA et pare-feu sur l'environnement SaaS/IA.", "Preuves CC6.1–CC6.8", "Preventive", "Critical", "compliant"),
  C("SOC2-AVL", "soc2", "Availability (A1)", "Haute disponibilité, SLA et capacité (A1)", "Vérifier le respect des SLA de disponibilité, redondance multi-AZ et tests PRA.", "Rapports uptime, tests bascule", "Detective", "High", "compliant"),
  C("SOC2-PI", "soc2", "Processing Integrity", "Intégrité et exactitude des traitements & pipelines IA (PI1)", "Auditer les contrôles d'entrée/sortie, détection d'erreurs et non-altération.", "Logs validation pipeline, QA", "Detective", "High", "partial"),
  C("SOC2-CONF", "soc2", "Confidentiality (C1)", "Classification, chiffrement et purge confidentielle (C1)", "Vérifier la suppression sécurisée des données clients à expiration de rétention.", "Certificats de purge, KMS", "Preventive", "High", "partial"),
  C("SOC1-ITGC", "soc2", "SOC 1 / ICFR", "Contrôles généraux informatiques impactant la donnée financière", "Auditer la piste d'audit financière, les accès ERP et changements applicatifs.", "Matrice ICFR / SOC 1 Type II", "Detective", "Medium", "not-started"),

  // ── ISO/IEC 27701 (5 controls) ──
  C("27701-5.2", "iso27701", "PIMS Gouvernance", "Extension du SMSI à la protection de la vie privée (PIMS)", "Vérifier l'intégration du DPO et des exigences PII dans le SMSI ISO 27001.", "Manuel PIMS intégré", "Preventive", "Critical", "compliant"),
  C("27701-7.2", "iso27701", "Responsable (PII)", "Bases légales, minimisation et finalités déterminées", "Auditer le registre des traitements et le principe de minimisation des données IA.", "Registre des traitements", "Preventive", "Critical", "partial"),
  C("27701-7.3", "iso27701", "Droits personnes", "Procédure d'exercice des droits (accès, effacement, opposition)", "Tester le respect du délai légal de réponse (30 jours) sur des demandes réelles.", "Registre demandes droits PII", "Corrective", "High", "compliant"),
  C("27701-7.4", "iso27701", "Privacy by Design", "Évaluation d'impact vie privée (PIA) dès la conception", "Vérifier la réalisation d'une PIA avant tout nouveau projet IA ou collecte PII.", "Dossiers PIA signés", "Preventive", "Critical", "partial"),
  C("27701-8.2", "iso27701", "Sous-traitant PII", "Encadrement des sous-traitants et transferts internationaux", "Contrôler les DPA et mécanismes de transfert (CCT/BCR) avec tous les prestataires.", "DPA signés, registre transferts", "Preventive", "High", "not-started"),

  // ── RGPD / GDPR (6 controls) ──
  C("RGPD-ART5", "rgpd", "Principes", "Licéité, loyauté, transparence et minimisation (Art. 5-6)", "Vérifier la base légale de chaque traitement (consentement, contrat, intérêt légitime).", "Registre Art. 30, mentions info", "Preventive", "Critical", "compliant"),
  C("RGPD-ART13", "rgpd", "Transparence", "Information claire des personnes concernées (Art. 13-14)", "Auditer les politiques de confidentialité et bandeaux cookies/traceurs.", "Politique vie privée, audit cookies", "Preventive", "High", "compliant"),
  C("RGPD-ART22", "rgpd", "IA & Profilage", "Décision individuelle automatisée et profilage (Art. 22)", "Vérifier le droit à l'intervention humaine et à la contestation des scores IA.", "Procédure recours humain Art. 22", "Preventive", "Critical", "partial"),
  C("RGPD-ART32", "rgpd", "Sécurité", "Mesures techniques et organisationnelles (pseudonymisation, chiffrement)", "Auditer l'anonymisation/pseudonymisation des données d'entraînement IA.", "Preuves pseudonymisation, audits", "Preventive", "Critical", "partial"),
  C("RGPD-ART33", "rgpd", "Violations", "Notification CNIL/autorité < 72h en cas de violation (Art. 33)", "Tester la procédure d'alerte interne et le registre des violations de données.", "Registre violations, playbook 72h", "Corrective", "Critical", "compliant"),
  C("RGPD-ART35", "rgpd", "AIPD", "Analyse d'Impact relative à la Protection des Données (Art. 35)", "Vérifier l'AIPD obligatoire pour traitements à grande échelle, biométrie ou IA.", "AIPD validées par le DPO", "Preventive", "Critical", "not-started"),

  // ── Loi 09-08 Maroc / CNDP (5 controls) ──
  C("0908-ART12", "loi0908", "Formalités CNDP", "Déclarations préalables et demandes d'autorisation CNDP", "Vérifier les récépissés et autorisations CNDP pour tous les fichiers (RH, clients, vidéo, IA).", "Récépissés & autorisations CNDP", "Preventive", "Critical", "partial"),
  C("0908-ART4", "loi0908", "Consentement", "Consentement exprès et information préalable (Art. 4-5)", "Auditer les formulaires de collecte (mentions Loi 09-08, finalité, destinataires).", "Formulaires conformes Loi 09-08", "Preventive", "High", "compliant"),
  C("0908-ART21", "loi0908", "Données sensibles", "Autorisation spécifique pour données sensibles / biométrie / santé", "Contrôler l'autorisation expresse CNDP avant tout traitement biométrique ou médical.", "Décisions d'autorisation CNDP", "Preventive", "Critical", "non-compliant"),
  C("0908-ART43", "loi0908", "Transferts", "Autorisation de transfert de données à l'étranger (Art. 43-44)", "Vérifier l'autorisation CNDP pour tout hébergement Cloud ou API IA hors du Maroc.", "Autorisations transfert CNDP", "Preventive", "Critical", "non-compliant"),
  C("0908-ART23", "loi0908", "Sécurité", "Confidentialité et sécurité des traitements (Art. 23)", "Auditer les engagements de confidentialité et mesures d'accès aux bases PII.", "Clauses confidentialité, logs accès", "Preventive", "High", "compliant"),

  // ── ISO 22301 (5 controls) ──
  C("22301-8.2", "iso22301", "BIA", "Analyse d'Impact sur l'Activité (BIA) — RTO / RPO", "Vérifier la formalisation des RTO/RPO et DMIA pour chaque processus critique.", "Dossier BIA approuvé", "Preventive", "Critical", "compliant"),
  C("22301-8.3", "iso22301", "Stratégie PCA", "Stratégie de continuité et sites/fournisseurs de secours", "Auditer la redondance des infrastructures critiques et fournisseurs Cloud/IA.", "Plan de continuité (PCA)", "Preventive", "High", "partial"),
  C("22301-8.4", "iso22301", "PRA / Crise", "Plans de Reprise d'Activité (PRA) et cellule de crise", "Contrôler les annuaires de crise, procédures de bascule et communication.", "Dossier PRA, annuaire crise", "Corrective", "Critical", "compliant"),
  C("22301-8.5", "iso22301", "Exercices", "Programme annuel d'exercices et tests de bascule", "Vérifier le dernier compte-rendu d'exercice PRA avec mesure réelle du RTO.", "PV test PRA annuel + RETEX", "Detective", "Critical", "partial"),
  C("22301-9.1", "iso22301", "Amélioration", "Mise à jour du PCA/PRA suite aux changements SI", "Confirmer l'actualisation des plans après chaque refonte applicative.", "Historique révisions PCA/PRA", "Detective", "Medium", "not-started"),

  // ── ISO 31000 (4 controls) ──
  C("31000-5", "iso31000", "Cadre ERM", "Intégration du management des risques dans la gouvernance", "Vérifier l'engagement de la Direction et la politique ERM transversale.", "Politique ERM d'entreprise", "Preventive", "High", "compliant"),
  C("31000-6.3", "iso31000", "Contexte", "Définition du contexte interne/externe et critères de risque", "Auditer l'alignement des critères d'impact financier, légal et réputationnel.", "Référentiel échelles ERM", "Preventive", "Medium", "compliant"),
  C("31000-6.4", "iso31000", "Appréciation", "Identification, analyse et évaluation consolidée des risques", "Contrôler la consolidation des risques cyber, IA, juridiques et opérationnels.", "Cartographie risques consolidée", "Detective", "High", "partial"),
  C("31000-6.5", "iso31000", "Traitement", "Suivi des plans d'action et indicateurs KRI", "Vérifier le suivi mensuel des Key Risk Indicators (KRI) en comité.", "Tableaux de bord KRI", "Detective", "High", "not-started"),

  // ── ISO/IEC 20000-1 (4 controls) ──
  C("20000-8.2", "iso20000", "Catalogue SLA", "Catalogue de services IT/IA et suivi des SLA", "Auditer le respect des engagements de disponibilité et temps de résolution.", "Rapports mensuels SLA", "Detective", "High", "compliant"),
  C("20000-8.5", "iso20000", "Changements", "Gestion des changements et mises en production (ITIL)", "Vérifier l'évaluation d'impact, rollback plan et validation CAB.", "Registre changements, PV CAB", "Preventive", "High", "compliant"),
  C("20000-8.6", "iso20000", "Incidents & Problèmes", "Résolution des incidents majeurs et analyse des causes racines", "Auditer la distinction incident vs problème et la clôture des RCA.", "Rapports RCA, base problèmes", "Corrective", "Medium", "partial"),
  C("20000-8.3", "iso20000", "Fournisseurs", "Gestion des prestataires et sous-traitants de services", "Contrôler les revues trimestrielles de performance des infogérants.", "Comptes-rendus revues SLA tiers", "Detective", "Medium", "not-started"),

  // ── DORA (UE) (6 controls) ──
  C("DORA-CH2", "dora", "Gestion Risques TIC", "Cadre de gouvernance et résilience TIC sous responsabilité du Conseil", "Vérifier l'approbation par l'organe de direction de la stratégie de résilience numérique.", "Stratégie DORA signée", "Preventive", "Critical", "partial"),
  C("DORA-CH3", "dora", "Incidents TIC", "Classification et notification des incidents majeurs aux régulateurs", "Auditer les seuils de classification et les formulaires de reporting initial/intermédiaire/final.", "Procédure notification DORA", "Corrective", "Critical", "partial"),
  C("DORA-CH4", "dora", "Tests TLPT", "Tests de résilience opérationnelle numérique et Threat-Led Pentesting (TLPT)", "Vérifier le planning des tests annuels et exercices TIBER-EU/TLPT tous les 3 ans.", "Programme tests résilience & TLPT", "Detective", "Critical", "not-started"),
  C("DORA-CH5-REG", "dora", "Tiers TIC", "Registre d'information des prestataires TIC (Register of Information)", "Auditer l'exhaustivité du registre contractuel des fournisseurs Cloud, SaaS et IA.", "Registre DORA des tiers TIC", "Detective", "Critical", "non-compliant"),
  C("DORA-CH5-CL", "dora", "Tiers TIC", "Clauses contractuelles DORA & stratégies de sortie (Exit Plans)", "Vérifier les droits d'audit illimités, SLA et plans de réversibilité des tiers critiques.", "Avenants DORA, Exit Plans testés", "Preventive", "Critical", "not-started"),
  C("DORA-CH6", "dora", "Partage Threat Intel", "Dispositifs de partage de renseignements sur les cybermenaces", "Contrôler la participation à des cercles CERT/ISAC sectoriels financiers.", "Preuves adhésion ISAC/CERT", "Detective", "Medium", "compliant"),

  // ── PCI-DSS v4.0 (5 controls) ──
  C("PCIDSS-1-2", "pcidss4", "Segmentation CDE", "Isolation stricte du Cardholder Data Environment (CDE)", "Auditer les règles pare-feu et tests de segmentation prouvant l'isolation du CDE.", "Schéma réseau CDE, test segmentation", "Preventive", "Critical", "compliant"),
  C("PCIDSS-3-4", "pcidss4", "Protection PAN", "Chiffrement fort / tokenisation des données de cartes (PAN/SAD)", "Vérifier l'absence de stockage CVV/CVC et le masquage/tokenisation en base.", "Scan PAN, architecture tokenisation", "Preventive", "Critical", "compliant"),
  C("PCIDSS-6", "pcidss4", "AppSec & WAF", "Développement sécurisé, inventaire scripts paiement & WAF (6.4.3)", "Contrôler l'intégrité des scripts JavaScript sur pages de paiement (SRI/CSP).", "Config WAF, inventaire scripts 6.4.3", "Preventive", "High", "partial"),
  C("PCIDSS-8", "pcidss4", "Authentification", "MFA obligatoire pour tout accès au CDE et mots de passe 12+ car.", "Tester l'enforcement MFA sur console admin, VPN et accès CDE.", "Config MFA CDE, politique pwd", "Preventive", "Critical", "compliant"),
  C("PCIDSS-11", "pcidss4", "Tests & ASV", "Scans trimestriels ASV, pentests annuels et détection FIM", "Vérifier les 4 derniers rapports ASV passants et le pentest interne/externe.", "Rapports ASV, rapport pentest", "Detective", "Critical", "partial"),

  // ── HDS / HIPAA (4 controls) ──
  C("HDS-1", "hds_hipaa", "Hébergement Santé", "Certification HDS des hébergeurs et chiffrement données de santé", "Vérifier les certificats HDS en cours de validité et le chiffrement des données médicales.", "Certificat HDS, config crypto", "Preventive", "Critical", "compliant"),
  C("HDS-2", "hds_hipaa", "Traçabilité Santé", "Journalisation nominative des accès aux dossiers médicaux", "Auditer la traçabilité consultation/modification/export des données de santé.", "Logs d'accès nominatifs santé", "Detective", "Critical", "partial"),
  C("HIPAA-TECH", "hds_hipaa", "HIPAA Security", "Sauvegardes sécurisées, BAA et contrôle d'accès d'urgence", "Vérifier la signature des Business Associate Agreements (BAA) avec les tiers/IA.", "Contrats BAA signés", "Preventive", "High", "not-started"),
  C("HIPAA-BREACH", "hds_hipaa", "Notification", "Procédure de notification en cas de fuite PHI", "Contrôler le processus de notification réglementaire et d'information des patients.", "Procédure notification PHI", "Corrective", "High", "compliant"),

  // ── TISAX (4 controls) ──
  C("TISAX-IS", "tisax", "Sécurité Info", "Maturité VDA ISA ≥ niveau cible sur sécurité de l'information", "Vérifier l'auto-évaluation VDA ISA et le niveau AL2/AL3 requis par le constructeur.", "Grille VDA ISA complétée", "Detective", "High", "partial"),
  C("TISAX-PROTO", "tisax", "Protection Prototypes", "Sécurité physique et logique des prototypes & plans CAO", "Auditer les zones protégées prototypes, verrouillage écrans et marquage.", "Audit zone prototype, règles CAO", "Preventive", "Critical", "not-started"),
  C("TISAX-DATA", "tisax", "Protection Données", "Conformité protection des données véhicules connectés & clients", "Contrôler les contrôles d'accès aux données télématiques et R&D.", "Matrice accès R&D / télématique", "Preventive", "High", "partial"),
  C("TISAX-LABEL", "tisax", "Échange Labels", "Publication et validité du label sur le portail ENX", "Vérifier la validité triennale du label TISAX et la portée des sites.", "Attestation ENX TISAX", "Detective", "Medium", "compliant"),

  // ── ISO/IEC 62443 OT/IoT (5 controls) ──
  C("62443-ZONES", "iso62443", "Architecture OT", "Modèle Zones et Conduits (Purdue Model) et pare-feu IT/OT", "Auditer la DMZ industrielle isolant les automates SCADA/PLC du réseau bureautique.", "Schéma Purdue IT/OT, règles DMZ", "Preventive", "Critical", "partial"),
  C("62443-IAC", "iso62443", "Identité OT", "Contrôle d'accès aux automates, stations d'ingénierie et accès distants", "Vérifier le MFA et la journalisation des maintenances distantes fournisseurs OT.", "Logs bastion OT, comptes PLC", "Preventive", "Critical", "non-compliant"),
  C("62443-SI", "iso62443", "Intégrité OT", "Protection contre les supports amovibles (USB) et durcissement", "Contrôler les bornes de décontamination USB et le verrouillage des ports.", "Politique USB OT, logs kiosque", "Preventive", "High", "partial"),
  C("62443-MON", "iso62443", "Détection OT", "Sondes passives de détection d'anomalies industrielles (NDR OT)", "Vérifier la visibilité passive sur les protocoles Modbus, OPC-UA, S7comm.", "Console NDR OT (Nozomi/Claroty)", "Detective", "High", "not-started"),
  C("62443-PATCH", "iso62443", "Compensatoire", "Mesures compensatoires pour équipements OT non patchables", "Auditer le virtual patching et l'isolation stricte des systèmes legacy.", "Registre exceptions & compensatoires", "Corrective", "High", "partial"),

  // ── Directives Bank Al-Maghrib - BAM 1/W/2023 (5 controls) ──
  C("BAM-GOV", "bam", "Gouvernance BAM", "Gouvernance cyber, RSSI indépendant et reporting au Conseil", "Vérifier le rattachement du RSSI et le rapport annuel cyber transmis à BAM.", "Organigramme RSSI, rapport annuel BAM", "Preventive", "Critical", "compliant"),
  C("BAM-CLOUD", "bam", "Cloud & Externalisation", "Conformité Directive Cloud / Externalisation & localisation données", "Auditer le dossier d'analyse de risque Cloud et les autorisations BAM/CNDP.", "Dossier Cloud BAM, clauses réversibilité", "Preventive", "Critical", "partial"),
  C("BAM-SOC", "bam", "Détection & SOC", "Surveillance continue SOC 24/7 et veille CERT bancaire", "Contrôler la supervision 24/7 des actifs critiques et l'intégration des alertes BAM.", "Contrats/KPIs SOC 24/7", "Detective", "Critical", "compliant"),
  C("BAM-TEST", "bam", "Tests & Audits", "Tests d'intrusion annuels et exercices de cyber-résilience", "Vérifier la réalisation de pentests par prestataire qualifié et le suivi des plans.", "Rapports pentest, plan remédiation", "Detective", "High", "partial"),
  C("BAM-INC", "bam", "Notification BAM", "Déclaration des incidents cyber majeurs à Bank Al-Maghrib", "Auditer la procédure d'escalade et les délais de notification réglementaire.", "Procédure déclaration incident BAM", "Corrective", "Critical", "compliant"),

  // ── Loi 05-20 Maroc & DNSSI (5 controls) ──
  C("0520-CLASS", "loi0520", "Classification SI", "Classification des systèmes d'information selon les niveaux DNSSI", "Vérifier l'homologation et la classification des actifs sensibles et OIV.", "Inventaire SI classifié Loi 05-20", "Preventive", "Critical", "partial"),
  C("0520-HOMO", "loi0520", "Homologation", "Dossier d'homologation de sécurité et arrêté d'acceptation", "Contrôler la validité des décisions d'homologation de sécurité des SI critiques.", "Décisions d'homologation signées", "Preventive", "Critical", "not-started"),
  C("0520-AUDIT", "loi0520", "Audits Qualifiés", "Audits de sécurité réguliers via prestataires qualifiés PASSI/DNSSI", "Vérifier la fréquence des audits techniques/organisationnels selon le niveau de criticité.", "Rapports d'audit DNSSI", "Detective", "Critical", "partial"),
  C("0520-DECL", "loi0520", "Incidents maCERT", "Notification des incidents cyber à l'autorité nationale (DGSSI/maCERT)", "Auditer la procédure de signalement rapide au maCERT et la préservation des preuves.", "Procédure signalement maCERT", "Corrective", "Critical", "compliant"),
  C("0520-CRYPTO", "loi0520", "Cryptographie", "Conformité réglementaire des moyens de cryptologie et hébergement", "Vérifier les déclarations/autorisations des solutions de chiffrement utilisées.", "Registre solutions crypto", "Preventive", "High", "not-started")
];

// ── Section 6: Audit Objectives Quick-Scope Mapping ──
window.GRC_OBJECTIVES = [
  {
    id: "obj-ai-gov",
    title: "Certifier la gouvernance de l'IA",
    subtitle: "AIMS certifiable & analyse d'impact",
    frameworks: ["iso42001", "iso42005"],
    color: "#d9a962"
  },
  {
    id: "obj-ai-tech",
    title: "Évaluer les risques techniques & biais IA",
    subtitle: "Robustesse, dérive, Red Team & OWASP LLM",
    frameworks: ["iso23894", "iso22989", "iso24028", "nist_ai_rmf", "owasp_llm"],
    color: "#ff6b1a"
  },
  {
    id: "obj-legal",
    title: "Auditer conformité légale IA & données",
    subtitle: "EU AI Act, RGPD, ISO 27701 & Loi 09-08",
    frameworks: ["eu_ai_act", "rgpd", "iso27701", "loi0908"],
    color: "#7c5cff"
  },
  {
    id: "obj-cyber",
    title: "Auditer la sécurité globale SI & Cloud",
    subtitle: "ISO 27001/27005/27017, COBIT, NIST CSF, CIS, SOC 2",
    frameworks: ["iso27001", "iso27005", "iso27017", "cobit2019", "nist_csf2", "cis_v8", "soc2"],
    color: "#22d3ee"
  },
  {
    id: "obj-resilience",
    title: "Auditer résilience, OT & secteur financier",
    subtitle: "ISO 22301/31000/20000, DORA, PCI-DSS, BAM, Loi 05-20",
    frameworks: ["iso22301", "iso31000", "iso20000", "dora", "pcidss4", "hds_hipaa", "tisax", "iso62443", "bam", "loi0520"],
    color: "#34d399"
  }
];

// ── Combined Quick Audit Packs ──
window.GRC_PACKS = [
  { id: "pack-iso-dual", name: "Pack Combiné ISO 42001 + ISO 27001", frameworks: ["iso42001", "iso27001", "iso27701"] },
  { id: "pack-maroc", name: "Pack Réglementaire Maroc (Loi 05-20 + 09-08 + BAM)", frameworks: ["loi0520", "loi0908", "bam"] },
  { id: "pack-ai-sec", name: "Pack Audit IA & Sécurité LLM Complet", frameworks: ["iso42001", "iso23894", "iso42005", "nist_ai_rmf", "eu_ai_act", "owasp_llm"] }
];

// ── 6-Phase Audit Lifecycle Blueprint (Animated Circuit) ──
window.GRC_AUDIT_PHASES = [
  {
    id: "phase-1",
    num: "01",
    title: "Cadrage & Périmètre (Scoping)",
    duration: "Jours 1–2",
    desc: "Définir les objectifs d'audit, les systèmes IA/SI cibles, le périmètre Cloud et les exigences réglementaires.",
    steps: [
      "Identifier l'objectif d'audit et sélectionner les référentiels applicables",
      "Cartographier l'inventaire des modèles IA, datasets, API LLM et actifs Cloud",
      "Désigner le Lead Auditor, les propriétaires métiers et le DPO/AI Officer",
      "Valider la charte d'audit et le calendrier d'entretiens"
    ]
  },
  {
    id: "phase-2",
    num: "02",
    title: "Analyse d'Écarts & Impact (Gap & AIIA)",
    duration: "Jours 3–5",
    desc: "Évaluer la classification EU AI Act, réaliser l'AIIA (ISO 42005) / AIPD (RGPD) et identifier les manques documentaires.",
    steps: [
      "Classifier les systèmes IA (Inacceptable, Haut Risque, Limité, Minimal)",
      "Revoir les analyses d'impact AIIA (ISO 42005) et AIPD (RGPD Art. 35)",
      "Vérifier les formalités CNDP (Loi 09-08) et homologations DNSSI (Loi 05-20)",
      "Établir la cartographie préliminaire des écarts de conformité"
    ]
  },
  {
    id: "phase-3",
    num: "03",
    title: "Collecte de Preuves & Tests Techniques",
    duration: "Jours 6–9",
    desc: "Vérifier l'efficacité opérationnelle : tests de biais, Red Teaming OWASP LLM, scans vulnérabilités et revues IAM.",
    steps: [
      "Auditer les preuves documentaires (PSSI, Model Cards, DPA, PCA/PRA)",
      "Exécuter les tests OWASP LLM (Prompt Injection, fuite PII, Excessive Agency)",
      "Contrôler les métriques d'équité, d'explicabilité (XAI) et de drift MLOps",
      "Vérifier MFA, SIEM, CSPM Cloud et sauvegardes immuables"
    ]
  },
  {
    id: "phase-4",
    num: "04",
    title: "Triage des Risques & Non-Conformités",
    duration: "Jours 10–11",
    desc: "Qualifier les constats (Majeure, Mineure, Observation) selon ISO 27005 / ISO 23894 / ISO 31000.",
    steps: [
      "Consolider les constats de non-conformité et preuves associées",
      "Scorer la criticité (Vraisemblance × Impact métier/réglementaire)",
      "Croiser les dépendances entre normes (ex: ISO 42001 ↔ ISO 27001 ↔ RGPD)",
      "Valider les constats contradictoires avec les équipes techniques"
    ]
  },
  {
    id: "phase-5",
    num: "05",
    title: "Plan CAPA & Boucle de Remédiation",
    duration: "Jours 12–13",
    desc: "Construire le plan d'actions correctives et préventives (CAPA) avec responsables et jalons mesurables.",
    steps: [
      "Assigner un propriétaire et une échéance SLA à chaque non-conformité",
      "Prioriser les correctifs critiques (Kill-Switch IA, DLP LLM, MFA, CNDP)",
      "Vérifier les preuves de correction (Retest / Repair verification)",
      "Documenter les acceptations formelles de risques résiduels"
    ]
  },
  {
    id: "phase-6",
    num: "06",
    title: "Restitution Executive & Certification",
    duration: "Jour 14",
    desc: "Générer le rapport d'audit PDF exécutif et le classeur Excel (.xlsx) complet pour le Comité d'Audit.",
    steps: [
      "Finaliser la note de synthèse et les scores par référentiel",
      "Exporter le Rapport Exécutif PDF pour la Direction / Comité d'Audit",
      "Exporter le Workbook Excel (.xlsx) multi-onglets pour le suivi CAPA",
      "Archiver la session d'audit (JSON) et planifier l'audit de suivi"
    ]
  }
];
