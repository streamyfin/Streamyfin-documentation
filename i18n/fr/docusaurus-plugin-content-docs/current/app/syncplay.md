---
title: Regarder ensemble
description: Regarder la même vidéo au même moment sur plusieurs appareils avec SyncPlay. Créer ou rejoindre un groupe, partager une file d'attente, partir et revenir.
---

Avec SyncPlay, plusieurs personnes regardent la même vidéo au même moment, chacune sur son appareil. Quand quelqu'un met en pause ou avance, cela se fait pour tout le monde.

SyncPlay est une fonction de Jellyfin. Les autres peuvent utiliser Streamyfin sur un téléphone, une tablette ou une TV, ou Jellyfin dans un navigateur.

## Ce qu'il vous faut

- Tout le monde utilise le même serveur Jellyfin.
- Votre compte a le droit d'utiliser SyncPlay. La personne qui gère le serveur en décide, pour chaque compte, dans le tableau de bord de Jellyfin. Certains comptes peuvent seulement rejoindre les groupes des autres.
- Une Apple TV a besoin de tvOS 26 ou plus récent. Avec une version plus ancienne, l'application ne montre pas SyncPlay.

## Créer un groupe

Sur un téléphone ou une tablette, le bouton **SyncPlay** montre deux personnes. Il est en haut de l'**Accueil**, et en haut de la page d'un film, d'un épisode ou d'une série.

1. Ouvrez la page de ce que vous voulez regarder, et appuyez sur le bouton.
2. Appuyez sur **Nouveau groupe**. La vidéo va dans la file d'attente du groupe, ou tous les épisodes si vous êtes sur la page d'une série. Rien ne se lance encore.
3. Quand tout le monde est là, appuyez sur **Lire pour tout le monde**.

![La fenêtre d'un groupe, avec Lire pour tout le monde et la file d'attente partagée](/img/shots/app/syncplay-1.webp)

Affiche tirée de [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, sous licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

Sur une TV, le même bouton est à côté des boutons de lecture, sur la page d'un film ou d'un épisode.

## Rejoindre un groupe

Ouvrez SyncPlay. **Groupes sur ce serveur** montre chaque groupe avec les personnes qui y sont. Choisissez **Rejoindre**, ou le nom du groupe sur une TV. Si le groupe regarde déjà quelque chose, la vidéo s'ouvre au même moment que chez les autres.

## Pendant la lecture

- Dans le groupe, tout le monde peut mettre en pause, reprendre, avancer, reculer et changer de vidéo. L'effet est le même pour tous.
- Dans un groupe, **Lecture** sur n'importe quelle vidéo la lance pour tout le monde. Si la vidéo n'est pas dans la file d'attente, elle remplace la file.
- La vitesse reste normale.
- Quand un appareil n'est pas prêt, les autres attendent. Si le vôtre est lent, activez **Ne pas attendre cet appareil** : le groupe démarre et reprend alors sans lui. Cela dure jusqu'à ce que vous quittiez le groupe. Pour l'avoir à chaque fois, activez-le [dans les réglages](./settings.md#syncPlayIgnoreWait).

## Partager une file d'attente

Sur un téléphone ou une tablette, une fois dans un groupe, la page d'un film ou d'un épisode a un bouton avec une liste et un signe plus. Les saisons l'ont aussi. Appuyez dessus, puis choisissez **Lire ensuite** ou **Ajouter à la file d'attente**.

Pour voir la **File d'attente partagée**, ouvrez de nouveau SyncPlay. Faites glisser une vidéo pour la déplacer, appuyez dessus pour la lire, ou sur sa croix pour la retirer. **Répéter** et **Aléatoire** sont en dessous. Pendant la lecture, un bouton du lecteur ouvre aussi la file. Il montre deux personnes sur un iPhone ou un iPad, et une liste sur Android.

Sur une TV, vous ne pouvez pas ajouter à la file d'attente : **Lecture** la remplace. La file est dans le lecteur, pas dans la fenêtre de SyncPlay.

## Partir et revenir

- Si vous fermez le lecteur, vous restez dans le groupe, et les autres continuent sans vous. Ouvrez SyncPlay et choisissez **Regarder** pour revenir.
- Si vous passez à une autre application, vous sortez du groupe, sauf si la vidéo continue dans une petite fenêtre. Revenez dans les 30 minutes, et l'application rejoint le groupe toute seule.
- **Quitter le groupe** vous en fait sortir pour de bon.
- **Changer de groupe** vous fait passer dans un des autres.

**Arrêter pour tout le monde** arrête la vidéo pour tout le groupe, mais garde le groupe.

## Ce qu'un groupe ne peut pas lire

Un groupe lit les vidéos du serveur. Il ne peut pas lire des [vidéos téléchargées](./downloads.md), la [TV en direct](./live-tv.md) ou de la [musique](./music.md), et vous ne pouvez pas [caster](./chromecast.md) pendant que vous êtes dans un groupe.

## Quand ça ne marche pas

- « SyncPlay n'est pas disponible pour ce compte » : demandez à la personne qui gère le serveur de l'autoriser.
- Il n'y a pas de **Nouveau groupe** : votre compte peut seulement rejoindre des groupes.
- « Ce compte n'a pas accès à la vidéo choisie par le groupe » : la vidéo est dans une bibliothèque que votre compte ne peut pas ouvrir.
- « Ce groupe n'est plus disponible » : le groupe est terminé. Créez-en un autre.
