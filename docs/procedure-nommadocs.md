# Procédure NommaDocs

## Convention
DATE - ENTITE - TYPE - INTERLOCUTEUR - OBJET - MONTANT.ext
La date provient du document ou du message source ; une date de réception doit être explicitement identifiée. Le montant est facultatif. Conserver l'extension. Ne pas modifier les références de pièces juridiques déjà communiquées.

## Contrôle par lot
1. Inventorier IDs, noms, parents, droits, tailles et empreintes.
2. Examiner le contenu avant de déterminer l'entité et la destination.
3. Comparer les empreintes exactes ; ne pas assimiler des versions différentes.
4. Déplacer et renommer sans modifier les octets, en préservant les droits.
5. Conserver les copies exactes en quarantaine, sans suppression définitive.
6. Relire les métadonnées et vérifier les compteurs.
7. Documenter les changements dans le registre privé (ID, ancien/nouveau nom, parent, hash, référence conservée, statut, retour arrière).
8. Arrêter en cas de conflit, contenu illisible, droits incertains ou dépendance active.

## Automatisation
Les flux existants doivent être inventoriés avant toute activation. Un traitement relancé doit être idempotent : identifiant de message et de pièce jointe, empreinte et référence Drive. L'état terminé nécessite une vérification effective du fichier dans Drive.
Les exclusions propres aux dossiers sensibles priment sur les règles générales. Aucune suppression, transmission externe ou modification des permissions non autorisée.
