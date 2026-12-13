# Inventaire ARCHIMÈDE — pilote sans modification documentaire

## Ce que fait le module
Inventaire des enfants directs des dossiers explicitement autorisés (tous formats, pagination Drive v3). Il ne suit pas les raccourcis et ne descend pas dans les sous-dossiers : ajouter chaque dossier voulu à la configuration privée, après vérification. Il reprend les pages au prochain lancement, compare SHA-256, taille et MIME, et produit des candidats à contrôler. Les correspondances de plusieurs références, les fichiers sans SHA-256, les entités mixtes et les documents sans correspondance ont un statut distinct. Ce rapport n'est pas une autorisation de déplacer ou supprimer.

## Installation manuelle
1. Ouvrir un Google Sheet privé, dans Mon Drive du compte central, sans aucun partage. Ne pas remplacer un ancien index opérationnel.
2. Extensions > Apps Script. Créer un projet lié au tableau et coller le contenu de Inventaire.gs dans Code.gs. Ne pas utiliser le projet de passerelle Gmail existant.
3. Paramètres du projet > afficher le manifeste appsscript.json dans l'éditeur. Remplacer son contenu par le manifeste fourni. Vérifier la présence de Drive v3 dans Services. Si nécessaire ajouter le service Drive avancé. Sur un projet Cloud standard, activer aussi l'API Drive côté Cloud.
4. Exécuter archimedeInitialiser, autoriser uniquement l'accès aux métadonnées Drive et au tableau courant. Vérifier que les quatre onglets ARCH_CFG, ARCH_ETAT, ARCH_INVENTAIRE et ARCH_CANDIDATS sont présents.
5. Dans ARCH_CFG, saisir ROLE, ENTITE et ID_DOSSIER. Rôles SOURCE (imports), REFERENCE (documents déjà rangés), EXCLU (périmètres protégés). Une ligne par dossier réel et ID unique. Les sources mêlant plusieurs entités portent MIXTE. Ne pas utiliser de racine globale, ni de dossiers dont les droits ou dépendances sont incertains. Renseigner les exclusions protégées réelles avant de lancer.
6. Lancer archimedeInventorier. Si l'état n'est pas TERMINE partout, relancer manuellement la même fonction. En cas d'erreur de jeton ou de modification concurrente, ne pas effacer l'inventaire : repartir dans un nouveau tableau après contrôle.
7. Quand tous les dossiers sont TERMINE, lancer archimedeComparer. Examiner le rapport dans ARCH_CANDIDATS. Les fichiers identiques ne sont jamais déplacés par ce module. Les liens, noms, droits, entités et références doivent être revalidés avant toute action séparée. Le script ne lit pas les octets ni le contenu des documents.

## Sécurité et limites
Manifeste limité à drive.metadata.readonly et spreadsheets.currentonly. Aucun accès Gmail, UrlFetchApp, déclencheur, suppression, modification Drive, partage ni transfert vers GitHub. Les noms et IDs restent dans le tableau privé. Le projet refuse un tableau partagé ou dont le propriétaire unique n'est pas confirmé. Les exclusions sont contrôlées dans l'ascendance de chaque dossier. Les lignes sont écrites dans des onglets dédiés ; la reprise élimine les répétitions par paire dossier/fichier. Ne pas éditer les lignes de configuration ou d'état pendant l'exécution. L'inventaire n'est pas une photographie transactionnelle : en cas de mutations simultanées, refaire un relevé avant validation. Les fichiers natifs Google et les raccourcis ne sont pas dédoublonnés par SHA-256. Des droits inconnus bloquent toute opération ultérieure.

Les tests locaux de la logique (empreintes, taille, MIME, références multiples, source mixte, fichier sans hash, répétitions, formule malveillante et configuration invalide) ont réussi sur données fictives. L'exécution sur Apps Script, les autorisations OAuth et la reprise sur un vrai tableau restent à tester. Ce module n'est pas encore déployé. Ne créer aucun déclencheur récurrent avant validation.

Documentation Google :
- https://developers.google.com/apps-script/advanced/drive
- https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list
- https://developers.google.com/workspace/drive/api/reference/rest/v3/files
- https://developers.google.com/apps-script/guides/services/quotas
