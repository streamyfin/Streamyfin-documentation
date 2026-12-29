---
title: Accueil, bibliothèques et recherche
description: Trouver quoi regarder depuis l'accueil, vos bibliothèques, la recherche et vos favoris, et choisir ce qu'ils affichent.
---

L'application s'ouvre sur **Accueil**. Sur un téléphone ou une tablette, les autres onglets sont **Bibliothèque**, **Recherche** et **Plus**, qui contient [tout le reste](#more-tabs). Vous pouvez [donner son propre onglet à une bibliothèque](#a-tab-for-one-library).

Sur une TV, les onglets sont en haut de l'écran, et [certaines pages sont différentes](./tv.md).

## Accueil {#home}

L'écran d'accueil affiche, de haut en bas :

- un carrousel de titres à commencer ou à reprendre ;
- **Continuer à regarder** : ce que vous avez commencé sans le finir ;
- **À suivre** : le prochain épisode des séries que vous suivez ;
- une rangée par bibliothèque, avec ses derniers ajouts ;
- **Films suggérés**.

Tirez l'écran vers le bas pour l'actualiser. La personne qui gère le serveur peut remplacer ces rangées par d'autres, avec [le plugin Streamyfin](../plugin/index.md).

Sur un téléphone ou une tablette, la flèche en haut de l'écran ouvre [vos téléchargements](./downloads.md). De l'autre côté, un bouton [lit sur un autre appareil](./chromecast.md), et le bouton **SyncPlay** crée ou rejoint un groupe qui [regarde en même temps](./syncplay.md). La personne qui gère le serveur décide quels comptes peuvent utiliser SyncPlay.

### Changer ce qu'il affiche {#change-what-it-shows}

Sur un téléphone ou une tablette, ouvrez l'onglet **Plus**, puis **Réglages**, puis **Accueil**. Sur une TV, ouvrez **Réglages**, puis **Accueil**.

- **Carrousel principal** affiche ou masque le grand carrousel. Sur un téléphone ou une tablette, les deux lignes en dessous en retirent certaines rangées, ou bien les films ou les séries.
- **Fusionner « Continuer à regarder » et « À suivre »** réunit les deux rangées en une seule.
- **Épisodes à venir sur l'accueil** ajoute une rangée avec les épisodes sur le point d'être diffusés. Elle est désactivée au départ.

Pour retirer une bibliothèque de l'accueil et de l'onglet **Bibliothèque**, ouvrez **Réglages**, puis **Interface**, puis **Masquer les bibliothèques**. Cela ne change que cet appareil.

## Bibliothèques {#libraries}

**Bibliothèque** liste les bibliothèques que votre compte peut ouvrir. Le bouton en haut de la liste change leur aspect : **Rangée** ou **Liste**, **Affiche** ou **Couverture**, avec ou sans les titres et les nombres d'éléments.

S'il manque une bibliothèque, regardez d'abord dans **Masquer les bibliothèques**. Si elle n'y est pas masquée, votre compte n'y a pas accès : demandez à la personne qui gère le serveur.

### Trier et filtrer {#sort-and-filter}

Les boutons au-dessus des affiches trient et filtrent la bibliothèque :

- Le premier indique l'ordre de la liste. Appuyez dessus pour en choisir un autre. Appuyez encore sur le même ordre pour l'inverser.
- **Genres**, **Années**, **Étiquettes** et **Classifications parentales** acceptent plusieurs choix à la fois.
- **Langues audio** et **Langues des sous-titres** n'apparaissent qu'avec Jellyfin 12 ou plus récent.
- **Filtrer par** garde par exemple ce que vous n'avez pas vu, ou vos favoris.

La croix qui apparaît à côté retire les filtres.

Quand la liste est triée par nom, les lettres à droite mènent à un endroit de l'alphabet. Elles n'apparaissent pas si votre serveur est en Jellyfin 10.11.0, 10.11.1 ou 10.11.2.

### Lire toute une bibliothèque {#play-a-whole-library}

Dans une bibliothèque de films ou de vidéos, les deux boutons en haut lisent tout, dans l'ordre ou au hasard. Ils tiennent compte des filtres choisis.

Dans une bibliothèque de séries, **À venir** liste les épisodes sur le point d'être diffusés.

### Collections et playlists {#collections-and-playlists}

Avec Jellyfin 12 ou plus récent, une bibliothèque qui a des collections ou des playlists les montre dans des onglets au-dessus des affiches.

### Un onglet pour une bibliothèque {#a-tab-for-one-library}

Dans l'onglet **Bibliothèque**, appuyez longuement sur une bibliothèque, puis sur **Show in tab bar** (ce texte n'est pas encore traduit). Elle a alors son propre onglet, à côté de **Bibliothèque**. Une seule bibliothèque peut en avoir un : en choisir une autre la remplace. Pour le retirer, appuyez de nouveau longuement sur la bibliothèque.

Le même choix se trouve dans **Réglages**, puis **Interface**, sous **Library in the tab bar**. Les applications pour TV ne l'ont pas.

## Recherche {#search}

Saisissez quelques lettres : les résultats arrivent pendant la saisie, groupés par films, séries, épisodes, collections, acteurs, studios, artistes, albums, chansons et playlists. Le bouton au-dessus trie les résultats.

Si votre serveur est relié à [Seerr](./seerr.md), deux boutons permettent de choisir où chercher : **Bibliothèque** pour ce qui est sur le serveur, **Découvrir** pour ce que vous pouvez demander.

## Favoris {#favorites}

Appuyez sur le cœur, sur la page d'un film, d'une série ou d'un épisode, pour l'ajouter aux **Favoris**, dans l'onglet **Plus**. Sur une TV, **Favoris** est un onglet en haut de l'écran.

Les favoris sont liés à votre compte Jellyfin : vous les retrouvez sur vos autres appareils.

## Ce que contient l'onglet Plus {#more-tabs}

- **Favoris**.
- **Listes de suivi**, qui a besoin de [Streamystats](./integrations.md), un service à part qu'installe la personne qui gère le serveur. La ligne apparaît une fois son adresse réglée dans l'application, sauf si **Masquer l'onglet des listes de suivi** est activé dans **Réglages**, puis **Interface**. Sur une TV, c'est un onglet en haut de l'écran.
- **Liens personnalisés** : les liens que le serveur ajoute au menu de la page web de Jellyfin. Ils apparaissent si vous activez **Afficher les liens personnalisés** dans **Réglages**, puis **Interface**. Les applications pour TV ne les ont pas.
- **Appareils actifs** : qui regarde quelque chose sur le serveur. Seuls les administrateurs le voient.
- **Réglages**.
