---
title: Installer et mettre à jour
description: Ajouter le plugin Streamyfin à Jellyfin, le garder à jour, essayer une version de test et revenir à une version plus ancienne.
---

Il vous faut Jellyfin 10.11.9 ou plus récent, ou Jellyfin 12, et un compte administrateur. Un serveur plus ancien refuse le plugin et continue de fonctionner sans lui.

## Installer {#install}

1. Ouvrez le tableau de bord de Jellyfin, puis **Extensions**.
2. Choisissez **Gérer les dépôts**, puis **Nouveau dépôt**.
3. Donnez-lui un nom, `Streamyfin` par exemple, et cette adresse :

   ```
   https://raw.githubusercontent.com/streamyfin/jellyfin-plugin-streamyfin/main/manifest.json
   ```

4. Choisissez **Ajouter**, puis revenez dans **Extensions**.
5. La page ne montre que les extensions que vous avez déjà. Choisissez **Disponible**, puis **Streamyfin**.
6. Choisissez **Installer**, puis confirmez. Jellyfin affiche un avertissement, comme pour toute extension qui n'est pas de lui.
7. Redémarrez Jellyfin.

**Streamyfin** est maintenant dans le menu du tableau de bord, sous **Extensions**. Si vous ne le voyez pas, attendez une minute et rechargez la page.

La même adresse sert pour Jellyfin 10.11 et pour Jellyfin 12 : votre serveur prend la version faite pour lui. Vous n'avez rien à changer en passant de l'un à l'autre.

Si votre serveur n'a pas accès à internet, [installez le plugin à la main](https://github.com/streamyfin/jellyfin-plugin-streamyfin#by-hand) (en anglais). Suivez toutes les étapes : sans son fichier `meta.json`, le plugin fonctionne mais ne reçoit plus aucune mise à jour.

## Mettre à jour

Jellyfin cherche les mises à jour à son démarrage et une fois par jour, et les installe tout seul. Une nouvelle version sert après le redémarrage suivant.

Avant une mise à jour :

- Sauvegardez votre serveur Jellyfin, comme avant toute mise à jour.
- Dans le plugin, ouvrez **Other** et choisissez **Download a backup** : [la sauvegarde de Jellyfin ne prend rien du plugin](./backup.md). Le fichier contient aussi votre clé Seerr : gardez-le en lieu sûr.
- Lisez les [notes de la nouvelle version](https://github.com/streamyfin/jellyfin-plugin-streamyfin/releases), en anglais.

## Essayer une version de test

Les versions de test sortent avant les vraies et peuvent casser quelque chose qui marchait. Ajoutez cette deuxième adresse, de la même façon que la première :

```
https://raw.githubusercontent.com/streamyfin/jellyfin-plugin-streamyfin/main/manifest-unstable.json
```

Pour arrêter, retirez ce dépôt. Vous gardez la version de test jusqu'à la prochaine vraie version, qui la remplace comme une mise à jour ordinaire.

## Revenir à une version plus ancienne

1. Dans le plugin, ouvrez **Other** et choisissez **Download a backup**.
2. Si l'onglet **Home** du plugin a une rangée d'épisodes à venir, retirez-la d'abord. Une version antérieure à la 0.71 ne peut pas enregistrer un écran d'accueil qui en a une.
3. Si vous aviez ajouté l'adresse des versions de test, retirez-la.
4. Dans **Extensions**, ouvrez **Streamyfin**, choisissez **Désinstaller**, puis redémarrez Jellyfin.
5. Rouvrez **Streamyfin**, sous **Disponible**. Dans **Historique des révisions**, ouvrez la version voulue et choisissez **Installer**. Les versions récentes y sont deux fois, une par version de Jellyfin : prenez l'une ou l'autre, votre serveur installe la bonne.
6. Dans le dossier `plugins` de Jellyfin, ouvrez celui de cette version, puis `meta.json`, et mettez `"autoUpdate": false`. Sans cela, Jellyfin réinstalle la version la plus récente dès son démarrage.
7. Redémarrez Jellyfin.

Cette version reste en place jusqu'à ce que vous en installiez une autre vous-même, depuis la même page.

Revenir à la 0.70 garde vos réglages et vos groupes, sauf ce que seule la 0.71 connaît : les réglages des livres audio, **Player gestures**, **Chromecast quality** et **Cast receiver**. La 0.70 les ignore, et les efface la première fois que vous enregistrez. De retour en 0.71, [restaurez votre sauvegarde](./backup.md#restore) pour les retrouver.

Pour savoir ce que vous gardez en revenant à la 0.68, lisez [les instructions du plugin](https://github.com/streamyfin/jellyfin-plugin-streamyfin#going-back-to-06810), en anglais.
