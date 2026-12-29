---
title: TV en direct
description: Regarder les chaînes de TV de votre serveur Jellyfin, lire le guide et savoir ce que l'application ne sait pas encore faire.
---

Si votre serveur a la TV en direct, ouvrez-la depuis **Bibliothèque**, comme les autres bibliothèques. Les chaînes viennent de votre serveur : Streamyfin n'en fournit aucune. Si vous ne voyez pas la TV en direct, la personne qui gère le serveur ne l'a pas installée, ou votre compte n'y a pas accès.

## Sur un téléphone ou une tablette {#on-a-phone-or-a-tablet}

Le premier onglet montre ce qui passe **En ce moment**, puis les prochaines émissions, les films, le sport, les programmes pour enfants et les informations. Appuyez sur un programme pour ouvrir sa page, puis lancez-le.

L'onglet **guide** montre les chaînes en lignes, avec les programmes jusqu'à minuit. **Suivant** et **Précédent** changent de chaînes, 20 à la fois. Appuyez sur un programme pour ouvrir sa page.

L'onglet **channels** n'est qu'une liste. Pour regarder une chaîne, ouvrez un de ses programmes depuis un autre onglet.

## Sur une TV {#on-a-tv}

- **Programmes** a les mêmes rangées que sur un téléphone.
- **Guide** montre les chaînes en lignes. Choisissez un programme pour regarder sa chaîne.
- **Chaînes** montre toutes les chaînes. Choisissez-en une pour la regarder.

## Bon à savoir {#good-to-know}

- Un programme lance toujours sa chaîne en direct. Si vous choisissez un programme qui n'a pas commencé, vous voyez ce que la chaîne diffuse maintenant.
- Le lecteur affiche **EN DIRECT** à la place de la barre de temps : vous ne pouvez ni revenir en arrière ni avancer.
- Vous ne pouvez pas regarder la TV en direct dans un [groupe SyncPlay](./syncplay.md).
- Le guide est celui de votre serveur. S'il est vide, la personne qui gère le serveur peut l'actualiser dans le tableau de bord de Jellyfin.

## Si une chaîne ne se lit pas {#if-a-channel-does-not-play}

Mettez d'abord l'application à jour. Avant la version 0.56.0, beaucoup de chaînes chargeaient sans fin ou s'arrêtaient sur une erreur, même quand elles marchaient dans d'autres applications Jellyfin.

Si la chaîne ne se lit toujours pas, choisissez une **Qualité** plus basse avant de la lancer, pour que votre serveur la convertisse :

- Sur un téléphone ou une tablette, ouvrez la page d'un programme et utilisez le bouton à côté du bouton de lecture.
- Sur une TV, choisissez un programme dans **Programmes**. Sur sa page, **Qualité** est sous le bouton de lecture. **Guide** et **Chaînes** lancent la chaîne tout de suite, sans ce choix.

## Ce que l'application ne sait pas encore faire {#what-the-app-cannot-do-yet}

Vous ne pouvez pas programmer d'enregistrement, et l'onglet des enregistrements affiche seulement **Bientôt**. Sur une TV, **Programmation** et **Séries** affichent la même chose. Utilisez le site Jellyfin de votre serveur pour enregistrer un programme.
