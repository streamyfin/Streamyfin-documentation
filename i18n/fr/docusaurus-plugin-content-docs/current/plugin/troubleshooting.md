---
title: Quand le plugin pose problème
description: Que vérifier quand le plugin Streamyfin ne se charge pas, quand un réglage n'arrive pas dans l'application ou quand une notification n'arrive pas.
---

## Le plugin ne se charge pas

### Il n'est pas dans la liste des extensions à installer

Votre serveur est plus ancien que Jellyfin 10.11.9, et la liste cache ce qu'il ne peut pas faire marcher. Mettez d'abord Jellyfin à jour.

### Il est installé, mais pas dans le menu du tableau de bord

Ouvrez **Extensions**, puis **Streamyfin**, et regardez **État** :

| État | Que faire |
| --- | --- |
| `Restart` | Redémarrez Jellyfin. |
| `Disabled` | Activez **Activer le plugin**, puis redémarrez Jellyfin. |
| `NotSupported` | Cette version du plugin demande un Jellyfin plus récent. Si vous l'avez installée à la main, vérifiez que vous avez pris le fichier fait pour votre version. |
| `Malfunctioned` | Il s'est arrêté pendant son démarrage. [Le journal](#get-the-log) dit pourquoi : cherchez `Streamyfin`. |

### Jellyfin ne démarre plus

Le journal de Jellyfin s'arrête au milieu des extensions qu'il charge. La version 0.70 pouvait faire cela après un démarrage interrompu. La version 0.71 le corrige :

1. Arrêtez Jellyfin.
2. Sortez du dossier `plugins` de Jellyfin le dossier dont le nom commence par `Streamyfin_`.
3. Démarrez Jellyfin, puis [installez de nouveau le plugin](./install.md#install).

Vos réglages ne sont pas dans ce dossier : vous les retrouvez.

## Une page du plugin ne s'ouvre pas

« The settings could not be loaded » est suivi de la raison :

- Un nombre à partir de 500 : le journal du serveur en dit plus.
- « the browser could not read a script or an answer » : mettez votre navigateur à jour, ou essayez-en un autre. Si vous passez par un reverse proxy, ouvrez le tableau de bord avec l'adresse locale du serveur.
- Autre chose : ouvrez la console de votre navigateur, avec F12 sur la plupart. Les lignes en rouge disent ce qui manque.

## « Nothing was saved » {#nothing-was-saved}

Rien n'a été enregistré, et la suite du message dit pourquoi :

- « the Yaml cannot be read at line » : regardez cette ligne dans **Yaml Editor**. Le plus souvent, elle ne commence pas sous celle du dessus, ou la même clé y est deux fois.
- « the configuration was changed » : quelqu'un d'autre a enregistré, ou vous-même dans un autre onglet. Vos changements sont encore sur la page, et [vous pouvez enregistrer de nouveau](./app-settings.md#when-two-administrators-change-something). Dans **Yaml Editor**, enregistrer de nouveau remplace ce que l'autre personne a fait.
- « the configuration could not be read from the server » : rechargez la page.

## Un réglage n'arrive pas dans l'application

1. Dans le plugin, vérifiez que le bas de la page dit « Nothing to save ».
2. Dans l'application, ouvrez **Réglages**, puis **Intégrations**, et choisissez **Rafraîchir les paramètres depuis le serveur**.
3. Regardez son état. **Free** n'envoie rien. **Suggested** est écrit une seule fois, et ce que la personne a choisi ensuite reste. Seul **Locked** maintient votre valeur. Voir [À savoir avant de choisir](./app-settings.md#what-to-know-before-you-choose).
4. Regardez dans **Targeting** : ce que vous avez choisi pour un groupe ou pour un seul utilisateur [passe avant ce que vous avez choisi pour tout le monde](./targeting.md#which-one-wins).
5. Vérifiez la version de l'application. [Certains réglages demandent la 0.56.0](./app-settings.md#settings-that-need-a-recent-app).

## Une notification n'arrive pas {#a-notification-does-not-arrive}

Commencez par [les raisons habituelles](./notifications.md#when-nothing-arrives). Refaites ensuite arriver l'événement, et cherchez une de ces lignes dans le journal :

| Dans le journal | Ce que cela veut dire |
| --- | --- |
| `currently disabled` | L'événement est désactivé dans le plugin, pour tous et dans **Targeting**. Quand **Item added** l'est, le journal ne dit rien. |
| `are off` | **Failed sign in**, **Scheduled task failed** ou **Plugin changed** est désactivé dans le plugin, pour tous et dans **Targeting**. Avant la version 0.72, [les activer dans **Targeting** ne suffit pas](./targeting.md#their-notifications). |
| `currently not enabled for notifications` | Le nouveau titre est dans une médiathèque que vous n'avez pas choisie. |
| `Nobody is to be told about` | Aucune des personnes concernées n'a ouvert l'application sur un téléphone ou une tablette, ou elles ont désactivé cet événement, ou [**Targeting** dit de ne pas le leur envoyer](./targeting.md#their-notifications). |
| `Sending 1 notification(s) to 1 device(s)` | Le message a quitté votre serveur. S'il n'y a pas d'erreur après, regardez les réglages du téléphone. |
| `Expo refused the request` | Le service qui livre les messages ne l'a pas pris. La fin de la ligne dit pourquoi. |

Pour essayer sans attendre un événement, [envoyez un message vous-même](./send-notifications.md#send-a-message). [La réponse](./send-notifications.md#what-the-server-answers) dit s'il est parti.

## Récupérer le journal {#get-the-log}

Ouvrez le tableau de bord de Jellyfin, puis **Journaux**, et ouvrez le fichier le plus récent dont le nom commence par `log_`. Prenez-le juste après le problème : les lignes utiles sont autour de cette heure-là.

## Signaler un problème

Si le tableau de bord est juste et que seule l'application se trompe, voir [Quand quelque chose ne va pas](../app/troubleshooting.md) dans l'application.

1. Pour une question, demandez sur [Discord](https://discord.streamyfin.app), en anglais.
2. Cherchez votre problème dans les [signalements déjà faits](https://github.com/streamyfin/jellyfin-plugin-streamyfin/issues?q=is%3Aissue).
3. S'il n'y est pas, remplissez [le formulaire de signalement](https://github.com/streamyfin/jellyfin-plugin-streamyfin/issues/new?template=bug.yml), en anglais. Il faut un compte GitHub.

Le formulaire demande la version du plugin et celle de Jellyfin, comment Jellyfin tourne, les lignes du journal et vos autres extensions. Une extension peut en casser une autre : citez-les toutes.

Ce que vous envoyez est public. Retirez les noms de vos utilisateurs, les adresses et les clés.
