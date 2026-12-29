---
title: Caster sur une TV
description: Envoyer un film, un épisode ou de la musique de votre téléphone vers un Chromecast, et savoir ce qui marche ou non.
---

Depuis un téléphone ou une tablette, Streamyfin peut lire un film, un épisode ou de la musique sur un Chromecast, ou sur une TV avec Google Cast intégré. Si votre TV est une Apple TV ou une Android TV, [l'application pour TV](./tv.md) en fait plus.

## Caster une vidéo

1. Connectez votre téléphone au même réseau que le Chromecast.
2. Appuyez sur le bouton Cast en haut de **Accueil**, ou de la page d'un film ou d'un épisode, et choisissez votre appareil.
3. Ouvrez la page de ce que vous voulez regarder. Choisissez maintenant la qualité, l'audio et les sous-titres : pour changer la qualité ou l'audio plus tard, il faut relancer la vidéo.
4. Appuyez sur le bouton de lecture, puis sur **Chromecast**. **Device** lit sur votre téléphone.

Pendant la lecture, le bouton Cast ouvre les commandes.

## Caster de la musique {#cast-music}

Ouvrez le morceau en cours et appuyez sur le bouton Cast qui s'y trouve. La file d'attente suit, mais seulement ses 100 premiers morceaux. Si le vôtre vient plus loin dans la file, c'est le 100e morceau qui est lu.

## À quoi s'attendre

- L'endroit où vous vous arrêtez n'est pas enregistré. Une vidéo démarre là où vous l'aviez laissée, mais ce que vous regardez sur le Chromecast ne compte pas : **Continuer à regarder** reste comme avant.
- L'épisode suivant ne démarre pas tout seul, et il n'y a pas de bouton pour passer les intros ou les génériques.
- La qualité monte jusqu'à 16 Mb/s.
- Votre serveur convertit la plupart des fichiers pour le Chromecast. Seuls les fichiers MP4 en H.264, avec un son en AAC, MP3, Opus ou Vorbis, peuvent être envoyés tels quels. Une qualité plus basse, ou des sous-titres qui sont des images, comme sur un Blu-ray, peuvent obliger votre serveur à les convertir aussi. Un son converti est en stéréo.
- Une vidéo téléchargée ne peut pas être envoyée depuis le téléphone. Le Chromecast la lit toujours depuis votre serveur.

Si votre Chromecast sait lire le H.265, activez **Enable H265 for Chromecast** dans **Paramètres**, puis **Lecture et commandes**. Les fichiers MP4 en H.265, avec les mêmes types de son, peuvent alors être envoyés tels quels eux aussi, et votre serveur a moins à convertir.

## Quand ça ne marche pas {#when-it-does-not-work}

- Aucun appareil n'apparaît. Le bouton Cast ne trouve que les appareils Google Cast, pas les autres applications Jellyfin. Vérifiez que le téléphone et le Chromecast sont sur le même réseau, et pas sur un réseau invité. Sur un iPhone, l'application a aussi besoin de l'accès au réseau local, dans les réglages de l'iPhone.
- La vidéo ne démarre pas. Le Chromecast va la chercher lui-même sur votre serveur, donc il doit pouvoir joindre l'adresse que vous utilisez dans l'application. Une adresse qui ne marche que sur votre téléphone, par un VPN par exemple, ne convient pas, et [une passerelle de connexion](./behind-a-gateway.md) non plus.
- « La Chromecast n'a pas pu lire ce flux ». Si vous avez activé **Enable H265 for Chromecast**, désactivez-le, puis essayez une qualité plus basse.
- Il y a l'image mais pas le son. C'est [un problème connu](https://github.com/streamyfin/streamyfin/issues/1085) avec les fichiers dont le son est en AAC 5.1.
