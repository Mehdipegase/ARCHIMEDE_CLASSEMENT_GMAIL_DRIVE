# Gmail, dépôts et suivi de progression

Relevé de référence : 2026-12-13. Les libellés historiques sont conservés pour ne pas casser les filtres et automatisations. Les noms d'adresses et identifiants sont maintenus exclusivement dans le registre privé.

## Organisation Gmail

```text
03 SOURCES EMAIL
    PEGASE NATIF
    MCA.IMMO13
    MCA.RECHERCHE.IMMO
    SCI SLIME
    PHENIX STS
    ACSM
    TPMG CHIFFRAGE
    SLI NEGOCE
[libellés thématiques propres aux entités]
[libellés d'action et dossiers en cours]
[libellés techniques masqués, dont Pabbly]
```

Source d'un message et entité de destination sont deux informations distinctes. Un message transféré peut concerner une autre société. Ne pas supprimer de libellé, ne pas modifier de filtre, ni ajouter de flux en double sans vérifier les dépendances. Les comptes sources gardent une copie.

## Matrice des comptes secondaires

| Entité | Activité récente repérée dans Gmail central | Dépôt Drive partagé créé |
|---|---|---|
| Personnel | Oui | Oui |
| Travaux | Oui | Non, général à configurer |
| SCI active | Oui | Oui |
| SCI historique | Non constatée sur 90 jours | Oui |
| Négoce | Non constatée sur 90 jours | Oui |
| ACSM | Non constatée sur 90 jours | Non |
| Chiffrage TPMG | Oui | Oui |
| Immobilier | Oui, libellé source | Non, à vérifier |

Ces observations ne démontrent ni l'exhaustivité des transferts ni les permissions effectives des comptes secondaires. Aucun test de dépôt ou de transfert de bout en bout n'a été exécuté. L'accès connecté Gmail est celui du compte central uniquement.

## Schéma d'indexation privé

Réutiliser les index existants. Champs minimaux : identifiant Drive, nom original, nom actuel, entité, affaire, type, date attestée, montant et nature si applicable, compte source, identifiant message et pièce jointe si disponible, parent d'origine et actuel, SHA-256, statut, référence canonique, date de vérification, agent, retour arrière. Les colonnes de suivi ne doivent pas contenir de secrets. Les références juridiques existantes priment sur la convention générique.

## Indicateurs

- Structure racine : 10 espaces principaux présents sur 10 (100 % de création structurelle, pas de classement intégral).
- Dépôts : 5 sur 8 prévus (62,5 % de création). Les droits restent à contrôler.
- Sources secondaires avec activité repérée sur 90 jours : 5 sur 8 (62,5 %, activité observée, pas de preuve de transfert complet).
- Trois anciens dossiers de saisie : listings limités à 100 éléments chacun, sous-dossiers compris ; inventaire non exhaustif. D'autres zones d'import historique existent.
- Dernier lot : trois documents de référence reclassés, trois copies exactes mises en quarantaine, six vérifications SHA-256 réussies, zéro suppression définitive.
- Pourcentage global de documents correctement classés : non calculable avec les données actuelles.

## Calcul futur du taux réel

Inventorier récursivement chaque dossier par ID avec pagination complète, sans suivre les raccourcis comme de nouvelles copies. Distinguer fichiers de référence validés, à vérifier, non classés, copies exactes isolées et éléments techniques exclus. Mesurer :
1. Taux de traitement = (références validées + copies exactes isolées et vérifiées) / fichiers physiques inventoriés dans le périmètre, hors exclusions justifiées.
2. Taux de classement des références = références validées / références identifiées à classer, doublons exclus.
3. Couverture d'inventaire = dossiers entièrement parcourus / dossiers détectés, en explicitant les limites.
Ne pas assimiler le simple emplacement dans un dossier à une validation du contenu. Dater le relevé, conserver les dénominateurs et réconcilier les compteurs.

## Prochaines actions

Inventorier les anciens dossiers de saisie et imports historiques avec pagination ; contrôler les flux existants ; tester un compte secondaire à la fois avec un fichier fictif ; vérifier propriété, droits et quota ; actualiser les index par lot. SCI active : exclusions spécifiques à respecter. Ne pas activer de nouvelle automatisation ni envoyer de message sans autorisation.

## Relevé complémentaire du 13 décembre 2026

Inventaire direct élargi à 1 000 éléments par dossier, avant les quatre dernières mises en quarantaine du lot :

| Zone | Fichiers recensés |
|---|---:|
| Personnel — saisie et PDF | 578 |
| Activité travaux — saisie et PDF | au moins 1 192 |
| Holding — saisie et sous-dossiers | au moins 1 998 |
| Total | au moins 3 768 |

