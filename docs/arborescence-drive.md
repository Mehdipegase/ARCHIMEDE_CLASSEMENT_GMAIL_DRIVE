# Arborescence Drive — relevé du 13 décembre 2026

**Statut :** relevé de l'organisation existante (racine et principaux sous-dossiers), pas une nouvelle structure à appliquer de force. Ce dépôt étant public, les intitulés d'affaires, personnes, adresses, références, identifiants Drive et catégories privées sont masqués. Les listes ne sont pas un inventaire récursif exhaustif. Les répertoires historiques sont conservés jusqu'à contrôle.

## Racine centrale

```text
01 - PEGASE LCA
02 - PHENIX STS
03 - SCI SLIME
04 - MCA PERSONNEL
05 - INBOX_A_CLASSER
06 - LOGICIELS & AUTOMATISATIONS
07 - PILOTAGE & PROJETS
08 - MEDIAS & COMMUNICATION
09 - DOSSIERS PRIORITAIRES & RACCOURCIS
90 - ARCHIVES
```

Des fichiers isolés et dossiers de travail temporaires restent à la racine. Ne pas déplacer les exports, fichiers de pilotage ou dossiers de travail actifs sans contrôle de leurs dépendances.

## 01 — Holding

```text
00 - PILOTAGE HOLDING & ECHEANCES
01 - ADMINISTRATION & GOUVERNANCE
02 - COMPTABILITE & FISCALITE
    2023 / 2024 / 2025 / 2026
03 - JURIDIQUE & CONTRATS
04 - BANQUES & FINANCEMENTS
05 - PARTICIPATIONS & FILIALES
06 - PATRIMOINE & INVESTISSEMENTS
07 - PROJETS & DEVELOPPEMENT
00_A_CLASSER_EMAIL_LOCAL
98 - HISTORIQUE - CLASSEMENT RESTANT
99 - A CLASSER - PEGASE LCA
PEGASE SAISIE DOC
    PDF / INVENTAIRE SHEET / Media / Image / autres imports
```

Les autres dossiers hérités (anciens comptes, pièces jointes, factures, formulaires, imports divers) restent à inventorier et à orienter vers l'entité réelle. Le compte source ne détermine pas automatiquement l'entité.

## 02 — Activité travaux

```text
00_TABLEAU_DE_BORD_SUIVI
00_A_CLASSER_PHENIX_STS
01_ADMIN_SOCIETE
02_CLIENTS_DEVIS_FACTURES
03_CHANTIERS_PROJETS
    [un dossier par chantier identifié]
04_FOURNISSEURS_ACHATS_TARIFS
05_COMPTABILITE_FISCALITE
    2024 / 2025 / 2026
06_MATERIEL_ENGINS_VEHICULES
07_PHOTOS_CHANTIERS
08_JURIDIQUE_ASSURANCES_LITIGES
09 - DEVELOPPEMENT COMMERCIAL & PROSPECTION
10 - LOCATION ENGINS & LIVRAISONS
11 - BANQUE & FINANCEMENT
PHENIX STS - Banque visuelle Publicité & Réseaux
PHENIX STS SAISIE DOC
    PDF
99_A_CLASSER_PHENIX_STS
99_ARCHIVES_A_CLASSER_MANUELLEMENT
    EMAILS_PJ_A_VERIFIER
    DOUBLONS_CONFIRMES_A_VALIDER
```

Un devis reçu est un document fournisseur, non un devis client. Facture, avoir, bon de livraison et offre de prix sont des types distincts. Un chantier possède un dossier stable et un index, avec des raccourcis vers les pièces de référence lorsqu'ils sont possibles. Les noms réels des chantiers ne sont pas publiés.

## 03 — SCI active

```text
00_PILOTAGE_ECHEANCES_TABLEAU_DE_BORD
00_INBOX_A_CLASSER
01_ADMINISTRATIF_SOCIETE
02_COMPTABILITE_FISCALITE
03_BANQUE_FINANCEMENT
04_BIENS_IMMOBILIERS
05_LOCATAIRES_BAUX_LOYERS
06_TRAVAUX_FACTURES
07_ASSURANCES_SINISTRES
08_URBANISME_AUTORISATIONS
09_PROCEDURES_JURIDIQUES
10_NOTAIRES_TITRES_CADASTRE
11_RECOMMANDES_AR24_PREUVES
97_INDEX_SHEETS
98_RAPPORTS_MIGRATION
99_DOUBLONS_A_SUPPRIMER
```

Périmètre à préserver. Respecter les exclusions des flux et les règles spécifiques de chaque affaire. Le nom de la quarantaine ne constitue pas une autorisation de suppression. Les références de pièces et les preuves restent intactes.

## 04 — Personnel

