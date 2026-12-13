# Architecture des accès et dépôts

## Modèle cible
Dans chaque compte secondaire : deux raccourcis, « 01 - ARCHIVES - [ENTITE] » et « 02 - DEPOT DOCUMENTS - [ENTITE] ». La consultation pointe vers les originaux autorisés dans l'espace central. Le dépôt pointe vers un dossier du Drive partagé Workspace appartenant à l'organisation.

## Contrôle avant mise en service
- Vérifier les comptes, les membres, les restrictions de partage externe et les cibles par ID.
- Ne pas partager le Drive central entier avec un compte métier. Appliquer le moindre privilège.
- Réutiliser les espaces existants. Un raccourci ancien inaccessible n'est pas une preuve de suppression.
- Tester avec un document fictif : consultation, dépôt, propriété organisationnelle, stockage, droits après classement et absence de doublon.
- Conserver les anciens liens jusqu'à validation des nouveaux.

## Flux documentaire
Gmail / dépôt manuel → extraction → contrôle SHA-256 → identification de l'entité → classement → index privé → contrôle final.
Un compte source n'est pas nécessairement l'entité propriétaire du document. Les documents ambigus restent en zone de vérification à accès restreint. Aucun transfert entre entités sans justification.
Les dépôts sont des zones transitoires, pas des archives parallèles. Avant déplacement entre espaces, contrôler les permissions et la propriété ; préserver l'accès légitime.