Ces chiffres incluent des copies et des documents potentiellement déjà classés ailleurs. Ils ne constituent pas le dénominateur de tout le Drive. Plusieurs listes atteignent la limite de 1 000 résultats ; une demande de 10 000 a été rejetée par le fournisseur. Les autres imports historiques ne sont pas inclus.

Dernier lot : cinq références renommées (dont une déplacée vers le matériel), six copies exactes isolées, onze vérifications de métadonnées et SHA-256 réussies. Aucune suppression définitive. Une comparaison ciblée des anciens imports et dossiers fournisseurs, matériel, location et comptabilité a remonté vingt correspondances candidates par nom normalisé et taille ; ce nombre ne constitue pas un nombre de doublons confirmés. La validation SHA-256 reste obligatoire. Les factures d'une même commande avec références distinctes doivent rester séparées.

Décision : le dépôt reste public pour l'instant. Documentation méthodologique uniquement, sans identifiants Drive, coordonnées, références de factures réelles, données privées ou journaux opérationnels.

## Relevé complémentaire — traitement fournisseurs et inventaire PDF

Lot suivant du 13 décembre 2026 : huit factures fournisseurs de référence renommées à partir des dates et numéros de facture attestés, huit copies exactes déplacées en quarantaine, seize contrôles de métadonnées et SHA-256 réussis, aucune suppression définitive. Les références distinctes d'une même commande sont conservées. Les montants ne sont pas ajoutés lorsqu'ils n'ont pas été vérifiés.

Inventaire ciblé après ce lot : recherche paginée des PDF non supprimés, par dossier parent exact et identifiant unique. Les pages ont été parcourues jusqu'à absence de jeton suivant pour chacun des six dossiers.

| Zone | PDF directs du dossier de saisie | PDF du sous-dossier PDF | Total PDF recensés |
|---|---:|---:|---:|
| Personnel | 174 | 290 | 464 |
| Activité travaux | 69 | 209 | 278 |
| Holding | 96 | 2514 | 2610 |
| Total | 339 | 3013 | 3352 |

Le relevé couvre seulement les PDF retournés par cette recherche, pas les images, autres formats, autres dossiers d'archives ni les fichiers déjà classés. Une autre liste limitée à 1000 éléments a retourné 195 PDF dans le sous-dossier travaux ; elle contient également de nombreux autres formats et ne constitue pas un inventaire exhaustif. Ne pas additionner les anciens compteurs de tous formats à ce relevé PDF. Les 3352 PDF recensés ne sont pas tous nécessairement non classés : certains peuvent avoir une référence identique déjà rangée. Le pourcentage de rangement global reste non calculable. Les prochains lots doivent prioriser les correspondances exactes avec les documents de référence et maintenir une trace privée des modifications.

## Lot suivant — consolidation des imports de la holding

Le 13 décembre 2026 : neuf documents de référence renommés et reclassés, six copies exactes isolées, quinze opérations vérifiées par métadonnées et SHA-256, aucune suppression définitive. Onze PDF ont quitté le sous-dossier historique PDF de la holding et quatre références ont quitté son dossier de factures et avoirs à identifier. Quatre références ont rejoint la comptabilité annuelle de la holding et cinq les achats de l'activité travaux. Les comptes annuels déjà classés restent à leur emplacement de référence. Les documents facturés à une autre entité ont été orientés d'après le contenu et non l'adresse de réception. Les factures et avoirs sont conservés séparément. Les recherches par référence et les empreintes exactes ont servi de contrôle, sans prétendre à un dédoublonnage exhaustif de tous les espaces. Aucune modification des permissions, des flux actifs ou du classement de la SCI active. Les index opérationnels restent à réconcilier.

## Lot suivant — séries de facturation récurrente

Le 13 décembre 2026 : douze références renommées, dont dix déplacées vers les catégories de destination, trois copies exactes isolées, quinze opérations vérifiées par métadonnées et SHA-256, aucune suppression définitive. Douze factures mensuelles de comptabilité de la holding sont désormais réunies dans l'exercice 2026, présence contrôlée mois par mois sur le listing. Pour un fournisseur de services cloud, cinq factures de janvier à mai et un duplicata de novembre sont présents ; la valeur fiscale de ce duplicata reste à vérifier et les autres mois à rechercher. La facture de décembre 2025 reçue en janvier 2026 a été classée dans l'exercice 2025 selon la date de la pièce. Les factures d'une autre société ont été orientées vers ses achats. Aucun paiement ou encaissement n'est déduit de la présence des factures. Les recherches de références ne garantissent pas l'absence de doublons ailleurs. Les index opérationnels restent à réconcilier. Aucune modification des permissions, des flux actifs ou du classement de la SCI active.

## Lot suivant — contrats, banque et gestion locative