```text
00_INBOX_A_CLASSER
01_ADMINISTRATIF
01_ADMINISTRATIF_PERSONNEL
    FORMATION & COMPETENCES
    [justificatifs confidentiels à vérifier]
02_IMPOTS
03_BANQUE
04_[categorie privee]
05_ASSURANCES
06_ABONNEMENTS_FACTURES
07_LOCATIONS_PERSO
    CAF_ALLOCATIONS
    COPROPRIETE_SYNDIC
    GESTION_LOCATION
    TRAVAUX_DIAGNOSTICS
    Loyers_Quittances
08_PROCEDURES_PERSO
09_RECOMMANDES_AR24
10_VEHICULES
11_VENTE_LOTS_PERSONNELS
12_[categorie privee]
13_[medias personnels]
14_[loisirs]
15_[categorie privee]
PERSO SAISIE DOC
    PDF
90_ARCHIVES
98_RAPPORTS_MIGRATION
99_INDEX_SHEETS
    INDEX_DOCUMENTS
    CONTACTS_GOOGLE
    ABONNEMENTS_A_VERIFIER
99_A_SUPPRIMER_APRES_VALIDATION
```

Les deux dossiers administratifs coexistent : comparer les droits, les contenus et les index avant une éventuelle consolidation. Un avis d'échéance avec solde débiteur ne doit pas être considéré comme un paiement reçu.

## 05–09 — Espaces transversaux

- 05 : zone d'entrée générale, vide lors du relevé direct. Ne pas confondre avec toutes les zones d'entrée historiques.
- 06 : scripts Google Apps Script, prompts et assistants IA, système email vers Drive, outils et historiques, tests techniques, sécurité à contrôler. Le système email contient les étapes `00_inbox_email`, `01_extraction_pj`, `02_dedoublonnage`, `03_a_verifier`, `04_pret_drive`, `05_envoye_drive`, `index`, `logs`, analyses et code source de la passerelle.
- 07 : pilotage immobilier, quotidien, IA et automation, projets divers.
- 08 : banque média, imports photo/vidéo, anciens montages, fonds mixtes à trier.
- 09 : dossiers prioritaires et liens vers affaires ; préserver les originaux et remplacer les raccourcis cassés seulement après vérification de leur cible et droits.

## 90 — Archives

```text
01 - SOCIETES EN VEILLE & ANCIENNES SOCIETES
    01 - SCI SAM
        00_INBOX_A_CLASSER
        01_ADMINISTRATIF_SOCIETE
        02_COMPTABILITE_FISCALITE
        03_BANQUE_FINANCEMENT
        04_BIENS_IMMOBILIERS
        05_LOCATAIRES_BAUX_LOYERS
        09_PROCEDURES_JURIDIQUES
        SCI SAM SAISIE DOC
        Photos SCI SAM - Import historique
        99_DOUBLONS_A_VALIDER
    02 - SLI
        00_A_CLASSER_SLI
        00_INBOX_A_CLASSER
        01_ADMINISTRATIF_SOCIETE
        02_COMPTABILITE_FISCALITE
        03_BANQUE_FINANCEMENT
        09_PROCEDURES_JURIDIQUES
        SLI Saisie DOC
    03 - MCA IMMOBILIER
    04 - JDS CONSTRUCTION
    05 - ACSM
    SCI SAM - Archives historiques à fusionner
    SLI - Archives historiques à fusionner
    CHANTIERS_A_IDENTIFIER
06 - INVITATIONS AGENDA HISTORIQUES
97 - DIVERS - A IDENTIFIER
98 - IMPORTS HISTORIQUES - CLASSEMENT RESTANT
    [17 sous-dossiers directs relevés : imports locaux, téléchargements,
     archives à décompresser, pièces jointes et documents à vérifier]
99 - DOSSIERS VIDES A SUPPRIMER
DOUBLONS_A_VERIFIER
[archives ZIP originaux, anciennes années, anciens supports et outils]
```

Ne pas fusionner les archives de plusieurs sociétés, ni traiter comme doublons des versions différentes. Les archives ZIP originales sont conservées.

## Dépôts et accès

Cinq dossiers de dépôt existent dans des Drives partagés distincts : personnel, SCI active, SCI historique, SLI, TPMG. Les dépôts PHENIX général, ACSM et immobilier restent à configurer après contrôle des espaces disponibles. Les raccourcis et droits des comptes secondaires ne sont pas testés de bout en bout.

## Maintenance

Après chaque lot, vérifier les métadonnées et les compteurs ; maintenir le journal privé et l'index existant ; actualiser ce document uniquement si une structure change. Toute nouvelle arborescence doit distinguer état constaté, proposition et déploiement effectif. Aucun identifiant opérationnel, nom de personne ou pièce privée dans GitHub public.
