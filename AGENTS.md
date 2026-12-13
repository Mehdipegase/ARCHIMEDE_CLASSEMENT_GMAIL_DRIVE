# AGENTS — ARCHIMÈDE / NommaDocs

Instructions de travail communes à Codex et aux autres assistants disposant des accès autorisés. Ce dépôt décrit la méthode, pas les données privées. Les accès réels ne sont jamais présumés.

## Avant toute mission
1. Lire README.md, docs/arborescence-drive.md, docs/procedure-nommadocs.md et docs/gmail-depots-suivi.md.
2. Confirmer le compte, le périmètre, les exclusions, les dossiers de référence et les dépendances des flux existants.
3. Ne pas traiter les dossiers sensibles exclus, les archives sources originales ou les exports de travail actifs sans autorisation adaptée.
4. Ne jamais publier dans ce dépôt public les contenus de documents, adresses, identifiants Drive, noms de personnes, données privées, journaux opérationnels ni secrets. Conserver ces éléments dans le Drive privé.

## Traitement par lots
- Inventorier par ID avec pagination et reprise ; annoncer les listes tronquées.
- Comparer les noms normalisés et tailles uniquement pour sélectionner des candidats.
- Valider les doublons binaires par SHA-256 ou comparaison des octets. Vérifier également l'entité, les droits et le contexte documentaire. Les références différentes d'une même commande restent des documents distincts.
- Préférer un original déjà classé et préserver son identifiant ; vérifier le contenu avant de renommer ou de classer. Date, type, numéro et montant doivent être attestés ; montant facultatif.
- Mettre les copies exactes en quarantaine sans suppression définitive. Préserver les preuves, versions, références de pièces et droits utiles. Ne jamais traiter les raccourcis comme de nouvelles copies.
- Relire les métadonnées après chaque opération et vérifier que les octets sont inchangés. Consigner avant/après, IDs, SHA-256 et référence conservée dans un registre privé permettant le retour arrière.
- En cas d'incertitude, maintenir le fichier et signaler le motif. Ne pas inventer de résultat ni de test.
- Actualiser les index existants et réconcilier les compteurs ; éviter de créer des systèmes concurrents.

## Indicateurs et continuité
Rapporter séparément : fichiers inventoriés, références correctement classées, renommages, doublons isolés, cas à vérifier, erreurs et limites. Ne pas assimiler une arborescence créée à un classement complet. Le taux global exige un inventaire exhaustif et un dénominateur explicite. Mettre à jour la documentation générique si une règle ou une structure change.

## Gmail / automatisations
Conserver les libellés historiques de provenance et distinguer source et entité de destination. Vérifier les accès, déclencheurs, actions, connexions, historique et dépendances avant toute modification. Ne pas désactiver un flux actif avant validation du remplaçant. Aucun envoi réel, changement de partage ou déclenchement externe non demandé. Tester sur des données fictives avec autorisation et vérifier les résultats. Ne pas confondre réception observée avec transfert exhaustif.