Le 13 décembre 2026 : trois références renommées et déplacées (une lettre de mission signée, un mandat de facturation électronique et une facture de frais bancaires), trois copies exactes de comptes rendus de gestion locative isolées. Six contrôles post-opération réussis par métadonnées et SHA-256. Les références locatives restent dans le pilotage immobilier, sans modifier ce dossier actif. Une pièce de la SCI active repérée dans les imports est restée en place conformément aux exclusions. Aucune suppression, modification des droits ni activation de flux.

### Compteur de reprise

Inventaire paginé des six dossiers de saisie et PDF avant le lot : 3 329 PDF distincts, dont 2 587 dans les imports de la holding, 464 dans les imports personnels et 278 dans ceux de l'activité travaux. Après les six sorties vérifiées du sous-dossier historique PDF de la holding : solde arithmétique attendu de 3 323 PDF (2 581 holding, 464 personnel, 278 travaux), sous réserve de changements concomitants. Base antérieure : 3 352 PDF. Réduction nette attendue : 29 PDF, soit environ 0,87 % de la base ciblée. Cette mesure n'est pas le taux global de classement du Drive.

### Conditions de clôture du projet

1. Inventorier tous les autres dossiers historiques et formats, en excluant les raccourcis du comptage physique et en respectant les périmètres protégés.
2. Traiter les candidats par empreinte exacte et lire les documents uniques avant classement ; journal privé de retour arrière et réconciliation des index existants.
3. Vérifier les huit anciens raccourcis, créer les trois dépôts manquants si les espaces appropriés sont disponibles ; valider les droits des huit comptes secondaires et leurs transferts de bout en bout.
4. Auditer les déclencheurs, connexions, historiques et dépendances des flux existants ; ne rien activer avant validation.
5. Tester sur une pièce fictive autorisée, vérifier le propriétaire, le quota, le classement, le journal et l'absence de doublon.
6. Valider les exceptions et les compteurs ; aucune suppression définitive sans décision explicite.

Les registres opérationnels et identifiants restent privés. Le suivi public ne comporte que des données agrégées et des règles générales.

## Lot suivant — inventaire par lots et pilote Apps Script

Huit copies exactes d'anciens justificatifs de la holding ont été isolées après comparaison SHA-256, contrôle des droits et vérification des parents après déplacement. Les huit références déjà rangées restent en place. Aucune suppression définitive, modification des droits ou activation d'un flux.

Le module apps-script/Inventaire.gs et son manifeste sont enregistrés dans le dépôt. Le pilote lit les métadonnées des dossiers explicitement autorisés, conserve un état de pagination, compare les empreintes exactes, tailles et types MIME, et écrit les candidats dans un tableau privé. Il ne classe ni ne supprime les fichiers automatiquement. Les tests de logique sur données fictives ont réussi ; l'exécution Apps Script réelle reste à valider. Un classeur pilote local avec six sources, sept références, cinq exclusions et le journal privé du dernier lot a été préparé. L'import natif dans Drive n'a pas abouti ; le classeur doit être importé et le projet lié installé depuis Google Sheets. Aucun déclencheur n'est configuré.

La passerelle historique Gmail retrouvée contient un mécanisme d'envoi et un installateur de déclencheur : elle reste inchangée. Sa présence ne prouve pas l'activation du déclencheur. Les flux Pabbly ne sont pas audités de bout en bout.

L'inventaire direct élargi a renvoyé 3 680 fichiers dans un seul sous-dossier historique (huit pages, pagination non terminée) et 1 246 dans son dossier parent direct (trois pages terminées), tous formats confondus. Ces nombres ne doivent pas être additionnés aux compteurs PDF comme s'il s'agissait de fichiers distincts supplémentaires. Le pilote ne parcourt pas encore récursivement les sous-dossiers. Les statistiques globales restent incomplètes.

## Lot suivant — archives locatives et reprise du pilote

Le 13 décembre 2026 : inventaire direct paginé des deux anciens dossiers personnels (578 fichiers, dont 464 PDF avant intervention) et de deux dossiers de référence (337 PDF). La comparaison par taille a isolé 56 candidats à une référence unique. Quinze candidats contrôlés par SHA-256 : neuf copies exactes déplacées en quarantaine avec vérification post-opération ; six correspondances de taille sans empreinte identique laissées intactes. Il reste 41 candidats de cette sélection initiale à vérifier. Les originaux et leurs versions distinctes sont conservés. Le solde attendu du périmètre historique personnel est de 455 PDF, sous réserve d'autres modifications simultanées. Aucun fichier supprimé. Les tailles ne constituent jamais une preuve de doublon.

Nouvelle tentative d'import du classeur pilote dans Google Sheets : rejet INVALID_ARGUMENT, aucun tableau natif confirmé. Le module Apps Script reste disponible dans le dépôt mais n'est pas installé ni exécuté sur le compte Google. L'inventaire par le connecteur permet de continuer en attendant l'installation manuelle. Les résultats paginés du connecteur ne fournissent pas directement SHA-256 : une lecture des métadonnées par fichier reste nécessaire. Les permissions, les anciens flux et la SCI active n'ont pas été modifiés. Les index opérationnels restent à réconcilier.

