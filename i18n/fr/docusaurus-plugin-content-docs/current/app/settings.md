---
title: Référence des réglages
description: Tous les réglages de l'application, écran par écran, avec leur rôle, leur valeur à l'installation et le nom que les administrateurs leur donnent.
toc_max_heading_level: 2
---

Chaque entrée se termine par trois choses : la valeur à l'installation, les appareils où elle se change, et sa clé.

La clé sert aux administrateurs. Avec le [plugin Streamyfin](../plugin/index.md), la personne qui gère le serveur peut choisir la valeur d'un réglage pour tout le monde, ou le verrouiller. Une ligne verrouillée est grisée ou indique **Désactivé par l'administrateur**.

« Téléphone » veut aussi dire tablette. Sur une TV, tous les réglages sont sur une seule page, dans l'onglet **Réglages**.

## Langue

Sur la première page des **Paramètres**.

### Langue de l'application {#preferedLanguage}

La langue des menus. Elle ne change pas celle de vos vidéos.

Par défaut : la langue de l'appareil. Téléphone et TV. Clé : `preferedLanguage`

## Lecture et commandes

Dans **Paramètres**, puis **Lecture et commandes**.

### Lecteur vidéo {#videoPlayer}

Sur un téléphone, les commandes affichées : **Natif (recommandé)** ou **Classique**. Sur Android TV, ce qui lit la vidéo : **MPV** ou **ExoPlayer**. Le plugin ne peut pas imposer celui-ci. Pour une TV, il peut imposer [Lecteur natif sur Apple TV](#nativeVideoPlayerTV) et [Lecteur natif sur Android TV](#nativeVideoPlayerAndroidTV).

Par défaut : Natif sur iPhone et iPad, Classique sur Android, MPV sur Android TV. Téléphone et Android TV. Clé : `videoPlayer`

### Durée de saut en avant {#forwardSkipTime}

La durée d'un saut en avant, de 0 à 60 secondes.

Par défaut : 30 secondes. Téléphone seulement. Clé : `forwardSkipTime`

### Durée de retour en arrière {#rewindSkipTime}

La durée d'un saut en arrière, de 0 à 60 secondes.

Par défaut : 10 secondes. Téléphone seulement. Clé : `rewindSkipTime`

### Glisser horizontalement pour passer {#enableHorizontalSwipeSkip}

Glissez vers la gauche ou la droite, commandes masquées, pour faire un saut. Utilisé par le lecteur Classique.

Par défaut : activé. Téléphone seulement. Clé : `enableHorizontalSwipeSkip`

### Contrôle de la luminosité du côté gauche {#enableLeftSideBrightnessSwipe}

Glissez vers le haut ou le bas du côté gauche pour changer la luminosité. Utilisé par le lecteur Classique.

Par défaut : activé. Téléphone seulement. Clé : `enableLeftSideBrightnessSwipe`

### Contrôle du volume du côté droit {#enableRightSideVolumeSwipe}

Glissez vers le haut ou le bas du côté droit pour changer le volume. Utilisé par le lecteur Classique.

Par défaut : activé. Téléphone seulement. Clé : `enableRightSideVolumeSwipe`

### Appui long pour changer la vitesse {#enableHoldToSpeed}

Gardez le doigt sur la vidéo pour la lire plus vite jusqu'à ce que vous le leviez.

Par défaut : activé. Téléphone seulement. Clé : `enableHoldToSpeed`

### Vitesse de l'appui long {#holdToSpeedRate}

La vitesse de cet appui long, de 0.25x à 3x.

Par défaut : 2x. Téléphone seulement. Clé : `holdToSpeedRate`

### Pincer pour zoomer {#enablePinchToZoom}

Écartez deux doigts pour remplir l'écran. La ligne n'apparaît qu'avec le lecteur Natif.

Par défaut : activé. Téléphone seulement. Clé : `enablePinchToZoom`

### Double appui pour naviguer {#enableDoubleTapToSeek}

Appuyez deux fois sur un côté de la vidéo pour faire un saut. La ligne n'apparaît qu'avec le lecteur Natif.

Par défaut : désactivé. Téléphone seulement. Clé : `enableDoubleTapToSeek`

### Masquer le curseur de volume {#hideVolumeSlider}

Retire le curseur de volume du lecteur.

Par défaut : désactivé. Téléphone seulement. Clé : `hideVolumeSlider`

### Masquer le curseur de luminosité {#hideBrightnessSlider}

Retire le curseur de luminosité du lecteur.

Par défaut : désactivé. Téléphone seulement. Clé : `hideBrightnessSlider`

### Orientation vidéo {#defaultVideoOrientation}

Le sens de l'écran quand une vidéo démarre : celui de l'appareil, ou toujours le même.

Par défaut : Suivre l'orientation de l'appareil. Téléphone seulement. Clé : `defaultVideoOrientation`

### Zone de sécurité dans les contrôles {#safeAreaInControlsEnabled}

Éloigne les boutons de l'encoche et des bords de l'écran. Utilisé par le lecteur Classique.

Par défaut : activé. Téléphone seulement. Clé : `safeAreaInControlsEnabled`

### Qualité par défaut {#defaultBitrate}

La qualité au démarrage d'une vidéo, de Max à 250 Kb/s. En dessous de Max, le serveur peut avoir à convertir la vidéo.

Par défaut : Max. Téléphone seulement. Clé : `defaultBitrate`

### Vitesse de lecture par défaut {#defaultPlaybackSpeed}

La vitesse au démarrage d'une vidéo, de 0.25x à 3x. Le menu de vitesse du lecteur change aussi ce réglage.

Par défaut : 1x. Téléphone seulement. Clé : `defaultPlaybackSpeed`

### Désactiver le retour haptique {#disableHapticFeedback}

Arrête les petites vibrations de l'application.

Par défaut : désactivé. Téléphone seulement. Clé : `disableHapticFeedback`

### Demander de reprendre ou de recommencer {#showResumeDialog}

Quand vous lancez une vidéo déjà commencée, demande s'il faut reprendre ou recommencer. Désactivé, la vidéo reprend.

Par défaut : désactivé. Téléphone et TV. Clé : `showResumeDialog`

### Lecture automatique de l'épisode suivant {#autoPlayNextEpisode}

Lance l'épisode suivant à la fin de l'épisode en cours.

Par défaut : activé. Téléphone seulement. Clé : `autoPlayNextEpisode`

### Nombre max d'épisodes en lecture automatique {#maxAutoPlayEpisodeCount}

Combien d'épisodes peuvent s'enchaîner avant que l'application demande si vous regardez encore, de 1 à 7. **Désactivé** retire la limite.

Par défaut : 3. Téléphone seulement. Clé : `maxAutoPlayEpisodeCount`

## Segments à passer

Dans **Paramètres**, puis **Lecture et commandes**, puis **Paramètres de saut des segments**. Chaque sorte a trois choix : **Demander avant de passer**, **Passer** ou **Aucune**. Voir [Passer les intros et les génériques](./skip-segments.md).

### Passer l'intro {#skipIntro}

Que faire pendant l'intro.

Par défaut : Demander avant de passer. Téléphone et TV. Clé : `skipIntro`

### Passer le générique {#skipOutro}

Que faire pendant le générique.

Par défaut : Demander avant de passer. Téléphone et TV. Clé : `skipOutro`

### Passer le résumé {#skipRecap}

Que faire pendant le résumé des épisodes précédents.

Par défaut : Demander avant de passer. Téléphone et TV. Clé : `skipRecap`

### Passer la publicité {#skipCommercial}

Que faire pendant la publicité.

Par défaut : Demander avant de passer. Téléphone et TV. Clé : `skipCommercial`

### Passer l'aperçu {#skipPreview}

Que faire pendant l'aperçu de l'épisode suivant.

Par défaut : Demander avant de passer. Téléphone et TV. Clé : `skipPreview`

## Tampon, sortie vidéo et Chromecast

En bas de **Lecture et commandes**. Laissez-les tels quels, sauf si une vidéo saccade ou ne s'affiche pas.

### Mode de cache {#mpvCacheEnabled}

Si le lecteur charge la vidéo à l'avance.

Par défaut : Auto. Téléphone et TV. Clé : `mpvCacheEnabled`

### Durée du tampon {#mpvCacheSeconds}

Combien charger à l'avance, de 5 à 120 secondes.

Par défaut : 10 secondes. Téléphone et TV. Clé : `mpvCacheSeconds`

### Taille maximale du cache {#mpvDemuxerMaxBytes}

La mémoire que peut prendre la vidéo chargée à l'avance, de 50 à 500 Mo.

Par défaut : 150 Mo, ou 75 Mo sur Android TV. Téléphone et TV. Clé : `mpvDemuxerMaxBytes`

### Cache arrière maximal {#mpvDemuxerMaxBackBytes}

La mémoire gardée pour ce que vous venez de voir, pour revenir en arrière sans attendre, de 25 à 200 Mo.

Par défaut : 50 Mo, ou 30 Mo sur Android TV. Téléphone et TV. Clé : `mpvDemuxerMaxBackBytes`

### Pilote VO {#mpvVoDriver}

La façon dont MPV dessine la vidéo sur Android. Essayez l'autre choix si l'image est mauvaise. Les lecteurs natifs ne s'en servent pas.

Par défaut : gpu-next. Android et TV. Clé : `mpvVoDriver`

### Enable H265 for Chromecast {#enableH265ForChromecast}

Envoie la vidéo H.265 au Chromecast sans la convertir. Seulement pour un Chromecast capable de la lire. Voir [Chromecast](./chromecast.md).

Par défaut : désactivé. Téléphone seulement. Clé : `enableH265ForChromecast`

## Audio et sous-titres

Dans **Paramètres**, puis **Audio et sous-titres**. Les six premiers, jusqu'à **Piste de sous-titres de l'élément précédent**, sont enregistrés dans votre compte Jellyfin : l'application reprend les valeurs qui s'y trouvent, et un changement ici vaut pour vos autres appareils. Voir [Sous-titres et audio](./subtitles-and-audio.md).

### Langue audio {#defaultAudioLanguage}

La langue audio à chercher d'abord.

Par défaut : aucune. Téléphone et TV. Clé : `defaultAudioLanguage`

### Lire la piste audio par défaut {#playDefaultAudioTrack}

Lit la piste que le fichier indique par défaut, quelle que soit sa langue.

Par défaut : activé. Téléphone et TV. Clé : `playDefaultAudioTrack`

### Piste audio de l'élément précédent {#rememberAudioSelections}

Garde la piste audio choisie pour les autres épisodes de la série.

Par défaut : activé. Téléphone et TV. Clé : `rememberAudioSelections`

### Langue des sous-titres {#defaultSubtitleLanguage}

La langue de sous-titres à chercher d'abord.

Par défaut : aucune. Téléphone et TV. Clé : `defaultSubtitleLanguage`

### Mode des sous-titres {#subtitleMode}

Quand les sous-titres s'affichent tout seuls.

Par défaut : Par défaut. Téléphone et TV. Clé : `subtitleMode`

### Piste de sous-titres de l'élément précédent {#rememberSubtitleSelections}

Garde les sous-titres choisis pour les autres épisodes de la série.

Par défaut : activé. Téléphone et TV. Clé : `rememberSubtitleSelections`

### Transcodage audio {#audioTranscodeMode}

Que faire du son multicanal : laisser l'application décider, toujours convertir en stéréo, autoriser jusqu'au 5.1, ou l'envoyer tel quel.

Par défaut : Auto. Téléphone et TV. Clé : `audioTranscodeMode`

### Activer les sous-titres en sourdine {#subtitlesOnMute}

Affiche les sous-titres tant que le son est coupé.

Par défaut : activé. Téléphone et TV. Clé : `subtitlesOnMute`

### Autoriser le redémarrage de la lecture {#subtitlesOnMuteAllowRestart}

Permet au réglage ci-dessus de choisir des sous-titres qui interrompent un instant la lecture. La ligne n'apparaît que si ce réglage est activé.

Par défaut : désactivé. Téléphone et TV. Clé : `subtitlesOnMuteAllowRestart`

### Police des sous-titres {#subtitleFont}

Cinq polices, dont une pour les personnes dyslexiques.

Par défaut : Système. Téléphone et TV. Clé : `subtitleFont`

### Couleur des sous-titres {#subtitleColor}

Blanc, jaune, cyan, vert, magenta ou rouge.

Par défaut : blanc. Téléphone et TV. Clé : `subtitleColor`

### Taille des sous-titres {#subtitleSize}

De 0,1 à 3 fois la taille normale.

Par défaut : 1. Téléphone et TV. Clé : `subtitleSize`

### Marge verticale {#subtitleMarginY}

L'espace entre les sous-titres et le bord de l'image, de -100 à 100.

Par défaut : 25. Téléphone et TV. Clé : `subtitleMarginY`

### Alignement horizontal {#subtitleAlignX}

Gauche, centre ou droite. Indisponible avec ExoPlayer sur Android TV.

Par défaut : centre. Téléphone et TV. Clé : `subtitleAlignX`

### Alignement vertical {#subtitleAlignY}

Haut, centre ou bas.

Par défaut : bas. Téléphone et TV. Clé : `subtitleAlignY`

### Arrière-plan des sous-titres {#subtitleBackground}

Place un fond sombre derrière les sous-titres.

Par défaut : désactivé. Téléphone et TV. Clé : `subtitleBackground`

### Opacité de l'arrière-plan {#subtitleBackgroundOpacity}

L'intensité de ce fond. La ligne n'apparaît que si le fond est activé.

Par défaut : 60 %. Téléphone et TV. Clé : `subtitleBackgroundOpacity`

### Espacement de l'arrière-plan {#subtitleBackgroundPadding}

L'espace entre le texte et le bord du fond. Indisponible avec ExoPlayer sur Android TV.

Par défaut : 8. Téléphone et TV. Clé : `subtitleBackgroundPadding`

### OpenSubtitles {#openSubtitlesApiKey}

Votre propre clé API OpenSubtitles, ou celle que votre serveur donne à tout le monde. L'application s'en sert pour chercher des sous-titres quand le serveur ne peut pas.

Par défaut : vide. Téléphone et TV. Clé : `openSubtitlesApiKey`

## Musique

Dans **Paramètres**, puis **Musique**. Voir [Musique](./music.md).

### Préférer les musiques téléchargées {#preferLocalAudio}

Lit la copie téléchargée d'un morceau quand il y en a une.

Par défaut : activé. Téléphone seulement. Clé : `preferLocalAudio`

### Activer la mise en cache anticipée {#audioLookaheadEnabled}

Charge à l'avance les morceaux suivants de la file.

Par défaut : activé. Téléphone seulement. Clé : `audioLookaheadEnabled`

### Pistes à mettre en cache à l'avance {#audioLookaheadCount}

Combien de morceaux charger à l'avance : 1, 2, 3 ou 5.

Par défaut : 1 morceau. Téléphone seulement. Clé : `audioLookaheadCount`

### Taille max de cache {#audioMaxCacheSizeMB}

La place que peuvent prendre ces morceaux, de 100 Mo à 2 Go. Les plus anciens sont supprimés d'abord.

Par défaut : 500 Mo. Téléphone seulement. Clé : `audioMaxCacheSizeMB`

## Apparence

Dans **Paramètres**, puis **Apparence**.

### Afficher les liens personnalisés {#showCustomMenuLinks}

Ajoute un onglet avec les liens que votre administrateur a mis dans le client web de Jellyfin.

Par défaut : désactivé. Téléphone seulement. Clé : `showCustomMenuLinks`

### Carrousel principal {#showHeroCarousel}

Affiche le grand carrousel en haut de l'accueil.

Par défaut : activé. Téléphone et TV. Clé : `showHeroCarousel`

### Fusionner « Continuer à regarder » et « À suivre » {#mergeNextUpAndContinueWatching}

Réunit les deux rangées de l'accueil en une seule.

Par défaut : désactivé. Téléphone et TV. Clé : `mergeNextUpAndContinueWatching`

### Utiliser les images d'épisode pour « À suivre » et « Continuer à regarder » {#useEpisodeImagesForNextUp}

Affiche dans ces rangées l'image de l'épisode au lieu de celle de la série.

Par défaut : désactivé. Téléphone et TV. Clé : `useEpisodeImagesForNextUp`

### Masquer le bouton de session distante {#hideRemoteSessionButton}

Sur la page d'un titre, masque le bouton qui le lit sur un autre appareil. Seuls les administrateurs ont ce bouton.

Par défaut : désactivé. Téléphone seulement. Clé : `hideRemoteSessionButton`

### Activité en direct {#showDownloadLiveActivity}

Affiche l'avancement d'un téléchargement sur l'écran verrouillé et dans la Dynamic Island.

Par défaut : activé. iPhone et iPad seulement. Clé : `showDownloadLiveActivity`

### Masquer les bibliothèques {#hiddenLibraries}

Les bibliothèques à retirer de l'accueil et de l'onglet **Bibliothèque**.

Par défaut : aucune. Téléphone seulement. Clé : `hiddenLibraries`

## Extensions

Dans **Paramètres**, puis **Extensions**. Voir [Demander des films et des séries](./seerr.md) et [Streamystats, Marlin et les autres extensions](./integrations.md).

### Seerr : URL du serveur {#seerrServerUrl}

L'adresse de votre serveur Seerr.

Par défaut : vide. Téléphone seulement. Clé : `seerrServerUrl`

### Seerr : clé API {#seerrApiKey}

Vous connecte sans mot de passe, avec la clé d'un administrateur de Seerr. Le champ n'apparaît que si la Connexion rapide ne peut pas le faire.

Par défaut : vide. Téléphone seulement. Clé : `seerrApiKey`

### Seerr : connexion automatique {#autoLoginSeerr}

Se connecte à Seerr au démarrage de l'application. La ligne n'apparaît qu'une fois connecté, quand le plugin donne l'adresse de Seerr.

Par défaut : activé. Téléphone seulement. Clé : `autoLoginSeerr`

### Streamystats : URL {#streamyStatsServerUrl}

L'adresse de votre serveur Streamystats.

Par défaut : vide. Téléphone seulement. Clé : `streamyStatsServerUrl`

### Moteur de recherche {#searchEngine}

Ce qui répond à une recherche. **Utiliser pour la recherche**, sur la page de Streamystats, et **Activer la recherche Marlin**, sur la page de Marlin, le changent tous les deux.

Par défaut : Jellyfin. Téléphone seulement. Clé : `searchEngine`

### Recommandations de films {#streamyStatsMovieRecommendations}

Ajoute à l'accueil une rangée de films choisis par Streamystats.

Par défaut : désactivé. Téléphone seulement. Clé : `streamyStatsMovieRecommendations`

### Recommandations de séries {#streamyStatsSeriesRecommendations}

Ajoute à l'accueil une rangée de séries choisies par Streamystats.

Par défaut : désactivé. Téléphone seulement. Clé : `streamyStatsSeriesRecommendations`

### Listes de lecture promues {#streamyStatsPromotedWatchlists}

Affiche sur l'accueil les listes mises en avant dans Streamystats.

Par défaut : désactivé. Téléphone seulement. Clé : `streamyStatsPromotedWatchlists`

### Masquer l'onglet des listes de suivi {#hideWatchlistsTab}

Retire l'onglet que Streamystats ajoute.

Par défaut : désactivé. Téléphone seulement. Clé : `hideWatchlistsTab`

### Marlin : URL {#marlinServerUrl}

L'adresse de votre serveur Marlin.

Par défaut : vide. Téléphone seulement. Clé : `marlinServerUrl`

### KefinTweaks : liste de suivi {#useKefinTweaks}

Ajoute la liste de suivi de KefinTweaks aux filtres d'une bibliothèque.

Par défaut : désactivé. Téléphone seulement. Clé : `useKefinTweaks`

### Récompenses via Wikidata {#wikidataAwardsEnabled}

Affiche les récompenses d'un film ou d'une série sur sa page. L'application interroge Wikidata directement.

Par défaut : activé. Téléphone et TV. Clé : `wikidataAwardsEnabled`

### Rechercher sur OpenSubtitles {#openSubtitlesEnabled}

Permet à l'application de chercher directement sur OpenSubtitles. Rien n'est envoyé tant que l'application n'a pas de clé API.

Par défaut : activé. Téléphone et TV. Clé : `openSubtitlesEnabled`

### Rapports de plantage {#sentryEnabled}

Envoie aux développeurs des rapports de plantage anonymes.

Par défaut : activé. Téléphone et TV. Clé : `sentryEnabled`

## Seulement sur une TV

Dans l'onglet **Réglages** de l'application TV. Voir [Streamyfin sur une TV](./tv.md).

### Délai d'inactivité {#inactivityTimeout}

Vous déconnecte quand la télécommande n'a pas servi depuis un moment, de 1 minute à 24 heures.

Par défaut : désactivé. TV seulement. Clé : `inactivityTimeout`

### Lecteur natif sur Apple TV {#nativeVideoPlayerTV}

Les commandes faites pour l'Apple TV. Désactivez-le pour revenir au lecteur précédent.

Par défaut : activé. Apple TV avec tvOS 26 ou plus récent. Clé : `nativeVideoPlayerTV`

### Lecteur natif sur Android TV {#nativeVideoPlayerAndroidTV}

Les commandes faites pour Android TV, avec MPV ou ExoPlayer.

Par défaut : désactivé. Android TV seulement. Clé : `nativeVideoPlayerAndroidTV`

### Taille d'affichage {#tvTypographyScale}

La taille des textes et des affiches, en quatre crans.

Par défaut : Par défaut. TV seulement. Clé : `tvTypographyScale`

### Arrière-plan d'accueil dynamique {#showHomeBackdrop}

Affiche l'image du titre sélectionné derrière l'accueil. Sans effet quand le grand carrousel est affiché.

Par défaut : activé. TV seulement. Clé : `showHomeBackdrop`

### Afficher l'affiche de la série sur les épisodes {#showSeriesPosterOnEpisode}

Sur la page d'un épisode, affiche l'image de la série.

Par défaut : désactivé. TV seulement. Clé : `showSeriesPosterOnEpisode`

### Musique de thème {#tvThemeMusicEnabled}

Joue le thème musical d'un titre sur sa page, quand le serveur en a un.

Par défaut : activé. TV seulement. Clé : `tvThemeMusicEnabled`

## Réglé en dehors des paramètres

Ceux-ci se changent là où ils s'appliquent, pas dans les **Paramètres**.

### Aspect des bibliothèques {#libraryOptions}

Dans l'onglet **Bibliothèque**, le menu du haut : liste ou rangée, affiche ou couverture, titres et statistiques.

Par défaut : une liste avec couvertures, titres et statistiques. Téléphone seulement. Clé : `libraryOptions`

### Sections du carrousel {#hiddenHomeHeroSections}

Dans le filtre du carrousel de l'accueil, sous **Sections** : ce que vous regardez, la suite, les derniers ajouts.

Par défaut : toutes affichées. Téléphone seulement. Clé : `hiddenHomeHeroSections`

### Médias du carrousel {#hiddenHomeHeroMediaTypes}

Dans le même filtre, sous **Médias** : films, séries.

Par défaut : tous affichés. Téléphone seulement. Clé : `hiddenHomeHeroMediaTypes`
