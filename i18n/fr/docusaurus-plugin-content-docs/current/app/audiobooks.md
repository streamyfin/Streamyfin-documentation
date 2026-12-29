---
title: Livres audio
description: Écouter les livres audio de votre serveur Jellyfin sur votre téléphone ou votre tablette, avec chapitres, marque-pages, vitesse et minuteur, en ligne ou hors ligne.
---

Si votre serveur a une bibliothèque de livres, ouvrez-la depuis **Bibliothèque**, ou [donnez-lui son propre onglet](./home-and-libraries.md#a-tab-for-one-library). Streamyfin lit les livres audio qu'elle contient. Il ne montre pas les livres à lire. Les livres audio sont dans les applications pour téléphones et tablettes, pas dans celles pour TV.

La bibliothèque a trois onglets :

- **Écouter** contient les livres commencés, les derniers ajoutés, et ceux qui sont sur votre téléphone.
- **Livres** montre tout. Cherchez un titre, un auteur ou un narrateur en haut. Le bouton à côté change l'ordre, ou ne montre que les livres **Non commencés**, **En cours** ou **Terminés**.
- **Auteurs** contient les livres de chaque auteur.

L'onglet **Recherche** de l'application ne cherche pas dans les livres audio.

## Écouter

Ouvrez un livre et appuyez sur **Lecture**, ou sur un de ses **Chapitres** pour commencer à cet endroit. Le livre continue quand vous quittez l'application, et vous pouvez le commander depuis l'écran de verrouillage. Dans l'application, appuyez sur la petite barre en bas de l'écran pour ouvrir le lecteur.

![La page d'un livre, avec Lecture, la flèche qui le télécharge et ses chapitres](/img/shots/app/audiobooks-1.webp)

Dans le lecteur :

- La ligne montre le chapitre en cours. Deux boutons passent au précédent ou au suivant.
- Deux autres reculent de 15 secondes ou avancent de 30. Vous pouvez choisir [d'autres valeurs](./settings.md#audiobookSkipBackSeconds).
- La vitesse va de 0.5x à 3x, et reste la même pour vos prochains livres.
- La lune arrête le livre après un temps, de 5 à 90 minutes, ou à la **Fin du chapitre**. Le son baisse pendant les dernières secondes.

![Le lecteur de livres audio, avec le chapitre, la vitesse, la lune et le bouton du panneau](/img/shots/app/audiobooks-2.webp)

Après une pause d'une minute ou plus, le livre reprend quelques secondes plus tôt, pour que vous retrouviez le fil. Pour arrêter cela, désactivez [**Reculer à la reprise**](./settings.md#audiobookAutoRewind).

### Marquer un moment

Appuyez sur le marque-page dans le lecteur. Vos marque-pages sont sur la page du livre, et dans le panneau du lecteur avec les chapitres. Appuyez sur l'un d'eux pour écouter à partir de là.

Les marque-pages restent sur votre téléphone. Ils ne sont pas sur vos autres appareils, et vous les perdez si vous supprimez l'application.

### Choisir le livre suivant

Gardez le doigt appuyé sur un livre, ou touchez les trois points sur sa page, puis choisissez **Lire ensuite** ou **Ajouter à la file d'attente**. Le panneau du lecteur montre les livres qui suivent.

## Reprendre sur un autre appareil

L'application dit à votre serveur où vous vous êtes arrêté, donc vous pouvez reprendre sur un autre appareil. Si vous avez écouté sans connexion, elle le fait dès qu'elle peut de nouveau joindre le serveur.

Un livre écouté jusqu'au bout est **Terminé**. Vous pouvez changer cela dans le menu du livre, avec **Marquer comme terminé** ou **Marquer comme non terminé**.

## Écouter hors ligne {#listen-offline}

Sur la page d'un livre, appuyez sur la flèche à côté de **Lecture**. Une coche verte montre que le livre est sur votre téléphone. Vous le retrouvez dans **Écouter**, et dans [**Téléchargements**](./downloads.md#watch-offline).

Pour le supprimer, appuyez sur la coche. Pour les supprimer tous, ouvrez **Réglages**, puis **Livres audio**, et appuyez sur **Supprimer les livres audio téléchargés**.

S'il n'y a pas de flèche, votre compte n'a pas le droit de télécharger depuis ce serveur.

## Sur une Chromecast

Vous pouvez envoyer un livre vers [une Chromecast](./chromecast.md), sauf un M4B : celui-là se lit sur votre téléphone.

## Si vous gérez le serveur

Dans Jellyfin, les livres audio vont dans une bibliothèque du type Livres. Quand un livre est en plusieurs fichiers, l'application les rassemble :

- Mettez chaque livre dans son propre dossier. Les fichiers d'un dossier qui ont le même album dans leurs balises forment un livre. Les dossiers nommés CD 1 ou Disc 2 à l'intérieur font partie du même livre.
- L'auteur vient de la balise de l'artiste de l'album, et le narrateur de celle du compositeur, sauf si Jellyfin les connaît déjà.

Si un livre apparaît plusieurs fois, ses fichiers ont des albums différents, ou ils sont à la racine de la bibliothèque sans album.
