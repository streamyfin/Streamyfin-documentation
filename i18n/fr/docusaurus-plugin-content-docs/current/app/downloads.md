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

Les vidéos se téléchargent une par une, et les autres attendent leur tour. Vous pouvez utiliser d'autres applications pendant ce temps. Une notification vous dit quand un téléchargement est terminé ou a échoué. Un iPhone affiche aussi la progression sur son écran de verrouillage : **Activité en direct**, dans **Paramètres**, puis **Apparence**, règle cela.

L'application n'attend pas le Wi-Fi. En données mobiles, un téléchargement compte dans votre forfait.

## Choisir la qualité

- **Max** télécharge le fichier tel qu'il est sur le serveur, sauf si votre appareil ne peut pas le lire. Il prend autant de place que l'original.
- Une qualité plus basse donne un fichier plus petit. Le serveur convertit la vidéo pendant que vous la téléchargez, ce qui prend plus de temps. La taille affichée est alors une estimation, et le fichier n'a que la piste audio choisie.

Les sous-titres en texte viennent avec la vidéo. Certains sous-titres sont des images, comme sur un Blu-ray. Choisissez-les avant de télécharger, et le serveur les dessine dans la vidéo.

## Regarder hors ligne

Sans connexion, **Accueil** affiche un bouton **Accédez aux téléchargements**. Le reste du temps, la flèche en haut de **Accueil** ouvre la même liste.

Si vous êtes connecté et lancez une vidéo téléchargée depuis **Accueil** ou vos bibliothèques, l'application demande si elle doit lire le fichier téléchargé ou passer par le serveur. Depuis **Téléchargements**, elle lit toujours le fichier.

L'application retient où vous vous êtes arrêté et le dit au serveur une fois la connexion revenue. Si vous avez regardé la même vidéo sur un autre appareil depuis, la position la plus récente l'emporte.

Les boutons qui [passent les intros et les génériques](./skip-segments.md) marchent aussi hors ligne, si le serveur connaissait ces passages au moment du téléchargement.

## Libérer de la place

Dans **Téléchargements** :

- Appuyez longuement sur un film pour le supprimer, ou sur une série pour supprimer tous ses épisodes téléchargés.
- Pour supprimer un seul épisode, ouvrez la série, appuyez longuement sur l'épisode, puis sur **Supprimer le téléchargement**.
- Appuyez sur la taille en haut pour trouver **Supprimer tous les films**, **Supprimer toutes les séries** et **Supprimer tous les médias**.

Le bas de **Paramètres** montre la place que prend l'application.

Les fichiers sont rangés dans l'application, donc la désinstaller les supprime. Sur iPhone et iPad, l'application Fichiers les montre aussi. Sur Android, les autres applications ne les voient pas.

## Quand ça ne marche pas {#when-it-does-not-work}

- « Vous n'êtes pas autorisé à télécharger des fichiers » : votre compte n'a pas ce droit. La personne qui gère le serveur peut vous le donner dans le tableau de bord de Jellyfin.
- « Cet élément ne peut pas être téléchargé » : ce n'est pas une vidéo. Cela arrive avec un dossier, une photo ou un livre.
- « Échec du téléchargement » : la connexion a été perdue, votre appareil est plein, ou le serveur s'est arrêté. L'application supprime le fichier inachevé, donc relancez le téléchargement.
- Un téléchargement a disparu de la liste : l'application a été fermée avant la fin. Relancez-le.
