---
title: Choisir ses notifications
description: Choisir ce que votre serveur vous annonce, ne suivre que vos séries, désactiver une série, tout suspendre et comprendre pourquoi rien n'arrive.
---

Sur un téléphone ou une tablette, votre serveur peut vous prévenir quand un épisode arrive, ou quand quelqu'un approuve votre demande. Les applications pour TV n'ont pas de notifications.

## Ce qu'il vous faut

- Votre serveur a le [plugin Streamyfin](../plugin/index.md). Vous pouvez choisir vos notifications à partir de la version 0.70 du plugin. Avec une version plus ancienne, la personne qui gère le serveur choisit pour vous.
- Votre téléphone autorise les notifications de Streamyfin. L'application le demande une seule fois, la première fois que vous l'ouvrez.

La personne qui gère le serveur décide de ce qu'il peut annoncer. L'application ne montre que ce qui peut vous parvenir, donc vous ne verrez peut-être pas tout ce qui est sur cette page.

## Choisir ce que vous recevez

Ouvrez l'onglet **Plus**, puis **Réglages**, puis **Notifications**. Vos choix sont enregistrés aussitôt et suivent votre compte sur tous vos appareils.

- **Nouveaux films et épisodes** annonce ce qui arrive sur le serveur. En dessous, chaque bibliothèque que le serveur annonce et que vous pouvez ouvrir a son interrupteur.
- **Vos séries favorites** et **Séries commencées** annoncent les nouveaux épisodes de ces séries. Un seul épisode entamé suffit pour qu'une série compte comme commencée.
- **Vos demandes** vous prévient quand une demande faite dans [Seerr](./seerr.md) est approuvée, refusée ou disponible.
- **Un titre que vous attendez arrive** concerne les titres que vous avez choisis sur [leur page Seerr](./seerr.md#know-when-a-title-arrives). Leur liste est plus bas dans **Notifications**, où **Ne plus attendre** en retire un.
- **Verrouillage de votre compte** vous prévient quand Jellyfin a verrouillé votre compte, par exemple après plusieurs mots de passe faux.

## N'entendre parler que de vos séries

Désactivez **Nouveaux films et épisodes**, et laissez **Vos séries favorites** ou **Séries commencées** activé. Vous ne recevez alors que les nouveaux épisodes de ces séries, même si elles sont dans une bibliothèque que vous avez désactivée.

## Désactiver une série

Une notification sur de nouveaux épisodes a un bouton **Désactiver pour cette série**. Sur un iPhone ou un iPad, gardez le doigt appuyé sur la notification pour le voir. Sur Android, dépliez la notification.

La série reste alors silencieuse, même si elle est dans vos favoris. Pour en entendre parler de nouveau, ouvrez **Notifications** dans les réglages et appuyez sur **Réactiver** à côté d'elle, sous **Séries désactivées**.

Si vous utilisez plusieurs comptes ou plusieurs serveurs, vérifiez auquel l'application est connectée avant d'appuyer sur un bouton dans une notification. Le bouton change les choix de ce compte, même si la notification venait d'un autre.

## Tout suspendre

Appuyez sur **Suspendre les notifications** et choisissez **1 heure**, **8 heures**, **24 heures** ou **Jusqu'à ce que je les réactive**. La plupart des notifications ont aussi un bouton **Suspendre pendant 8 heures**. Pour arrêter la pause plus tôt, choisissez **Aucune**.

Ce qui se passe pendant une pause n'est pas annoncé après. Il y a une exception : si un titre que vous attendez arrive, vous êtes prévenu à la fin de la pause.

La pause n'arrête pas les notifications sur [vos téléchargements](./downloads.md) : elles viennent de l'application, pas du serveur.

## Ouvrir une notification

Appuyez sur une notification qui parle d'un film ou d'un épisode pour ouvrir sa page. Si elle parle de plusieurs épisodes, elle ouvre la série. Sur Android, elle peut aussi avoir une affiche.

## Changer le son

Sur Android, appuyez sur **Son et vibration**. Les réglages de votre téléphone s'ouvrent, et vous pouvez changer séparément **Nouveautés sur le serveur**, **Vos demandes**, **Votre compte** et **Alertes du serveur**.

Sur un iPhone ou un iPad, toutes les notifications de l'application partagent les mêmes réglages de son, dans les réglages de l'appareil.

## Si vous gérez le serveur

Un administrateur a aussi les **Alertes du serveur** :

- **Nouvelles demandes** : une demande Seerr attend une approbation, a été approuvée automatiquement, ou a échoué.
- **Quelqu'un se connecte**
- **Quelqu'un lance une lecture**
- **Une connexion échoue**
- **Une tâche planifiée échoue**
- **Une extension change**

Pour un administrateur, l'icône de l'application peut aussi porter un nombre : combien d'appareils lisent quelque chose depuis le serveur. Le téléphone le met à jour de temps en temps, donc il peut avoir du retard.

Vous choisissez ce que le serveur annonce, et à qui, dans les réglages du [plugin](../plugin/index.md).

## Quand rien n'arrive

- **Notifications** n'est pas dans les réglages : le serveur n'a pas le plugin Streamyfin, sa version est plus ancienne que la 0.70, ou le serveur n'a pas répondu. Demandez à la personne qui le gère.
- La page affiche « Les notifications sont désactivées pour Streamyfin » : votre téléphone les bloque. Appuyez sur **Ouvrir les paramètres** et autorisez-les.
- Un choix n'est pas sur la page : le serveur n'envoie pas ce genre de notification à votre compte.
- **Suspendre les notifications** n'affiche pas **Aucune** : une pause est encore en cours.

Pour savoir par quels services passe une notification, voir [Les notifications et votre vie privée](./privacy.md#notifications).
