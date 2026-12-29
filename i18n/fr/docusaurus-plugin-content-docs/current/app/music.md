---
title: Musique
description: Écouter la musique de votre serveur Jellyfin sur votre téléphone ou votre tablette, gérer la file d'attente et garder des morceaux pour les moments sans connexion.
---

Si votre serveur a une bibliothèque de musique, ouvrez-la depuis **Bibliothèque**. La musique est dans les applications pour téléphone et tablette, pas dans celles pour TV.

La bibliothèque a quatre onglets : **Suggestions**, **Albums**, **Artistes** et **Playlists**. Pour trouver un morceau, un album ou un artiste par son nom, utilisez **Recherche**. Un morceau trouvé là ouvre son album.

## Écouter

Appuyez sur un morceau pour le lancer, ou utilisez **Lecture** et **Aléatoire** sur la page d'un album ou d'une playlist. La page d'un artiste a **Jouer les pistes les plus populaires**.

La musique continue quand vous quittez l'application, et vous pouvez la commander depuis l'écran de verrouillage. Dans l'application, une petite barre reste en bas de l'écran :

- Appuyez dessus pour ouvrir le lecteur.
- Faites-la glisser vers le bas pour arrêter la musique.

Le lecteur a la lecture aléatoire, la répétition et le volume. Le cœur ajoute le morceau à vos favoris. Vous pouvez aussi envoyer la musique vers [un Chromecast](./chromecast.md#cast-music), ou vers une enceinte AirPlay depuis un iPhone ou un iPad.

L'application n'affiche pas les paroles.

## Changer la suite

Dans le lecteur, ouvrez la file d'attente à côté de **Lecture en cours** :

- Appuyez sur un morceau pour y passer.
- Appuyez longuement sur un morceau, puis faites-le glisser pour le déplacer.
- Appuyez sur la croix pour le retirer.

Pour ajouter un morceau, appuyez longuement dessus dans **Suggestions**, un album, une playlist ou la page d'un artiste, ou touchez ses trois points. **Lire ensuite** le place juste après le morceau en cours, **Ajouter à la file d'attente** le place à la fin.

L'application retient la file d'attente quand vous la fermez.

## Faire une playlist

Appuyez sur le plus en haut de **Playlists**. Pour ajouter un morceau, ouvrez ses trois points et appuyez sur **Ajouter à la playlist**. Les playlists sont enregistrées sur votre serveur, donc vos autres applications Jellyfin les ont aussi.

## Garder des morceaux sur votre téléphone

- Pour un morceau, ouvrez ses trois points et appuyez sur **Télécharger**.
- Pour un album ou une playlist, appuyez sur la flèche à côté de **Aléatoire**.

Une coche verte montre les morceaux téléchargés. Ils restent dans leur album et n'apparaissent pas dans **Téléchargements**, qui est fait pour [les vidéos](./downloads.md). Pour en supprimer un, ouvrez ses trois points et appuyez sur **Supprimer un téléchargement**.

Sans connexion, seuls les morceaux présents sur votre téléphone peuvent être lus.

## Réglages

Dans **Paramètres**, puis **Musique** :

- **Préférer les musiques téléchargées** lit la copie de votre téléphone plutôt que celle du serveur.
- **Activer la mise en cache anticipée** charge les morceaux suivants à l'avance, pour qu'une courte perte de connexion n'arrête pas la musique. Vous choisissez combien de morceaux, et la place qu'ils peuvent prendre. Les plus anciens sont supprimés en premier.
- **Vider le cache de la musique** supprime les morceaux chargés à l'avance. **Supprimer toutes les musiques téléchargées** supprime ceux que vous avez choisi de garder.
