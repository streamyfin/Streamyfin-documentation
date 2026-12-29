---
title: Télécharger et regarder hors ligne
description: Télécharger des films et des épisodes sur votre téléphone ou votre tablette, choisir leur qualité, les regarder sans connexion et libérer de la place.
---

Vous pouvez garder des films et des épisodes sur votre téléphone ou votre tablette et les regarder sans connexion. Les applications pour TV n'ont pas de téléchargements.

## Télécharger une vidéo

1. Ouvrez la page du film ou de l'épisode et appuyez sur la flèche en haut.
2. Choisissez la **Qualité**. Vous pouvez aussi choisir l'audio et les sous-titres.
3. Appuyez sur **Télécharger**.

Pour une série entière, utilisez la flèche en haut de sa page. Pour une saison, utilisez la flèche à côté du nom de la saison. Activez **Non visionné uniquement** pour laisser de côté les épisodes déjà vus. L'audio et les sous-titres suivent alors vos réglages.

![La feuille qui télécharge une saison, avec sa qualité et l'interrupteur Unwatched only](/img/shots/app/downloads-1.webp)

Les vidéos se téléchargent une par une, et les autres attendent leur tour. La flèche en haut de **Accueil** ouvre **Téléchargements**, où vous voyez la vitesse et le temps restant. Appuyez sur la croix pour annuler un téléchargement. **En attente de données** veut dire que rien n'est arrivé du serveur depuis 15 secondes.

Une notification vous dit quand un téléchargement est terminé ou a échoué. Un iPhone affiche aussi la progression sur son écran de verrouillage : **Activité en direct**, dans **Réglages**, puis **Téléchargements**, règle cela.

L'application n'attend pas le Wi-Fi. En données mobiles, un téléchargement compte dans votre forfait.

## Si vous quittez l'application {#if-you-leave-the-app}

Vous pouvez utiliser d'autres applications ou verrouiller l'écran : les téléchargements continuent. Si vous fermez l'application :

- Sur Android, ils continuent. À partir d'Android 14, ils repartent aussi tout seuls après un redémarrage du téléphone.
- Sur iPhone et iPad, ils s'arrêtent. Rouvrez l'application et ils repartent, la vidéo en cours depuis le début.

## Choisir la qualité

La feuille propose d'abord la qualité de vos réglages, et **Max** si c'est **Auto**.

- **Max** télécharge le fichier tel qu'il est sur le serveur, sauf si votre appareil ne peut pas le lire. Il prend autant de place que l'original.
- Une qualité plus basse donne un fichier plus petit. Le serveur convertit la vidéo pendant que vous la téléchargez, ce qui prend plus de temps. La taille affichée est alors une estimation, et le fichier n'a que la piste audio choisie.

Avant que vous appuyiez sur **Télécharger**, la feuille dit ce que vous aurez. Ces textes ne sont pas encore traduits : **Direct download, original file** pour le fichier d'origine, ou **Will be transcoded** pour une vidéo convertie, avec la raison. Pour plusieurs épisodes, elle compte les deux. Appuyez sur ce compte pour voir lesquels le serveur convertit.

Le fichier d'origine garde tous ses sous-titres. Une vidéo convertie vient avec les sous-titres en texte. Certains sous-titres sont des images, comme sur un Blu-ray : pour les avoir dans une vidéo convertie, choisissez-les avant de télécharger, et le serveur les dessine dans l'image.

## Regarder hors ligne {#watch-offline}

Sans connexion, ou quand votre serveur ne répond pas, **Accueil** affiche un bouton **Accéder aux téléchargements**. Le reste du temps, la flèche en haut de **Accueil** ouvre la même liste. Les [livres audio téléchargés](./audiobooks.md#listen-offline) y sont aussi. Les musiques n'y sont pas : elles restent dans [leur album](./music.md).

Si vous êtes connecté et lancez une vidéo téléchargée depuis **Accueil** ou vos bibliothèques, l'application demande si elle doit lire le fichier téléchargé ou passer par le serveur. Depuis **Téléchargements**, elle lit toujours le fichier.

L'application retient où vous vous êtes arrêté et le dit toute seule au serveur dès qu'elle peut de nouveau le joindre. Si vous avez regardé la même vidéo sur un autre appareil depuis, la position la plus récente l'emporte.

Les boutons qui [passent les intros et les génériques](./skip-segments.md) marchent aussi hors ligne, si le serveur connaissait ces passages au moment du téléchargement.

## Libérer de la place

Dans **Téléchargements** :

- Appuyez longuement sur un film pour le supprimer, ou sur une série pour supprimer tous ses épisodes téléchargés.
- Pour supprimer un seul épisode, ouvrez la série, appuyez longuement sur l'épisode, puis sur **Supprimer le téléchargement**.
- Appuyez sur la taille en haut pour trouver **Supprimer tous les films**, **Supprimer toutes les séries** et **Supprimer tous les médias**.

L'application demande confirmation avant de supprimer un film, une série ou tout le reste.

**Réglages**, puis **Stockage et cache**, montre la place que prend l'application. **Supprimer tous les fichiers téléchargés** s'y trouve aussi.

Les fichiers sont rangés dans l'application, donc la désinstaller les supprime. Sur iPhone et iPad, l'application Fichiers les montre aussi. Sur Android, les autres applications ne les voient pas.

## Quand ça ne marche pas {#when-it-does-not-work}

- « Vous n'êtes pas autorisé à télécharger des fichiers » : votre compte n'a pas ce droit. La personne qui gère le serveur peut vous le donner dans le tableau de bord de Jellyfin.
- « Cet élément ne peut pas être téléchargé » : ce n'est pas une vidéo. Cela arrive avec un dossier ou une photo.
- « Échec du téléchargement » : le message dit pourquoi. L'application supprime le fichier inachevé, donc relancez le téléchargement.
  - La connexion au serveur a été coupée. Rapprochez-vous de votre Wi-Fi, ou réessayez plus tard.
  - Le serveur n'a pas pu convertir la vidéo. Réessayez, ou choisissez **Max**.
  - Il n'y a pas assez d'espace libre sur votre appareil.
  - Le serveur a refusé d'envoyer la vidéo. Le numéro dans le message aide la personne qui le gère.
