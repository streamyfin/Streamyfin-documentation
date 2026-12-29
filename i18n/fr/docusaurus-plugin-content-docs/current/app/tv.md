---
title: Streamyfin sur une TV
description: Utiliser Streamyfin à la télécommande sur Apple TV et Android TV, choisir le lecteur, et régler ce qui n'existe que sur une TV.
---

Les applications pour Apple TV et Android TV ont leurs propres écrans, faits pour une télécommande. Pour commencer, [installez l'application](./install.md), puis [connectez-vous avec votre téléphone](./sign-in-on-tv.md).

## Trouver quoi regarder {#find-something-to-watch}

Les onglets sont en haut de l'écran : **Accueil**, **Recherche**, **Favoris**, **Bibliothèque** et **Réglages**. **Listes de suivi** s'y ajoute si [Streamystats](./integrations.md) est configuré.

**Accueil** commence par un grand carrousel de ce que vous regardez et de ce qui vient ensuite. Sur une affiche, appuyez longuement sur le bouton central pour la marquer comme vue ou non vue.

Dans une bibliothèque, les boutons du haut ouvrent les filtres et l'ordre de tri. **A–Z** mène à une lettre quand la liste est triée par nom. Dans une bibliothèque de films ou de vidéos, **Tout lire** et **Aléatoire** lisent ce qui est listé. Dans une bibliothèque de séries, **À venir** liste les épisodes sur le point d'être diffusés.

La page d'un film ou d'une série joue sa musique de thème, si le serveur l'a.

### Changer ce que vous voyez {#change-what-you-see}

Ouvrez **Réglages**. Dans **Accueil** :

- **Carrousel principal** affiche ou masque le carrousel.
- **Arrière-plan d'accueil dynamique** change le fond selon l'affiche où vous êtes. Il ne se voit que sans le carrousel.
- **Épisodes à venir sur l'accueil** ajoute une rangée avec les épisodes sur le point d'être diffusés.

Dans **Interface** :

- **Taille d'affichage** rend les textes et les affiches plus petits ou plus grands.
- **Musique de thème** active ou coupe la musique.
- **Masquer les bibliothèques** retire une bibliothèque de **Accueil** et de **Bibliothèque**.

## Commander la vidéo {#control-the-video}

| Bouton | Ce qu'il fait |
| --- | --- |
| Gauche ou droite, commandes masquées | Saute en arrière ou en avant |
| Gauche ou droite, commandes affichées | Passe d'un bouton à l'autre. Sur la barre de progression, avance ou recule dans la vidéo |
| Haut ou bas | Affiche les commandes |
| Lecture/pause | Met en pause ou reprend, même quand les commandes sont masquées |
| Retour | Masque les commandes. Quand elles sont masquées, quitte la vidéo |

Pour que l'application demande avant d'arrêter la vidéo, activez **Confirmer avant d'arrêter la lecture** dans **Réglages**, puis **Lecture**.

La qualité, l'audio et les sous-titres sont dans les commandes. Vous pouvez aussi les choisir avant la lecture, sur la page du film ou de l'épisode.

## Choisir le lecteur {#choose-the-player}

Dans **Réglages**, puis **Lecteur vidéo** :

- Sur Android TV, **Moteur de lecture** donne deux choix. **MPV** est celui de départ et affiche tous les styles de sous-titres, mais il convertit le HDR en SDR. **ExoPlayer** lit le HDR, mais ignore les styles avancés des sous-titres ASS.
- Sur Android TV, **Lecteur natif (expérimental)** donne d'autres commandes au lecteur. Il est désactivé au départ. Une fois activé, **Adapter la fréquence de l'écran** règle la TV sur une fréquence qui convient à la vidéo.
- Sur Apple TV, **Native player** (ce texte n'est pas encore traduit) est activé au départ. Il demande tvOS 26 : avant cette version, l'application garde le lecteur précédent.

Si la lecture se passe mal, changer l'un de ces choix est un bon premier geste.

## Reprendre depuis l'écran d'accueil de la TV {#resume-from-the-home-screen-of-the-tv}

Ce que vous regardez et vos prochains épisodes s'affichent aussi en dehors de l'application :

- Sur Apple TV, au-dessus des applications, quand Streamyfin est dans la rangée du haut et sélectionné.
- Sur Android TV, dans une rangée de l'écran d'accueil. Si vous ne la voyez pas, activez la chaîne Streamyfin dans les réglages de cet écran. Certains appareils n'affichent pas ces rangées.

La liste se met à jour quand vous ouvrez **Accueil** dans Streamyfin.

## Partager la TV {#share-the-tv}

Ouvrez **Réglages**, puis **Compte**, la première ligne :

- **Changer d'utilisateur** change de compte sans se reconnecter. Il marche dès qu'[un autre compte est enregistré](./sign-in-on-tv.md#use-several-accounts-on-the-tv) sur la TV. Si ce compte est protégé, l'application demande son code PIN ou son mot de passe.
- **Délai d'inactivité** vous déconnecte quand personne n'a touché à la télécommande pendant la durée choisie. Il est désactivé au départ. Une vidéo en cours ne compte pas, une vidéo en pause compte.

## Ce que les applications pour TV n'ont pas {#what-the-tv-apps-do-not-have}

[Les téléchargements](./downloads.md), [le cast](./chromecast.md), la musique et les livres audio n'existent que dans les applications pour téléphones et tablettes.
