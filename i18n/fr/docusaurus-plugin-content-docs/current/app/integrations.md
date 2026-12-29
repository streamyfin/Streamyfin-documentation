---
title: Streamystats, Marlin et les autres extensions
description: Ce que Streamystats, Marlin, KefinTweaks et Jellysearch ajoutent à Streamyfin, et où les activer.
---

Streamyfin marche sans aucun d'eux. Ce sont des projets à part, que la personne qui gère le serveur installe, et que Streamyfin peut utiliser une fois en place. Pour Seerr, voir [Demander des films et des séries](./seerr.md).

Sur un téléphone ou une tablette, ils sont dans **Paramètres**, puis **Extensions**. Si une ligne affiche **Désactivé par l'administrateur**, la personne qui gère le serveur a choisi pour tout le monde.

## Streamystats

[Streamystats](https://github.com/fredrikburmester/streamystats) tient des statistiques sur ce qui est regardé sur un serveur Jellyfin. Dans Streamyfin, il ajoute :

- des films et des séries recommandés pour vous, sur **Accueil**
- un onglet **Listes de suivi**, pour des listes de choses à regarder, à garder pour vous ou à partager
- les listes que le serveur met en avant, sur **Accueil**
- un autre moteur de recherche pour les films et les séries

Ouvrez **Streamystats**, entrez son **URL**, activez ce que vous voulez et appuyez sur **Enregistrer**. L'onglet **Listes de suivi** apparaît dès que l'adresse est enregistrée. **Masquer l'onglet des listes de suivi** le retire.

## Marlin

[Marlin](https://github.com/fredrikburmester/marlin-search) est un moteur de recherche pour une bibliothèque Jellyfin. Il cherche aussi dans les descriptions, les acteurs et les studios, pas seulement dans les titres.

Ouvrez **Marlin Search**, activez **Activer la recherche Marlin**, entrez son **URL** et appuyez sur **Enregistrer**. Vous ne pouvez pas l'utiliser en même temps que Streamystats : son interrupteur reste bloqué tant que l'application a une adresse Streamystats.

Marlin lit votre bibliothèque de temps en temps, donc un titre tout juste ajouté au serveur peut mettre un moment à apparaître.

## KefinTweaks

[KefinTweaks](https://github.com/ranaldsgift/KefinTweaks) modifie le site de Jellyfin et a sa propre liste de choses à regarder. Activez **Activer l'intégration de la liste de suivi** pour la retrouver dans l'application : ouvrez une bibliothèque, puis choisissez **Watchlist** dans **Filtrer par**.

## Jellysearch

[Jellysearch](https://gitlab.com/DomiStyle/jellysearch) remplace la recherche du serveur lui-même. Il n'y a rien à activer dans l'application.

## Sur une TV

Les applications pour TV n'ont pas de page pour ces extensions. Les rangées de Streamystats et l'onglet **Listes de suivi** apparaissent si le serveur donne l'adresse, avec le [plugin Streamyfin](../plugin/index.md).

## Quand ça ne marche pas {#when-it-does-not-work}

- **Recherche** ne trouve plus rien : le moteur de recherche choisi ne répond pas. Pour revenir à la recherche de Jellyfin, désactivez **Activer la recherche Marlin**, ou désactivez **Utiliser pour la recherche** dans **Streamystats** et appuyez sur **Enregistrer**. Les morceaux, les albums et les artistes utilisent toujours la recherche de Jellyfin.
- La personne qui gère le serveur vient de changer quelque chose : appuyez sur **Rafraîchir les paramètres depuis le serveur** en bas de **Extensions**.
- Le service est derrière une page de connexion : voir [Un serveur derrière une passerelle](./behind-a-gateway.md#seerr-streamystats-and-marlin).
