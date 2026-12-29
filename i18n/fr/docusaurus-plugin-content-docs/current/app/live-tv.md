---
title: TV en direct
description: Regarder les chaînes de TV de votre serveur Jellyfin, lire le guide et savoir ce que l'application ne sait pas encore faire.
---

Si votre serveur a la TV en direct, ouvrez-la depuis **Bibliothèque**, comme les autres bibliothèques. Les chaînes viennent de votre serveur : Streamyfin n'en fournit aucune. Si vous ne voyez pas la TV en direct, la personne qui gère le serveur ne l'a pas installée, ou votre compte n'y a pas accès.

:::warning[Beaucoup de chaînes ne se lisent pas pour l'instant]

La vidéo charge sans fin, ou s'arrête sur une erreur, même si la chaîne marche dans d'autres applications Jellyfin. C'est [un problème connu](https://github.com/streamyfin/streamyfin/issues/2794), et la prochaine version de l'application le corrige.

En attendant, choisissez une **Qualité** plus basse avant de lancer la lecture. Quand votre serveur convertit la chaîne, elle peut se lire après quelques secondes.

- Sur un téléphone ou une tablette, ouvrez la page d'un programme et utilisez le bouton à côté du bouton de lecture.
- Sur une TV, choisissez un programme dans **Programmes**. Sur sa page, **Qualité** est sous le bouton de lecture. **Guide** et **Chaînes** lancent la chaîne tout de suite, sans ce choix.

:::

## Sur un téléphone ou une tablette

Le premier onglet montre ce qui passe **En ce moment**, puis les prochaines émissions, les films, le sport, les programmes pour enfants et les informations. Appuyez sur un programme pour ouvrir sa page, puis lancez-le.

L'onglet **guide** montre les chaînes en lignes, avec les programmes jusqu'à minuit. **Suivant** et **Précédent** changent de chaînes, 20 à la fois. Appuyez sur un programme pour ouvrir sa page.

L'onglet **channels** n'est qu'une liste. Pour regarder une chaîne, ouvrez un de ses programmes depuis un autre onglet.

## Sur une TV

- **Programmes** a les mêmes rangées que sur un téléphone.
- **Guide** montre les chaînes en lignes. Choisissez un programme pour regarder sa chaîne.
- **Chaînes** montre toutes les chaînes. Choisissez-en une pour la regarder.

## Bon à savoir

- Un programme lance toujours sa chaîne en direct. Si vous choisissez un programme qui n'a pas commencé, vous voyez ce que la chaîne diffuse maintenant.
- Le guide est celui de votre serveur. S'il est vide, la personne qui gère le serveur peut l'actualiser dans le tableau de bord de Jellyfin.

## Ce que l'application ne sait pas encore faire

Vous ne pouvez pas programmer d'enregistrement, et l'onglet des enregistrements affiche seulement **Bientôt**. Sur une TV, **Programmation** et **Séries** affichent la même chose. Utilisez le site Jellyfin de votre serveur pour enregistrer un programme.
