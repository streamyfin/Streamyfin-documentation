---
title: Le lecteur vidéo
description: Les boutons et les gestes du lecteur sur téléphone et tablette, la qualité, la vitesse, les chapitres et les informations techniques.
---

Cette page parle des téléphones et des tablettes. Les applications pour TV ont leur propre lecteur, fait pour une télécommande.

## Deux jeux de commandes {#two-sets-of-controls}

L'application a deux lecteurs. Ils lisent les mêmes fichiers avec le même moteur, MPV, et seules leurs commandes changent :

- **Natif (recommandé)** est le lecteur par défaut sur iPhone et iPad.
- **Classique** est le lecteur par défaut sur Android.

Pour changer, ouvrez **Paramètres**, puis **Lecture et commandes**, et choisissez sous **Lecteur vidéo**. Si la lecture se passe mal, essayer l'autre est un bon premier geste.

**Classique** a ses trois points en haut à gauche :

![Le lecteur Classique, avec un seul menu en haut à gauche](/img/shots/app/player-1.webp)

**Natif** a une rangée de boutons en haut à droite :

![Le lecteur Natif, avec ses boutons en haut à droite](/img/shots/app/player-2.webp)

Images tirées de [Tears of Steel](https://mango.blender.org/), (CC) Blender Foundation, sous licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Les boutons

Appuyez sur la vidéo pour afficher les commandes, et encore une fois pour les masquer. Au milieu : lecture ou pause, et saut en arrière ou en avant. En bas : la barre de progression, que vous pouvez faire glisser.

Autour, les deux lecteurs ont un bouton pour l'image dans l'image, un pour remplir l'écran, et un pour la liste des épisodes quand vous regardez une série.

Les autres choix sont dans des menus :

- Dans **Classique**, un seul bouton à trois points les réunit : **Qualité**, **Sous-titres**, **Échelle des sous-titres**, **Audio** et **Vitesse**.
- Dans **Natif**, la vitesse, l'audio et les sous-titres ont chacun leur bouton, et le bouton à trois points contient le reste. Quand vous tenez le téléphone debout, le bouton de vitesse disparaît. Sur iPhone, **Vitesse** est alors dans le menu à trois points. Sur Android, tournez le téléphone pour le retrouver.

**Natif** a aussi quelques options que **Classique** n'a pas :

- **Minuteur d'arrêt** ferme le lecteur après la durée choisie.
- **Verrouiller les contrôles** ignore les appuis jusqu'au déverrouillage.
- **Amplification du volume**, **Amplification des dialogues** et **Audio mono**, dans le menu audio.
- **Synchro des sous-titres** et **Synchro audio**, pour [des sous-titres ou un son qui arrivent trop tôt ou trop tard](./subtitles-and-audio.md).

## Les gestes

| Geste | Dans **Classique** | Dans **Natif** |
| --- | --- | --- |
| Balayer vers la gauche ou la droite | Saut en arrière ou en avant, commandes masquées | Se déplacer dans la vidéo |
| Glisser vers le haut ou le bas, côté gauche | Changer la luminosité | Changer la luminosité |
| Glisser vers le haut ou le bas, côté droit | Changer le volume | Changer le volume |
| Appui long | Lire plus vite jusqu'au relâchement | Lire plus vite jusqu'au relâchement |
| Pincer | | Remplir l'écran, ou voir toute l'image |
| Double appui sur un côté | | Saut en arrière ou en avant, une fois activé |

Les choix sont dans **Paramètres**, puis **Lecture et commandes**, sous **Commandes gestuelles**. **Vitesse de l'appui long** règle la vitesse de l'appui long, le double de la normale au départ. **Pincer pour zoomer** et **Double appui pour naviguer** n'apparaissent que si **Natif** est votre lecteur, et le double appui est désactivé au départ. Désactiver le geste de balayage, de luminosité ou de volume n'a d'effet que dans **Classique**.

Un saut avance de 30 secondes ou recule de 10 secondes. Pour changer ces durées, utilisez **Durée de saut en avant** et **Durée de retour en arrière** sur la même page. Sur Android, les boutons de **Natif** affichent toujours 10, mais ils suivent votre choix.

## Qualité {#quality}

**Qualité** limite la quantité de données que la vidéo utilise. Avec **Max**, il n'y a pas de limite : vous recevez le fichier tel quel, sauf si votre appareil ne peut pas le lire. Avec une valeur plus basse, le serveur convertit pendant la lecture les vidéos qui la dépassent : moins de données, mais plus de travail pour le serveur.

Vous pouvez choisir avant la lecture, sur la page du film ou de l'épisode, ou pendant la lecture. **Qualité par défaut**, dans **Paramètres**, puis **Lecture et commandes**, fixe le point de départ de toutes les vidéos. Une vidéo téléchargée n'a pas de menu de qualité.

Si une vidéo s'arrête souvent pour charger, essayez une qualité plus basse.

## Vitesse

**Vitesse** va de 0.25x à 3x dans **Classique** et jusqu'à 2x dans **Natif**. La vitesse choisie reste pour les vidéos suivantes. C'est le même réglage que **Vitesse de lecture par défaut** dans **Paramètres**, puis **Lecture et commandes**.

## Chapitres

Quand le fichier a des chapitres, de petites marques les montrent sur la barre de progression. Dans **Classique**, le bouton au-dessus de la barre ouvre la liste. Dans **Natif**, ouvrez le bouton à trois points, puis **Chapitres**.

## L'épisode suivant

Vers la fin d'un épisode, **Épisode suivant** apparaît et le suivant démarre tout seul. Après trois épisodes démarrés tout seuls, l'application s'arrête à la fin du suivant et demande si vous êtes toujours là.

Les deux se règlent dans **Paramètres**, puis **Lecture et commandes** : **Lecture automatique de l'épisode suivant** et **Nombre max d'épisodes en lecture automatique**.

## Informations techniques {#technical-details}

**Afficher les infos techniques**, à la fin du menu, montre ce qui est lu : les formats vidéo et audio, le débit, la mémoire tampon et les images perdues. Joignez-les quand vous signalez un problème de lecture.

Dans **Classique**, la première ligne dit si le serveur envoie le fichier tel quel (« Direct Play » ou « Direct Stream ») ou le convertit (« Transcoding »), avec la raison. **Natif** le dit sur iPhone et iPad, mais pas sur Android : passez à **Classique** pour le savoir.
