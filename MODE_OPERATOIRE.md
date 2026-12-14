# Mode Opératoire — Yousecop-GRC-AI-Audit

Guide pratique d'utilisation pour conduire une mission d'audit GRC & IA complète, documenter les preuves et générer les livrables PDF / Excel (`.xlsx`).

---

## 1. Lancement & Configuration Initiale

1. Ouvrir `index.html` via un serveur HTTP local (`python -m http.server 8772 --bind 127.0.0.1`) ou directement dans un navigateur moderne.
2. Le thème par défaut est **Cyber Cyan**. Vous pouvez basculer entre **Cyber Cyan**, **Obsidian Gold**, **Ember Flow** et **Violet Tracker** via le sélecteur en haut à droite ou avec la touche `T`.
3. Raccourcis clavier :
   - `1` : Executive Overview
   - `2` : Catalogue des 28 Normes & Référentiels
   - `3` : Studio d'Audit Live
   - `4` : Cycle Audit (6 Phases) & Arbre Risque IA
   - `5` : Checklists & Packs Combinés
   - `6` : Rapports PDF & Excel (`.xlsx`)
   - `T` : Changer de thème

---

## 2. Démarrer un Nouvel Audit (Vierge 0 % ou Baseline Démo)

- Par défaut, l'outil démarre à **0 % (`Not Started`)** sur les 161 contrôles et les 6 phases afin de permettre à l'auditeur de commencer une mission directement depuis le début.
- Pour charger un jeu de données de démonstration ou réinitialiser à tout moment :
  1. Aller dans **Studio d'Audit Live** (`3`).
  2. Cliquer sur **Charger Baseline Démo** (pour pré-remplir des exemples de conformité/écarts) ou **Réinitialiser Audit Vierge** (pour revenir à `0 %`).
- Toutes vos modifications sont automatiquement sauvegardées dans `localStorage`.

---

## 3. Cadrage par Objectif ou Pack Combiné

- Depuis **Executive Overview**, cliquez sur l'un des **5 Objectifs d'Audit (Section 6)** pour filtrer le Studio sur les normes cibles.
- Depuis **Studio d'Audit Live** ou **Checklists & Packs**, utilisez les packs prêts à l'emploi :
  - **Pack Combiné ISO 42001 + ISO 27001** (+ ISO 27701)
  - **Pack Réglementaire Maroc** (Loi 05-20 + Loi 09-08 + Directives BAM)
  - **Pack Audit IA & Sécurité LLM Complet** (ISO 42001 + 23894 + 42005 + NIST AI RMF + EU AI Act + OWASP LLM)

---

## 4. Évaluer les Contrôles & Documenter les Preuves

Dans le **Studio d'Audit Live** :
1. Sélectionner le **Statut Audit** (`Not Started`, `Non-Compliant`, `Partial`, `Compliant`, `N/A`).
   - Le score global (`Health Score`) se recalcule automatiquement (`Compliant = 1.0`, `Partial = 0.5`, hors `N/A`).
2. Ajuster le niveau de **Maturité (`M0` à `M5`)** et renseigner le **Responsable**.
3. Cliquer sur **Notes / Preuve** pour ouvrir la fiche détaillée et consigner :
   - Les références des preuves vérifiées (PSSI, Model Card, rapport Red Team, récépissé CNDP…).
   - Les écarts constatés et le plan d'action **CAPA**.

---

## 5. Qualifier un Système IA (Cycle & Arbre de Décision)

Dans **Cycle Audit & Arbre IA** (`4`) :
1. Cocher les étapes accomplies dans les **6 phases de mission** (Cadrage, Gap & AIIA, Tests Techniques, Triage, CAPA, Restitution).
2. Dans l'**Arbre de Décision Risque IA**, cocher les critères applicables au système audité (Pratique interdite Art. 5, Haut Risque OIV/RH/Crédit, GPAI/LLM, PII/Transfert) pour obtenir le verdict **EU AI Act / ISO 42005** et la liste des obligations d'audit.

---

## 6. Générer les Rapports PDF & Excel (.xlsx)

Dans **Rapports PDF & Excel** (`6`) :
1. Renseigner les métadonnées de mission (*Organisation Auditée*, *Lead Auditor*, *Périmètre*, *Date*, *Note de Synthèse*).
2. Cliquer sur **Générer Rapport Exécutif PDF** → la fenêtre d'impression s'ouvre avec la mise en page prête pour **Enregistrer au format PDF**.
3. Cliquer sur **Exporter Classeur Excel (.xlsx — 4 onglets)** → télécharge un fichier `.xlsx` contenant :
   - `Executive Summary` (KPIs & scores par norme)
   - `All Controls Audit` (les 161 contrôles avec statut, maturité, propriétaire, constats)
   - `Non-Conformities CAPA` (plan de remédiation filtré sur les écarts)
   - `Audit Phases` (suivi des 6 phases de mission)
4. Utiliser **Sauvegarde JSON** / **Importer JSON** pour archiver ou partager une session d'audit.
