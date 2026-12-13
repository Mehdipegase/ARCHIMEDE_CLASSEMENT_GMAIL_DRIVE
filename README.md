# ARCHIMÈDE — Organisation Gmail & Drive

Référentiel méthodologique pour centraliser les documents de plusieurs comptes Google sans dupliquer les archives. NommaDocs désigne le processus de classification et de renommage.

## Architecture
- Un espace central Google Workspace conserve les documents de référence.
- Chaque compte secondaire dispose d'un accès de consultation aux seuls dossiers autorisés, via des raccourcis Drive, et d'un dossier de dépôt dans un véritable Drive partagé de l'organisation.
- Les raccourcis ne remplacent pas les permissions sur les cibles. Les comptes externes doivent être autorisés selon la politique de l'organisation.
- Gmail est la source, Drive l'archive, Sheets le registre, GitHub la documentation générique et les scripts.

## Règles opérationnelles
1. Identifier le compte source, l'entité et l'affaire avant classement.
2. Préserver les dossiers et les identifiants utilisés par les automatisations existantes.
3. Vérifier les fichiers binaires par SHA-256 lorsque disponible ; ne jamais dédupliquer sur le seul nom.
4. Garder un original de référence et utiliser des raccourcis pour les accès supplémentaires.
5. Placer les copies exactes en quarantaine ; aucune suppression définitive automatisée.
6. Renommer avec une date attestée, un code entité, un type, un interlocuteur, un objet et, le cas échéant, un montant vérifié.
7. Conserver les anciens noms, ID, chemins, empreintes et décisions dans un journal privé.
8. Ne pas traiter les dossiers exclus d'un flux. Les opérations manuelles autorisées restent distinctes.
9. Tester les droits, la propriété et le quota de stockage avec un fichier fictif avant toute migration en volume.
10. Examiner les flux existants avant d'en créer de nouveaux ; ne pas activer un remplaçant sans validation.

## Confidentialité
Ce dépôt est destiné à la méthode générale. Aucun document réel, adresse électronique, identifiant Drive, export Gmail, donnée personnelle, secret ou clé API ne doit y être publié. Les registres opérationnels sont conservés dans le Drive privé.

## Documentation
- [Architecture des accès et dépôts](docs/architecture-acces-depots.md)
- [Procédure NommaDocs et contrôle des migrations](docs/procedure-nommadocs.md)

- [Arborescence Drive constatée et sous-dossiers](docs/arborescence-drive.md)
- [Gmail, dépôts et suivi de progression](docs/gmail-depots-suivi.md)

État au 13 décembre 2026 : arborescence principale relevée, rangement historique en cours, cinq dépôts créés, droits et automatisations non validés de bout en bout. Voir les indicateurs datés dans le suivi. La présence de cette documentation ne signifie pas que les automatisations sont installées ou testées.
