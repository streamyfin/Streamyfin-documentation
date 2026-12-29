---
title: Le lecteur vidéo
description: Les boutons et les gestes du lecteur sur téléphone et tablette, la qualité, la vitesse, les chapitres et les informations techniques.
---

Cette page parle des téléphones et des tablettes. Les applications pour TV ont leur propre lecteur, fait pour une télécommande.

## Deux jeux de commandes {#two-sets-of-controls}

L'application a deux lecteurs. Ils lisent les mêmes fichiers avec le même moteur, MPV, et diffèrent surtout par leurs commandes :

- **Natif (recommandé)** est le lecteur par défaut sur iPhone et iPad.
- **Classique** est le lecteur par défaut sur Android.

Pour changer, ouvrez **Paramètres**, puis **Lecteur vidéo**, et choisissez sur la ligne **Lecteur vidéo**. Si la lecture se passe mal, essayer l'autre est un bon premier geste.

**Classique** a ses trois points en haut à gauche :

![Le lecteur Classique, avec un seul menu en haut à gauche](/img/shots/app/player-1.webp)

**Natif** a une rangée de boutons en haut à droite :

![Le lecteur Natif, avec ses boutons en haut à droite](/img/shots/app/player-2.webp)

Images tirées de [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, sous licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Les boutons

Appuyez sur la vidéo pour afficher les commandes, et encore une fois pour les masquer. Au milieu : lecture ou pause, et saut en arrière ou en avant. En bas : la barre de progression, que vous pouvez faire glisser.

Autour, les deux lecteurs ont un bouton pour l'image dans l'image et un pour remplir l'écran. Quand vous regardez une série, ils ont aussi la liste des épisodes, l'épisode précédent et le suivant.

Les autres choix sont dans des menus :

- Dans **Classique**, un seul bouton à trois points les réunit : **Qualité**, **Sous-titres**, **Échelle des sous-titres**, **Synchro des sous-titres**, **Audio** et **Vitesse**.
- Dans **Natif**, la vitesse, l'audio et les sous-titres ont chacun leur bouton, et le bouton à trois points contient le reste. Quand vous tenez le téléphone debout, il y a moins de place : **Zoom plein écran** passe dans le menu à trois points, et **Vitesse** aussi sur un iPhone. Sur Android, tournez le téléphone pour retrouver le bouton de vitesse.

**Natif** a aussi quelques options que **Classique** n'a pas :

- Le bouton Cast envoie la vidéo sur [une Chromecast](./chromecast.md).
- **Minuteur d'arrêt** ferme le lecteur après la durée choisie.
- **Verrouiller les contrôles** ignore les appuis jusqu'au déverrouillage.
- **Amplification du volume**, **Amplification des dialogues** et **Audio mono**, dans le menu audio.
- **Synchro audio**, dans le même menu, pour [un son qui arrive trop tôt ou trop tard](./subtitles-and-audio.md).
- Sur un iPhone ou un iPad relié à un écran en USB-C, la vidéo s'affiche seule sur cet écran, et les commandes restent sur votre appareil.

## Les gestes

| Geste | Dans **Classique** | Dans **Natif** |
| --- | --- | --- |
| Balayer vers la gauche ou la droite | Saut en arrière ou en avant, commandes masquées | Se déplacer dans la vidéo |
| Glisser vers le haut ou le bas, côté gauche | Changer la luminosité | Changer la luminosité |
| Glisser vers le haut ou le bas, côté droit | Changer le volume | Changer le volume |
| Appui long | Lire plus vite jusqu'au relâchement | Lire plus vite jusqu'au relâchement |
| Pincer | | Remplir l'écran, ou voir toute l'image |
| Double appui sur un côté | | Saut en arrière ou en avant, une fois activé |

Chaque geste a son interrupteur dans **Paramètres**, puis **Gestes et commandes**. **Player gestures**, en haut et pas encore traduit, les désactive tous d'un coup : un appui affiche toujours les commandes. **Vitesse de l'appui long** règle la vitesse de l'appui long, le double de la normale au départ. **Pincer pour zoomer** et **Double appui pour naviguer** n'apparaissent que si **Natif** est votre lecteur, et le double appui est désactivé au départ.

Un saut avance de 30 secondes ou recule de 10 secondes. Pour changer ces durées, utilisez **Durée de saut en avant** et **Durée de retour en arrière** dans **Paramètres**, puis **Lecture**.

## Qualité {#quality}

**Qualité** limite la quantité de données que la vidéo utilise :

- **Auto**, le choix de départ, mesure votre connexion au serveur avant le début de la vidéo et demande une qualité qui y tient. Dans **Natif**, elle baisse aussi quand la vidéo s'arrête pour charger, puis remonte dès que la connexion le permet.
- **Max** ne met pas de limite : vous recevez le fichier tel quel, sauf si votre appareil ne peut pas le lire.
- Avec les autres, de 8 Mb/s à 250 Kb/s, le serveur convertit pendant la lecture les vidéos qui dépassent la limite : moins de données, mais plus de travail pour le serveur.

Vous pouvez choisir avant la lecture, sur la page du film ou de l'épisode, ou pendant la lecture. **Qualité par défaut**, dans **Paramètres**, puis **Qualité**, fixe le point de départ de toutes les vidéos, et les lignes en dessous [changent la façon de faire d'**Auto**](./settings.md#defaultBitrate). Une vidéo téléchargée n'a pas de menu de qualité.

Avant la version 0.56.0, le choix de départ était **Max**. La mise à jour l'a remplacé une fois par **Auto**. Si vous préférez **Max**, choisissez-la de nouveau et elle reste.

Si une vidéo s'arrête encore souvent pour charger, essayez une qualité plus basse.

## Vitesse

**Vitesse** va de 0.25x à 3x dans **Classique** et jusqu'à 2x dans **Natif**. La vitesse choisie reste pour les vidéos suivantes. C'est le même réglage que **Vitesse de lecture par défaut** dans **Paramètres**, puis **Lecture**.

## Chapitres

Quand le fichier a des chapitres, de petites marques les montrent sur la barre de progression. Dans **Classique**, le bouton au-dessus de la barre ouvre la liste. Dans **Natif**, ouvrez le bouton à trois points, puis **Chapitres**.

## L'épisode suivant

Vers la fin d'un épisode, le lecteur annonce le suivant, qui démarre tout seul après dix secondes. Si votre serveur a marqué le générique et que rien ne le suit, **Natif** le fait dès le début du générique. **Classique** affiche alors **Épisode suivant**, sur lequel vous pouvez appuyer, mais attend les dix dernières secondes pour continuer tout seul.

Après une heure et demie et trois épisodes démarrés tout seuls, l'application demande **Êtes-vous toujours là ?** à la place.

Les deux se règlent dans **Paramètres**, puis **Lecture** : [**Lecture automatique de l'épisode suivant**](./settings.md#autoPlayNextEpisode), et la ligne en dessous, [qui fixe quand l'application pose la question](./settings.md#stillWatchingPreset).

## Quand vous quittez l'application

Si vous passez à une autre application pendant une vidéo, elle continue dans une petite fenêtre, en image dans l'image. Sur Android, le son continue aussi quand vous verrouillez le téléphone.

## Informations techniques {#technical-details}

**Afficher les infos techniques**, à la fin du menu à trois points, montre ce qui est lu : les formats vidéo et audio, le débit, la mémoire tampon et les images perdues. Avec **Auto**, elles montrent aussi la limite que l'application a demandée. Joignez-les quand vous signalez un problème de lecture.

Dans **Classique**, la première ligne dit si le serveur envoie le fichier tel quel (« Direct Play » ou « Direct Stream ») ou le convertit (« Transcoding »), avec la raison. **Natif** le dit sur iPhone et iPad, mais pas sur Android : passez à **Classique** pour le savoir.
