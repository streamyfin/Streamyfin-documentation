---
title: Streamystats, Marlin et les autres extensions
description: Ce que Streamystats, Marlin, KefinTweaks et Jellysearch ajoutent à Streamyfin, et où les activer.
---

Streamyfin marche sans aucun d'eux. Ce sont des projets à part, que la personne qui gère le serveur installe, et que Streamyfin peut utiliser une fois en place. Pour Seerr, voir [Demander des films et des séries](./seerr.md).

Ils sont tous sur une même page. Sur un téléphone ou une tablette, ouvrez l'onglet **Plus**, puis **Réglages**, puis **Intégrations**. Sur une TV, ouvrez **Réglages**, puis **Intégrations**. Il n'y a pas de bouton pour enregistrer : un choix s'applique tout de suite, et une adresse dès que vous avez fini de la saisir.

Si une ligne affiche **Désactivé par l'administrateur**, la personne qui gère le serveur a choisi pour tout le monde.

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) tient des statistiques sur ce qui est regardé sur un serveur Jellyfin. Dans Streamyfin, il ajoute :

- des films et des séries recommandés pour vous, sur **Accueil**
- des **Listes de suivi**, pour des listes de choses à regarder, à garder pour vous ou à partager
- les listes que le serveur met en avant, sur **Accueil**
- un autre moteur de recherche pour les films et les séries

Sous **Streamystats**, entrez son **URL**. Activez ensuite ce que vous voulez voir sur **Accueil** : **Recommandations de films**, **Recommandations de séries** ou **Listes de suivi promues**. Ces lignes restent grisées tant qu'il n'y a pas d'adresse.

**Listes de suivi** apparaît dès que l'adresse est enregistrée, dans l'onglet **Plus** sur un téléphone et dans son propre onglet sur une TV. Pour l'enlever, activez **Masquer l'onglet des listes de suivi** dans **Réglages**, puis **Interface**.

**Désactiver Streamystats** efface l'adresse, désactive ce qui en dépend et rend la recherche à Jellyfin.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) est un moteur de recherche pour une bibliothèque Jellyfin. Il cherche aussi dans les descriptions, les acteurs et les studios, pas seulement dans les titres.

Sous **Marlin**, entrez son **URL**, puis choisissez-le comme [moteur de recherche](#choose-the-search-engine).

Marlin lit votre bibliothèque de temps en temps, donc un titre tout juste ajouté au serveur peut mettre un moment à apparaître.

## Choisir le moteur de recherche {#choose-the-search-engine}

**Moteur de recherche**, sous **Marlin**, indique ce qui répond quand vous utilisez **Recherche** : **Jellyfin**, **Marlin** ou **Streamystats**. Les deux derniers se choisissent une fois leur adresse remplie. L'adresse seule ne change pas la recherche : il faut encore choisir.

Les morceaux, les albums et les artistes utilisent toujours la recherche de Jellyfin.

## KefinTweaks

[KefinTweaks](https://github.com/ranaldsgift/KefinTweaks) modifie le site de Jellyfin et a sa propre liste de choses à regarder. Activez **Activer l'intégration de la liste de suivi** pour la retrouver dans l'application : ouvrez une bibliothèque, puis choisissez **Watchlist** dans **Filtrer par**.

## Jellysearch

[Jellysearch](https://gitlab.com/DomiStyle/jellysearch) remplace la recherche du serveur lui-même. Il n'y a rien à activer dans l'application.

## Quand ça ne marche pas {#when-it-does-not-work}

- **Recherche** ne trouve plus rien : le moteur de recherche choisi ne répond pas. Pour revenir à la recherche de Jellyfin, choisissez **Jellyfin** dans **Moteur de recherche**.
- « Impossible de charger vos listes de suivi » : l'application n'arrive pas à joindre Streamystats. Vérifiez son adresse, et que le service tourne.
- La personne qui gère le serveur vient de changer quelque chose : choisissez **Rafraîchir les paramètres depuis le serveur** en bas de la page **Intégrations**.
- Le service est derrière une page de connexion : voir [Un serveur derrière une passerelle](./behind-a-gateway.md#seerr-streamystats-and-marlin).