## Clôture de la première sélection de doublons locatifs

Reprise : 41 candidats supplémentaires examinés. Dix-neuf copies exactes ont été renommées et déplacées en quarantaine ; vingt-deux rapprochements non confirmés ont été laissés en place. Les dix-neuf opérations ont été contrôlées après exécution (parents, nom, SHA-256). Avec le lot précédent : 56/56 candidats contrôlés, 28 doublons exacts isolés et 28 rapprochements écartés. Aucun document supprimé. Ce résultat valide uniquement cette sélection par taille avec une référence unique, non le dédoublonnage exhaustif des archives personnelles. Ne pas traiter les documents non identiques comme des doublons.

Nouvel inventaire direct complet des deux dossiers historiques personnels après intervention : 174 PDF dans le dossier de saisie et 262 PDF dans son sous-dossier PDF, soit 436 PDF encore présents (contre 464 avant la sélection). Tous formats confondus : 550 fichiers directs dans ces deux dossiers. La réduction des PDF sur ce périmètre est de 28/464, soit 6,03 %. Ce n'est pas le taux global de rangement du Drive. L'étape suivante est la comparaison avec d'autres catégories de référence et l'analyse des documents uniques. Aucun changement de partage, d'automatisation ou de la SCI active. L'installation du scanner et la réconciliation des index restent à faire.

## Lot suivant — contrôle des références personnelles

Comparaison des deux dossiers historiques personnels avec neuf catégories de référence : 370 PDF de référence directs recensés, 27 candidats à une référence unique contrôlés, 27 copies exactes déplacées en quarantaine et vérifiées. Dix documents de référence déjà rangés ont également été déplacés : deux versions distinctes de documents de formation, cinq documents d'assurance (dont quatre offres distinctes et non quatre contrats souscrits) et trois documents dont l'identité ou l'appartenance doit être vérifiée dans un dossier confidentiel existant. Trois noms de copies ont été rectifiés après découverte d'un mauvais classement de référence. Un dossier FORMATION & COMPETENCES a été créé sous l'administratif personnel et vérifié. Aucun fichier supprimé, aucun changement de droits ou de flux, aucune intervention dans la SCI active.

Relevé après lot : 159 PDF dans le dossier de saisie personnel et 250 dans son sous-dossier PDF, soit 409 PDF (523 fichiers de tous formats), pagination directe terminée. Base de comparaison initiale : 464 PDF. Réduction vérifiée : 55 PDF, soit 11,85 % sur ces deux dossiers uniquement. Deux sélections cumulées : 83 candidats contrôlés, 55 copies exactes isolées et 28 rapprochements écartés. Le classement intégral des documents restants n'est pas validé. Des catégories génériques historiques peuvent être erronées : l'identité binaire confirme un doublon mais ne confirme pas le titre, le type ou l'entité du document de référence. Vérifier le contenu avant de renommer le document de référence, conserver les versions distinctes et orienter les pièces tierces ou illisibles vers une revue privée. Les index opérationnels et le scanner restent à finaliser.

## Lot suivant — contrôle des sous-catégories administratives

Le 13 décembre 2026 : comparaison des deux anciens dossiers personnels (409 PDF avant intervention) avec huit sous-dossiers de référence (264 PDF directs), tous listings directs terminés. 92 candidats par taille à référence unique détectés ; huit examinés sur le contenu et l'empreinte, tous huit confirmés et déplacés en quarantaine. Huit références reclassées après lecture : deux factures de diagnostics, une attestation d'assurance locative, un échéancier de service, une facture acquittée liée à un véhicule et trois pièces dont le titulaire ou l'appartenance nécessite une revue confidentielle. Seize opérations vérifiées après exécution. Les montants prévus d'un échéancier ne sont pas assimilés à des paiements. Aucun fichier supprimé, aucun changement de permissions, de flux ou de la SCI active. Les 84 autres candidats de cette sélection restent à contrôler.

Relevé après intervention : 151 PDF dans le dossier de saisie personnel et 250 dans le sous-dossier PDF, soit 401 PDF et 515 fichiers tous formats. Sur la base initiale de 464 PDF, 63 sorties vérifiées (13,58 % de réduction du périmètre des imports uniquement). Les trois sélections cumulées comptent 91 candidats contrôlés, 63 doublons isolés et 28 rapprochements écartés. Le classement intégral ne peut pas être déduit de ces chiffres. Les index opérationnels et l'installation du scanner restent à finaliser. Les identifiants, noms réels des pièces et données de tiers ne sont pas publiés dans ce dépôt public.
