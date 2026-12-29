---
title: Sauvegarder et restaurer
description: Garder dans un seul fichier tout ce que vous avez réglé dans le plugin Streamyfin, le remettre en place, et savoir ce que la sauvegarde de Jellyfin laisse de côté.
---

Un seul fichier contient tout ce que vous avez réglé dans le plugin. Faites-en un avant de mettre à jour le plugin, avant de déplacer votre serveur, et avant un essai que vous voudrez peut-être annuler.

## Faire une sauvegarde

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Other**.
2. Sous **Backup**, choisissez **Download a backup**.

Le fichier s'appelle `streamyfin-`, puis le nom de votre serveur et la date. Il contient :

- les réglages de l'application, l'écran d'accueil et les notifications que vous avez choisis
- les groupes avec leurs membres, et ce que vous avez choisi pour un seul utilisateur
- ce que chacun a choisi pour ses propres notifications, et les titres qu'il attend

Il contient aussi vos clés, comme celle de Seerr, et toute personne qui ouvre le fichier peut les lire. Gardez-le en lieu sûr, et ne le joignez pas à un signalement de bug.

Le texte de l'onglet **Yaml Editor** n'est pas une sauvegarde : il n'a ni les groupes, ni ce qui concerne une seule personne.

## La sauvegarde de Jellyfin ne suffit pas

Celle que vous faites dans le tableau de bord, sous **Sauvegardes**, ne prend rien du plugin. La page du plugin dit qu'il n'y manque que les groupes et les réglages d'un seul utilisateur, mais le reste y manque aussi.

Si vous copiez vous-même les dossiers de Jellyfin, le plugin garde ses données dans `streamyfin.db`, dans le dossier `data`. Arrêtez Jellyfin avant de le copier.

## Restaurer {#restore}

Une restauration remplace ce qui est en place, sans mélanger les deux. Si vous voulez pouvoir revenir à ce que vous avez maintenant, téléchargez-en d'abord une sauvegarde.

1. Dans **Other**, choisissez **Restore from a file**, puis confirmez.
2. Choisissez le fichier. La page dit ce qu'elle a restauré.
3. Rechargez la page.

Le serveur vérifie tout le fichier avant de changer quoi que ce soit. S'il le refuse, la page dit pourquoi, et vos réglages restent comme ils étaient.

Une sauvegarde faite par une version plus ancienne peut ne pas contenir ce que chacun a choisi pour ses notifications, ni les titres attendus. Le serveur garde alors ceux qu'il a.

## Sur un autre serveur

Installez-y le plugin, puis restaurez le fichier.

- Les gens sont reconnus par leur identifiant Jellyfin, pas par leur nom. Si vous avez recréé les comptes, ce sont de nouvelles personnes pour le plugin : les groupes reviennent sans elles, et ce que vous aviez choisi pour un seul utilisateur est laissé de côté. La page dit combien il en manque.
- Les médiathèques peuvent aussi avoir d'autres identifiants. Vérifiez les médiathèques masquées, et les rangées de **Home** qui montrent une seule médiathèque.
- Les téléphones et les tablettes qui reçoivent les notifications ne sont pas dans le fichier. Chacun s'enregistre tout seul au prochain démarrage de l'application.
