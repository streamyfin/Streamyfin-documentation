---
title: Quand quelque chose ne va pas
description: Ce qu'il faut vérifier en premier, où trouver de l'aide pour chaque partie de l'application, comment sortir les journaux et comment signaler un bug.
---

## Vérifier d'abord

1. Mettez l'application à jour. Les bugs ne sont corrigés que dans la dernière version. Sur un téléphone ou une tablette, **Version de l'application** est en haut de **Paramètres**.
2. Ouvrez l'adresse de votre serveur dans le navigateur du même appareil. Si Jellyfin n'y répond pas non plus, le problème vient du réseau ou du serveur, pas de l'application.
3. Si seule la vidéo pose problème, essayez l'autre lecteur, [sur un téléphone ou une tablette](./player.md#two-sets-of-controls) ou [sur une TV](./tv.md#choose-the-player). Essayez ensuite une [qualité](./player.md#quality) plus basse.

## Trouver votre problème

- L'application ne se connecte pas à votre serveur : [Se connecter à votre serveur](./connect.md#when-it-does-not-connect), ou [Un serveur derrière une passerelle](./behind-a-gateway.md#what-does-not-work).
- « Votre session enregistrée a expiré » : votre serveur n'accepte plus le compte enregistré sur cet appareil. Connectez-vous à nouveau.
- La TV ne se connecte pas à votre compte : [Se connecter sur une TV](./sign-in-on-tv.md#when-it-does-not-work).
- Il manque une bibliothèque : [Bibliothèques](./home-and-libraries.md#libraries).
- Il n'y a pas de bouton pour passer l'intro : [Passer les intros et les génériques](./skip-segments.md#when-the-button-does-not-appear).
- Il n'y a pas de sous-titres dans votre langue : [Chercher des sous-titres en ligne](./subtitles-and-audio.md#find-missing-subtitles-online).
- Un téléchargement échoue ou disparaît : [Télécharger et regarder hors ligne](./downloads.md#when-it-does-not-work).
- Le Chromecast n'apparaît pas ou ne lit rien : [Caster sur une TV](./chromecast.md#when-it-does-not-work).
- Une demande à Seerr échoue : [Demander des films et des séries](./seerr.md#when-it-does-not-work).
- La recherche ne trouve rien : [Streamystats, Marlin et les autres extensions](./integrations.md#when-it-does-not-work).
- Un réglage affiche **Désactivé par l'administrateur** : la personne qui gère le serveur a choisi pour tout le monde. Demandez-lui de le changer.

## Sortir les journaux {#get-the-logs}

L'application note ce qu'elle fait et garde les 250 dernières entrées sur votre appareil. Sortez-les juste après le problème, avant que de nouvelles entrées ne les remplacent.

Sur un téléphone ou une tablette :

1. Ouvrez **Paramètres**, puis **Journaux**.
2. Appuyez sur **Exporter les journaux** en haut, puis choisissez où envoyer le fichier. Il s'appelle `logs.txt`.

Le fichier contient ce que montre la liste, donc laissez tous les choix de **Niveau** sélectionnés. Pour prendre une seule entrée, appuyez dessus, puis sur **Copier**. Seules les entrées qui ont plus de détails s'ouvrent.

Lisez le fichier avant de le partager. L'application retire les clés d'accès, mais les adresses y restent : celle de votre serveur, et celles d'autres services, comme Seerr ou Streamystats, quand votre serveur les donne à l'application. Le nom de votre serveur peut y être aussi.

Sur un iPhone ou un iPad, les journaux contiennent aussi les messages du lecteur. Sur Android, non : pour un problème de lecture, il faut aussi les [informations techniques](./player.md#technical-details). Les applications pour TV n'ont pas de page pour les journaux.

## Signaler un bug {#report-a-bug}

1. Pour une question ou de l'aide, demandez sur [Discord](https://discord.streamyfin.app), en anglais. GitHub sert aux bugs.
2. Cherchez votre bug dans les [signalements déjà faits](https://github.com/streamyfin/streamyfin/issues). S'il y est, ajoutez ce que vous savez.
3. S'il n'y est pas, remplissez [le formulaire de signalement](https://github.com/streamyfin/streamyfin/issues/new?template=issue_report.yml), en anglais. Il faut un compte GitHub. Faites un signalement par bug.

Le formulaire demande :

- ce qui s'est passé, et ce que vous attendiez
- les étapes qui le font se reproduire
- votre appareil et la version de son système
- la version de Streamyfin
- la version de Jellyfin, et comment vous atteignez votre serveur : chez vous, de l'extérieur ou par un VPN
- une capture d'écran ou une vidéo, et les journaux, si vous en avez

Tout ce que vous envoyez est public. Retirez l'adresse de votre serveur, les clés et les noms d'utilisateur. Ne partagez pas une capture du haut de **Paramètres** : elle montre votre **Jeton**, qui donne accès à votre compte.

Un problème de sécurité ne se signale pas là : voyez [comment faire](./privacy.md#report-a-security-problem).
