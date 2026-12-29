---
title: Des réglages différents pour un groupe ou un utilisateur
description: Donner à un groupe ou à une personne d'autres réglages qu'aux autres, et savoir lequel l'emporte quand plusieurs s'appliquent.
---

Ce que vous réglez dans **Application** vaut pour tout le monde. L'onglet **Targeting** donne d'autres valeurs à certaines personnes : une qualité vidéo plus basse pour un groupe, un réglage déverrouillé pour un ami.

## Lequel l'emporte {#which-one-wins}

Le plus précis :

1. ce que vous avez choisi pour un utilisateur ;
2. puis son groupe ;
3. puis tout le monde.

C'est vrai pour la valeur et pour le verrou, ensemble. Un groupe peut verrouiller ce qui est libre pour tous, et il peut aussi libérer ce qui est verrouillé pour tous.

Quand quelqu'un est dans deux groupes qui règlent la même chose, le groupe dont la **Priority** est la plus haute l'emporte. Donnez deux priorités différentes à deux groupes : si elles sont égales, vous ne choisissez pas lequel l'emporte.

## Créer un groupe

1. Ouvrez le tableau de bord de Jellyfin, puis **Streamyfin**, puis **Targeting**.
2. Choisissez **+ Group**, puis donnez-lui un nom et une priorité.
3. Cochez ses membres.
4. Sous **Current overrides**, choisissez un réglage dans la liste, puis **Add an override**.
5. Choisissez la valeur, puis **Suggested** ou **Locked**. Ils ont le même sens que [pour tout le monde](./app-settings.md).
6. Choisissez **Save changes**.

![Un réglage verrouillé sur 15 pour le groupe, avec en dessous ce que tout le monde reçoit](/img/shots/plugin/targeting-1.webp)

Un réglage absent de la liste du groupe suit ce que vous avez choisi pour tout le monde.

Pour libérer dans un groupe un réglage verrouillé pour tous, ajoutez-le et laissez-le sur **Suggested**. **Chromecast quality** n'a que **Locked** : donnez plutôt une autre valeur au groupe.

## Un seul utilisateur

Choisissez la personne à côté de **One user**, puis ajoutez des réglages de la même façon. Sa liste ne remplace rien d'autre : ce qui n'y est pas suit ses groupes, puis tout le monde.

## Leurs notifications {#their-notifications}

Un groupe ou un utilisateur peut aussi recevoir d'autres notifications que les autres. Sous **What these people are told**, choisissez pour chaque événement **Follows the level above** (comme le niveau au-dessus), **Send it to them** (l'envoyer) ou **Do not send it** (ne pas l'envoyer).

Un événement marqué **names somebody else** contient le nom d'un autre compte, et parfois l'adresse d'où il venait. Au départ, seuls les administrateurs le reçoivent.

**Failed sign in**, **Scheduled task failed** et **Plugin changed** doivent aussi être activés pour tous, dans **Notifications**. Tant qu'ils y sont désactivés, **Send it to them** n'envoie rien.

Pour un utilisateur, la page montre aussi ce qu'il a coupé lui-même dans l'application. Vous ne pouvez pas le changer à sa place.

## Revenir en arrière

- Pour retirer un réglage, utilisez la croix sur sa ligne.
- Pour retirer un groupe, choisissez **Delete this group**. Ses membres gardent ce que leur donnent leurs autres groupes et leurs propres réglages, et retrouvent pour le reste les réglages de tout le monde.
- Pour un utilisateur, le même bouton retire tout ce que vous avez choisi pour lui. Il demande d'abord confirmation.

Une valeur verrouillée disparaît à la prochaine actualisation de l'application. Une valeur proposée reste sur les appareils qui l'ont reçue, jusqu'à ce que la personne la change ou que vous en proposiez une autre.

L'application garde ses réglages pour l'appareil, pas pour chaque compte. Si deux personnes partagent une TV, une valeur proposée à la première est encore là pour la seconde. Pour l'éviter, verrouillez le réglage.
