---
title: Caster sur une TV
description: Envoyer un film, un épisode ou de la musique de votre téléphone vers une Chromecast, la commander depuis le téléphone, et savoir ce qui marche ou non.
---

Depuis un téléphone ou une tablette, Streamyfin peut lire un film, un épisode ou de la musique sur une Chromecast, ou sur une TV avec Google Cast intégré. Votre téléphone devient la télécommande. Si votre TV est une Apple TV ou une Android TV, [l'application pour TV](./tv.md) en fait plus.

## Caster une vidéo {#cast-a-video}

1. Connectez votre téléphone au même réseau que la Chromecast.
2. Appuyez sur le bouton Cast en haut de **Accueil**, ou de la page d'un film, d'une série ou d'un épisode. Dans **Lire sur**, choisissez votre TV.
3. Ouvrez la page de ce que vous voulez regarder. Le bouton de lecture porte maintenant le nom de la TV : appuyez dessus. Pour lire plutôt sur votre téléphone, faites un appui long.

Si la vidéo est déjà en lecture sur votre téléphone, appuyez sur le bouton Cast du lecteur et choisissez la TV. Elle reprend à la même seconde.

## Commander la TV depuis le téléphone {#control-the-tv-from-your-phone}

La télécommande s'ouvre quand la vidéo démarre. Vous pouvez mettre en pause, avancer ou reculer, choisir l'audio, les sous-titres, la qualité ou un autre épisode, et passer une intro ou un générique quand votre serveur les repère.

Vous pouvez fermer la télécommande ou verrouiller le téléphone : la TV continue. Pour rouvrir la télécommande, appuyez sur le bouton Cast, puis sur **Télécommande**. Au même endroit, vous trouvez :

- le volume de la TV,
- **Changer**, pour passer sur une autre TV ou revenir sur votre téléphone. Dans la liste, la ligne du téléphone indique **Continuer ici**,
- **Arrêter la lecture**.

## Caster de la musique {#cast-music}

Appuyez sur le bouton Cast du lecteur de musique, ou en haut d'un album, d'un artiste ou d'une playlist. La file d'attente suit le morceau.

La TV prend 100 morceaux à la fois. Si la file est plus longue, ouvrez l'application de temps en temps pour qu'elle envoie la suite.

## À quoi s'attendre {#what-to-expect}

- L'endroit où vous vous arrêtez est enregistré, comme sur votre téléphone. Vous retrouvez la vidéo dans **Continuer à regarder** sur tous vos appareils.
- L'épisode suivant démarre tout seul si [**Lecture automatique de l'épisode suivant**](./settings.md#autoPlayNextEpisode) est activé. La TV ne peut pas demander **Êtes-vous toujours là ?**, alors elle s'arrête là où [l'application l'aurait demandé](./settings.md#stillWatchingPreset) : lancez vous-même l'épisode suivant.
- La qualité est sur **Auto** : elle suit le débit que votre téléphone mesure avec votre serveur. Sur une clé Chromecast, elle ne dépasse pas 7 Mb/s, car la clé se fige sur les vidéos plus lourdes. Pour la choisir vous-même, pour toutes les Chromecast ou pour une seule, ouvrez **Réglages**, **Qualité**, puis [**Qualité de lecture à distance**](./settings.md#remotePlaybackQuality). La qualité choisie sur la page d'un film ne vaut que pour votre téléphone.
- Streamyfin demande à la Chromecast ce qu'elle sait lire. Votre serveur convertit le reste, et un fichier MKV est toujours converti ou remis dans un autre format. Le son est en stéréo, sauf le Dolby Digital quand votre appareil l'accepte.
- Une vidéo téléchargée est lue sur votre téléphone. Pour la caster, ouvrez sa page en étant connecté à votre serveur.
- Vous ne pouvez pas caster pendant que vous êtes dans un [groupe SyncPlay](./syncplay.md).
- Un livre audio en M4B est lu sur votre téléphone, pas sur la TV.
- Sur un iPhone ou un iPad, **AirPlay…**, dans la même liste, n'envoie que le son d'une vidéo. Pour l'image, utilisez la recopie de l'écran de l'appareil.

## Essayer la bêta du récepteur {#try-the-beta-of-the-receiver}

Ce qui tourne sur la TV est une petite application Streamyfin, le récepteur. Sa version bêta ajoute la modification de la file d'attente sur la TV, la vitesse de lecture des livres audio et une minuterie de sommeil qui continue sans le téléphone. Elle reçoit chaque changement en premier et peut ne pas fonctionner. Pour l'utiliser, ouvrez **Réglages**, **Qualité**, puis choisissez **Bêta** dans [**Récepteur Cast**](./settings.md#castReceiverChannel).

## Quand ça ne marche pas {#when-it-does-not-work}

- Aucun appareil n'apparaît. La liste ne contient que les appareils Google Cast, pas les autres applications Jellyfin. Vérifiez que le téléphone et la Chromecast sont sur le même réseau, et pas sur un réseau invité. Sur un iPhone, l'application a aussi besoin de l'accès au réseau local, dans les réglages de l'iPhone. Sur Android, il faut les services Google Play.
- « La Chromecast n'a pas lancé la lecture ». La Chromecast va chercher la vidéo elle-même sur votre serveur, donc elle doit pouvoir joindre l'adresse que vous utilisez dans l'application. Une adresse qui ne marche que sur votre téléphone, par un VPN par exemple, ne convient pas, et [une passerelle de connexion](./behind-a-gateway.md) non plus.
- « La Chromecast n'a pas pu lire ce flux ». Choisissez une **Qualité de lecture à distance** plus basse.
- Rien ne démarre, et c'est vous qui gérez le serveur. Si vous avez limité les origines autorisées (CORS) dans Jellyfin, ajoutez `https://streamyfin.github.io`, où le récepteur est hébergé. Par défaut, Jellyfin accepte toutes les origines.
