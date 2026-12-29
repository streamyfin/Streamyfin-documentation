---
title: Régler l'application pour tous
description: Proposer un réglage à tous les utilisateurs de votre serveur ou le verrouiller, savoir quand il arrive dans l'application, et ce que chaque choix change pour eux.
---

L'onglet **Application** du plugin contient les réglages de l'application. Ce que vous y choisissez arrive sur les téléphones, les tablettes et les TV de tous les utilisateurs de votre serveur.

## Proposer ou verrouiller un réglage

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Application**.
2. Trouvez le réglage, dans sa catégorie ou avec **Search settings**.
3. Choisissez **Suggested** (proposé) ou **Locked** (verrouillé), puis la valeur.
4. Choisissez **Save changes**.

![Un réglage sur Suggested, en bleu, et un autre sur Locked, en orange](/img/shots/plugin/app-settings-1.webp)

| État | Ce que les gens reçoivent |
| --- | --- |
| **Free** | Vous ne décidez rien. Chacun choisit, en partant de la valeur de l'application. |
| **Suggested** | Votre valeur est écrite une fois sur chaque appareil. Chacun peut ensuite la changer. |
| **Locked** | Votre valeur, toujours. La ligne est grisée dans l'application et indique **Désactivé par l'administrateur**. |

Une case avec un tiret veut dire que l'application décide. **Reset**, à côté d'une valeur, remet celle de l'application.

Les noms ne sont pas toujours ceux de l'application. Activez **Keys**, en haut, pour voir la clé de chaque réglage : la [référence des réglages](../app/settings.md) donne la même.

## À savoir avant de choisir {#what-to-know-before-you-choose}

**Suggested** remplace une fois ce que les gens avaient déjà choisi. Ensuite, leurs changements restent. Si vous proposez plus tard une autre valeur, elle est écrite une nouvelle fois.

Repasser de **Suggested** à **Free** ne reprend pas la valeur : elle reste sur les appareils qui l'ont reçue.

**Locked** n'efface rien. Quand vous déverrouillez un réglage, chacun retrouve son propre choix.

Deux réglages n'agissent que verrouillés :

- **Crash reporting**, les rapports de plantage : l'application ne laisse jamais une proposition changer ce choix.
- **Chromecast quality**, la qualité sur Chromecast : la page ne propose que **Locked**.

## Quand il arrive dans l'application

L'application demande ses réglages au serveur quand elle démarre, quand quelqu'un se connecte, et chaque fois qu'elle revient à l'écran. Pour les recevoir tout de suite :

- sur un téléphone ou une tablette, tirez l'**Accueil** vers le bas ;
- sur n'importe quel appareil, ouvrez **Réglages**, puis **Intégrations**, et choisissez **Rafraîchir les paramètres depuis le serveur**.

Quand le serveur ne répond pas, l'application garde les derniers réglages reçus.

## Les réglages qui demandent une application récente {#settings-that-need-a-recent-app}

Ces réglages demandent la version 0.56.0 de l'application. Une version plus ancienne les ignore.

- Accueil : **Upcoming episodes on home**.
- Lecture : **Ask "Are you still watching?"**, **Player gestures**, **Chromecast quality**, **Cast receiver**, **Match display refresh rate** et **Confirm before stopping playback**.
- Qualité automatique : **Share of the measured speed**, **Measure again after**, **Minimum in the server's network** et **Adapt during playback**.
- SyncPlay : **Don't wait for this device in SyncPlay**.
- Musique : **Volume normalization**.
- Livres audio : **Skip back**, **Skip forward**, **Playback speed**, **Rewind on resume** et **Cache the next part**.

Le plugin dit qu'aucune application ne lit encore **Player gestures**. Ce n'est plus vrai : la 0.56.0 le lit.

Aucune application ne lit encore **Episodes to keep**, **Download over** et **Delete any watched download**. Vous pouvez les laisser de côté.

## Quand deux administrateurs changent quelque chose {#when-two-administrators-change-something}

Si quelqu'un d'autre a enregistré pendant que votre page était ouverte, votre enregistrement est refusé. La page montre ce que l'autre personne a changé et garde vos propres changements. Choisissez de nouveau **Save changes** pour enregistrer les deux. Si vous avez changé le même réglage, le vôtre remplace le sien.
