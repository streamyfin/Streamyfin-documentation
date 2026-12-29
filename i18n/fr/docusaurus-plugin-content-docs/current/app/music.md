---
title: Musique
description: Écouter la musique de votre serveur Jellyfin sur votre téléphone ou votre tablette, gérer la file d'attente et garder des morceaux pour les moments sans connexion.
---

Si votre serveur a une bibliothèque de musique, ouvrez-la depuis **Bibliothèque**, ou [donnez-lui son propre onglet](./home-and-libraries.md#a-tab-for-one-library). La musique est dans les applications pour téléphone et tablette, pas dans celles pour TV.

La bibliothèque a six onglets :

- **Suggestions** s'ouvre en premier. Il a des raccourcis vers ce que vous avez écouté en dernier, vos playlists récentes, et la musique que vous avez ajoutée ou que vous écoutez le plus.
- **Albums**, **Artistes**, **Playlists** et **Morceaux** listent tout. Les lettres à droite mènent à un endroit de l'alphabet.
- **Folders** (dossiers, pas encore traduit) montre votre musique comme elle est rangée sur le serveur.

Pour trouver un morceau, un album ou un artiste par son nom, utilisez **Recherche**. Un morceau trouvé là ouvre son album.

## Écouter {#listen}

Appuyez sur un morceau pour le lancer, ou lancez toute une page :

- Un album ou une playlist a **Lecture**, avec un bouton de lecture aléatoire à sa gauche.
- Un artiste a **Jouer les pistes les plus populaires**.
- **Morceaux** et chaque dossier ont **Tout lire** et **Aléatoire**. Quand un dossier en contient d'autres, activez **Include subfolders** (inclure les sous-dossiers) pour lire aussi leurs morceaux.

La musique continue quand vous quittez l'application, et vous pouvez la commander depuis l'écran de verrouillage. Dans l'application, une petite barre reste en bas de l'écran :

- Appuyez dessus, ou faites-la glisser vers le haut, pour ouvrir le lecteur.
- Faites glisser le titre vers la droite pour le morceau suivant, vers la gauche pour le précédent, ou pour reprendre le morceau au début.
- Faites glisser la barre vers le bas, ou touchez la croix, pour arrêter la musique.

Le lecteur a la lecture aléatoire, la répétition, et un cœur qui ajoute le morceau à vos favoris. Les trois points ont le reste : ajouter le morceau à une playlist, le télécharger, ouvrir son album ou son artiste.

Vous pouvez aussi envoyer la musique vers [une Chromecast](./chromecast.md#cast-music), ou vers une enceinte AirPlay depuis un iPhone ou un iPad.

L'application n'affiche pas les paroles.

### Arrêter la musique après un moment {#stop-the-music-after-a-while}

Dans le lecteur, touchez la lune et choisissez une durée, de 5 à 90 minutes, ou **End of track** (fin du morceau). Le temps restant s'affiche sous la lune. Pour annuler, choisissez **Désactivé**.

## Changer la suite {#change-what-comes-next}

Dans le lecteur, touchez le bouton de liste pour ouvrir la file d'attente. Elle montre le morceau en cours et ceux qui suivent :

- Appuyez sur un morceau pour y passer.
- Maintenez les traits au bout d'un morceau, puis faites-le glisser pour le déplacer.
- Touchez la croix pour le retirer.

Pour ajouter un morceau, appuyez longuement dessus dans une liste, ou touchez ses trois points. **Lire ensuite** le place juste après le morceau en cours, **Ajouter à la file d'attente** le place à la fin.

L'application retient la file d'attente quand vous la fermez.

Quand la musique passe sur une Chromecast, vous ne pouvez ni changer la file d'attente, ni la mélanger, ni régler la lune, sauf avec [la bêta du récepteur](./chromecast.md#try-the-beta-of-the-receiver).

## Faire une playlist {#make-a-playlist}

Appuyez sur le plus en haut de **Playlists**. Pour ajouter un morceau, ouvrez ses trois points et appuyez sur **Ajouter à la playlist**. Les playlists sont enregistrées sur votre serveur, donc vos autres applications Jellyfin les ont aussi.

La liste commence par les playlists écoutées en dernier. Touchez **Récemment joué** au-dessus pour choisir un autre ordre, et le bouton à droite pour voir des pochettes au lieu d'une liste. Les lettres n'apparaissent que dans l'ordre alphabétique.

Pour supprimer une playlist, ouvrez-la, touchez les trois points en haut, puis **Supprimer la playlist**. Votre compte doit avoir le droit de la supprimer.

## Garder des morceaux sur votre téléphone {#keep-songs-on-your-phone}

- Pour un morceau, ouvrez ses trois points et appuyez sur **Télécharger**.
- Pour un album ou une playlist, appuyez sur la flèche à côté de **Lecture**.

Une coche verte montre les morceaux téléchargés. Ils restent dans leur album et n'apparaissent pas dans **Téléchargements**, qui est fait pour [les vidéos et les livres audio](./downloads.md). Pour en supprimer un, ouvrez ses trois points et appuyez sur **Supprimer un téléchargement**.

Sans connexion, seuls les morceaux présents sur votre téléphone peuvent être lus.

## Réglages {#settings}

Dans **Réglages**, puis **Musique** :

- [**Préférer les musiques téléchargées**](./settings.md#preferLocalAudio) lit la copie de votre téléphone plutôt que celle du serveur.
- [**Normalisation du volume**](./settings.md#musicNormalizationMode) lit les morceaux à un volume proche, pour ne pas avoir à le régler entre deux morceaux. Elle est désactivée au départ.
- [**Activer la mise en cache anticipée**](./settings.md#audioLookaheadEnabled) charge les morceaux suivants à l'avance, pour qu'une courte perte de connexion n'arrête pas la musique. Vous choisissez combien de morceaux, et la place qu'ils peuvent prendre. Les plus anciens sont supprimés en premier.
- **Vider le cache de la musique** supprime les morceaux chargés à l'avance. **Supprimer toutes les musiques téléchargées** supprime ceux que vous avez choisi de garder.
