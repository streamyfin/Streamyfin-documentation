---
title: Sous-titres et audio
description: Choisir les sous-titres et la langue, garder son choix pour les vidéos suivantes, changer l'aspect des sous-titres et en chercher en ligne.
---

## Choisir pendant la lecture

Appuyez sur la vidéo, ouvrez le menu du lecteur et choisissez une piste sous **Sous-titres** ou **Audio**. Vous pouvez aussi choisir avant la lecture, sur la page du film ou de l'épisode.

Si les sous-titres arrivent trop tôt ou trop tard, utilisez **Synchro des sous-titres**, dans le menu des sous-titres du [lecteur **Natif**](./player.md) ou dans le seul menu de **Classique** : une valeur positive les affiche plus tard. Pour le son, le menu audio de **Natif** a **Synchro audio**. **Classique** ne l'a pas.

## Choisir une fois pour toutes les vidéos

Ouvrez **Paramètres**, puis **Audio et sous-titres** :

- **Langue audio** et **Langue des sous-titres** sont les langues à chercher en premier. **Langue originale**, pour l'audio, garde la langue dans laquelle le titre a été tourné. Il faut Jellyfin 12 ou plus récent.
- **Mode des sous-titres** dit quand les sous-titres s'activent tout seuls :

| Mode | Sous-titres |
| --- | --- |
| **Par défaut** | Votre langue si elle existe, sinon ce que propose le serveur |
| **Intelligent** | Seulement si l'audio n'est pas dans la langue de vos sous-titres, ou si sa langue n'est pas connue. Si vous n'avez pas choisi de **Langue des sous-titres**, ils s'affichent toujours |
| **Toujours** | Toujours, dans votre langue si elle existe |
| **Forcés seulement** | Seulement les sous-titres forcés, comme la traduction d'un panneau ou d'une réplique étrangère |
| **Aucun** | Jamais |

Certains fichiers ont deux pistes dans la même langue : une complète, et une forcée pour les seules répliques étrangères. **Intelligent** et **Toujours** prennent la complète.

## Garder un choix d'un épisode à l'autre

Une piste choisie dans le lecteur est gardée pour les autres épisodes de la série, par langue. Désactiver les sous-titres est gardé aussi. Pour cette série, votre choix passe avant le mode des sous-titres, même **Aucun**. C'est le rôle de **Piste audio de l'élément précédent** et de **Piste de sous-titres de l'élément précédent**. Les deux sont activés au départ. Désactivez-les si vous voulez toujours les langues de vos réglages.

## Quand le son est coupé

Si vous coupez le son du téléphone pendant une vidéo sans sous-titres affichés, l'application les active, puis les désactive au retour du son. **Activer les sous-titres en sourdine** contrôle ce comportement.

Certains sous-titres ne peuvent pas s'activer sans relancer la lecture. L'application les laisse alors désactivés, sauf si vous activez **Autoriser le redémarrage de la lecture**.

## L'aspect des sous-titres

Sous **Apparence des sous-titres**, un aperçu montre chaque changement : police, couleur, taille, marge, alignement et arrière-plan. La taille se change aussi pendant la lecture.

Ces réglages valent pour les sous-titres en texte simple. Certains fichiers ont leur propre style, ou sont des images, comme sur un Blu-ray : ils peuvent en ignorer une partie.

## Chercher des sous-titres en ligne {#find-missing-subtitles-online}

Quand une vidéo n'a pas de sous-titres dans votre langue, l'application peut en chercher. Cela marche dans le lecteur **Natif**, pas dans **Classique** :

1. Pendant la lecture, ouvrez le menu des sous-titres et appuyez sur **Rechercher des sous-titres**.
2. Choisissez la langue, puis un résultat. Il s'affiche aussitôt.

La recherche passe par votre serveur, qui doit être prêt :

- un fournisseur de sous-titres est installé sur le serveur, comme le plugin Open Subtitles de Jellyfin ;
- votre compte a le droit de gérer les sous-titres. Jellyfin ne le donne pas au départ, sauf aux administrateurs. Sans ce droit, l'application répond « Votre compte n'est pas autorisé à rechercher des sous-titres sur ce serveur ».

Des sous-titres trouvés ainsi sont enregistrés sur le serveur, pour tout le monde.

Quand votre serveur n'a pas de tel fournisseur ou ne trouve rien, ou quand votre compte n'a pas le droit de chercher, l'application peut interroger OpenSubtitles elle-même. Créez une clé API gratuite sur [opensubtitles.com](https://www.opensubtitles.com/en/consumers) et saisissez-la en bas de **Audio et sous-titres**. **Rechercher sur OpenSubtitles**, juste au-dessus, doit rester activé, comme au départ. Les sous-titres trouvés ainsi ne sont pas enregistrés sur le serveur. Sur téléphone et tablette, ils ne durent que jusqu'à la fermeture de la vidéo : la fois suivante, refaites la recherche.
