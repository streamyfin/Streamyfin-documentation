---
title: Choisir ce que votre serveur annonce
description: Choisir les événements qui envoient une notification, savoir qui reçoit chacun et dans quelle langue, et écrire les messages à votre façon.
---

Le plugin peut prévenir les gens quand un film arrive, et les administrateurs quand quelque chose ne va pas. Les messages arrivent dans l'application, sur les téléphones et les tablettes. Les applications TV n'ont pas de notifications.

## Choisir les événements

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Notifications**.
2. Pour chaque événement, activez ou désactivez **Enabled**.
3. Choisissez **Save changes**.

| Événement | Qui le reçoit |
| --- | --- |
| **Item added** : un film ou des épisodes arrivent | Tous ceux qui peuvent ouvrir la médiathèque |
| **Awaited title** : un titre que quelqu'un attendait arrive | Ceux qui l'ont demandé, [dans l'application](../app/seerr.md#know-when-a-title-arrives) |
| **User locked out** : Jellyfin verrouille un compte | Les administrateurs, et la personne |
| **Session started** : quelqu'un se connecte | Les administrateurs |
| **Playback started** : quelqu'un lance une lecture | Les administrateurs |
| **Failed sign in** : une connexion est refusée | Les administrateurs |
| **Scheduled task failed** : une tâche planifiée échoue | Les administrateurs |
| **Plugin changed** : un plugin est installé, mis à jour ou retiré | Les administrateurs |

Sur une installation neuve, ils sont tous activés. Si vous avez installé le plugin avant l'arrivée des trois derniers, ceux-là restent désactivés tant que vous ne les activez pas.

Pour envoyer un événement à d'autres personnes, ou en épargner une, utilisez [Targeting](./targeting.md#their-notifications).

## Ce que les gens peuvent changer

Chacun choisit dans l'application [ce qu'il veut recevoir](../app/notifications.md), parmi ce que vous lui envoyez. Il peut désactiver une médiathèque ou une série, ou tout mettre en pause. Il ne peut pas activer ce que vous n'envoyez pas.

## Les nouveaux films et épisodes

- **Enabled libraries** limite les messages à certaines médiathèques. Laissez-le vide pour toutes.
- Un message part une minute après l'arrivée du titre. Pour une saison, chaque nouvel épisode relance cette minute : des épisodes arrivés à moins d'une minute d'écart font un seul message.
- Un fichier remplacé par un meilleur est annoncé comme mis à jour, pas comme ajouté.
- **Copies of a title within** évite un deuxième message quand le même film arrive dans une autre médiathèque, en 4K par exemple. La durée est d'une heure au départ.
- **Wait for the title's id** peut retarder un message, de dix minutes au plus au départ. Cela n'arrive que si quelqu'un attend un titre, ou vient d'être prévenu de l'arrivée d'un titre, pour qu'il ne reçoive pas deux messages à son sujet. Avec `0`, rien n'attend.

## Trop de messages

**Recent event threshold** est le temps, en secondes, avant que le même événement puisse envoyer un autre message. Il existe pour cinq événements : **Session started**, **Playback started**, **Scheduled task failed**, **Plugin changed** et **Failed sign in**. Sans valeur, il est de 5 secondes, et de 5 minutes pour chaque adresse dont la connexion est refusée.

## La langue

Chaque appareil reçoit ses messages dans sa propre langue. Le plugin est traduit en 29 langues en plus de l'anglais. Une phrase pas encore traduite arrive en anglais.

## Écrire un message à votre façon

1. Sous **Wording**, choisissez la phrase dans la liste, puis **Write it differently**.
2. Entrez le code d'une langue, comme `fr`, ou laissez vide pour toutes.
3. Écrivez la vôtre à la place de l'ancienne. Avant la version 0.72, le champ perd le curseur après chaque lettre : écrivez la phrase dans une autre fenêtre, puis collez-la. Gardez les marques entre accolades, comme `{0}` : le plugin y met le nom du film ou de la personne.
4. Choisissez **Save changes**.

## Quand rien n'arrive {#when-nothing-arrives}

- La personne n'a jamais ouvert l'application sur un téléphone ou une tablette, ou son téléphone bloque ses notifications.
- Elle a désactivé cet événement, ou tout mis en pause. [Targeting](./targeting.md#their-notifications) montre ce qu'une personne a désactivé.
- Le serveur n'a pas accès à internet. Les messages passent par Expo, puis par Apple ou Google : voir [Les notifications et votre vie privée](../app/privacy.md#notifications).

Si rien de cela n'explique le problème, [le journal du serveur dit ce qui est parti](./troubleshooting.md#a-notification-does-not-arrive).

Pour envoyer vos propres messages, voir [Envoyer vos propres notifications](./send-notifications.md).
