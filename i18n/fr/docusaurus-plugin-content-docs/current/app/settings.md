---
title: Référence des réglages
description: Tous les réglages de l'application, page par page, avec leur rôle, leur valeur à l'installation et le nom que les administrateurs leur donnent.
toc_max_heading_level: 2
---

Sur un téléphone ou une tablette, ouvrez l'onglet **Plus**, puis **Réglages**. Sur une TV, **Réglages** est un onglet. La recherche en haut trouve un réglage par son nom. Une ligne grisée dit pourquoi, souvent un autre réglage à activer d'abord.

Ici, chaque entrée se termine par trois choses : la valeur à l'installation, les appareils où elle se change, et sa clé. « Téléphone » veut aussi dire tablette.

La clé sert aux administrateurs. Avec le [plugin Streamyfin](../plugin/app-settings.md), la personne qui gère le serveur peut choisir la valeur d'un réglage pour tout le monde, ou le verrouiller. Une ligne verrouillée indique **Désactivé par l'administrateur**.

Pour retrouver les valeurs d'origine, ou celles que propose votre administrateur, utilisez **Reset the settings on this page**, en bas d'une page, ou **Reset all settings**, en bas des **Réglages** : ces deux boutons ne sont pas encore traduits. Chaque réglage prend la valeur que donne votre serveur, ou celle de l'application s'il n'en donne pas. Les adresses et les clés que vous avez saisies pour Seerr, Streamystats, Marlin et OpenSubtitles partent aussi : l'application demande d'abord confirmation, et vous devrez peut-être vous reconnecter à Seerr. Ce que votre administrateur a verrouillé, le réglage des rapports de plantage, vos comptes, en-têtes personnalisés, réseau local et téléchargements ne changent pas.

## Lecture

Dans **Réglages**, puis **Lecture**.

### Lecture automatique de l'épisode suivant {#autoPlayNextEpisode}

Lance l'épisode suivant à la fin de l'épisode en cours. Sur une TV, le réglage ne sert qu'avec le lecteur natif.

Par défaut : activé. Téléphone et TV. Clé : `autoPlayNextEpisode`

### Demander « Êtes-vous toujours là ? » {#stillWatchingPreset}

Quand des épisodes se suivent tout seuls depuis un moment, demande si vous êtes toujours là au lieu de lancer le suivant. **Court** demande quand vous regardez depuis 1 heure et que 2 épisodes se sont lancés tout seuls, **Par défaut** 1 heure 30 et 3 épisodes, **Long** 2 heures 30 et 5 épisodes, **Très long** 4 heures et 8 épisodes. Le compte repart de zéro quand vous lancez une vidéo vous-même. Avec le lecteur Classique, la même durée sans toucher l'écran suffit, quel que soit le nombre d'épisodes. **Désactivé** ne demande jamais. Sur une TV, le réglage ne sert qu'avec le lecteur natif.

Par défaut : Par défaut. Téléphone et TV. Clé : `stillWatchingPreset`

### Demander de reprendre ou de recommencer {#showResumeDialog}

Quand vous lancez une vidéo déjà commencée, demande s'il faut reprendre ou recommencer. Désactivé, la vidéo reprend.

Par défaut : désactivé. Téléphone et TV. Clé : `showResumeDialog`

### Confirmer avant d'arrêter la lecture {#confirmBeforeStoppingPlayback}

Demande confirmation avant que la touche Retour de la télécommande ferme le lecteur.

Par défaut : désactivé. TV seulement. Clé : `confirmBeforeStoppingPlayback`

### Durée de saut en avant {#forwardSkipTime}

La durée d'un saut en avant, de 0 à 60 secondes.

Par défaut : 30 secondes. Téléphone seulement. Clé : `forwardSkipTime`

### Durée de retour en arrière {#rewindSkipTime}

La durée d'un saut en arrière, de 0 à 60 secondes.

Par défaut : 10 secondes. Téléphone seulement. Clé : `rewindSkipTime`

### Vitesse de lecture par défaut {#defaultPlaybackSpeed}

La vitesse au démarrage d'une vidéo, de 0.25x à 3x. Le menu de vitesse du lecteur change aussi ce réglage.

Par défaut : 1x. Téléphone seulement. Clé : `defaultPlaybackSpeed`

### Orientation vidéo {#defaultVideoOrientation}

Le sens de l'écran quand une vidéo démarre : celui de l'appareil, ou toujours le même.

Par défaut : Suivre l'orientation de l'appareil. Téléphone seulement. Clé : `defaultVideoOrientation`

### Ne pas attendre cet appareil {#syncPlayIgnoreWait}

Dans un [groupe SyncPlay](./syncplay.md), les autres démarrent et reprennent sans attendre cet appareil. Sur une Apple TV, la ligne n'apparaît qu'à partir de tvOS 26, dont SyncPlay a besoin.

Par défaut : désactivé. Téléphone et TV. Clé : `syncPlayIgnoreWait`

## Gestes et commandes

Dans **Réglages**, puis **Gestes et commandes**.

### Player gestures {#enablePlayerGestures}

Désactive d'un coup tous les gestes ci-dessous : glisser, appui long, pincer, double appui. Un appui simple affiche toujours les commandes.

Par défaut : activé. Téléphone seulement. Clé : `enablePlayerGestures`

### Glisser horizontalement pour avancer ou reculer {#enableHorizontalSwipeSkip}

Glissez vers la gauche ou la droite, commandes masquées, pour faire un saut.

Par défaut : activé. Téléphone seulement. Clé : `enableHorizontalSwipeSkip`

### Contrôle de la luminosité du côté gauche {#enableLeftSideBrightnessSwipe}

Glissez vers le haut ou le bas du côté gauche pour changer la luminosité.

Par défaut : activé. Téléphone seulement. Clé : `enableLeftSideBrightnessSwipe`

### Contrôle du volume du côté droit {#enableRightSideVolumeSwipe}

Glissez vers le haut ou le bas du côté droit pour changer le volume.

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

### Désactiver le retour haptique {#disableHapticFeedback}

Arrête les petites vibrations de l'application.

Par défaut : désactivé. Téléphone seulement. Clé : `disableHapticFeedback`

### Zone de sécurité dans les contrôles {#safeAreaInControlsEnabled}

Éloigne les boutons de l'encoche et des bords de l'écran. La ligne n'apparaît qu'avec le lecteur Classique.

Par défaut : activé. Téléphone seulement. Clé : `safeAreaInControlsEnabled`

## Qualité

Dans **Réglages**, puis **Qualité**. Si Auto choisit une qualité qui ne convient pas à votre connexion, les lignes de **Part du débit mesuré** à **Adapter pendant la lecture** changent sa façon de faire. En dessous, **Débit utilisé par Auto** montre le dernier résultat et **Mesurer maintenant** refait une mesure.

### Qualité par défaut {#defaultBitrate}

La qualité au démarrage d'une vidéo. **Auto** mesure votre connexion et choisit une qualité qui y tient. **Max** ne met aucune limite. Les autres vont de 8 Mb/s à 250 Kb/s, et le serveur peut avoir à convertir la vidéo.

Par défaut : Auto. Téléphone et TV. Clé : `defaultBitrate`

### Ne jamais transcoder en Max {#neverTranscodeAtMax}

En Max, lit toujours le fichier d'origine, même quand l'application ne pense pas pouvoir le lire. Certains fichiers peuvent ne pas être lus. Le plugin 0.71 ne peut pas régler celui-ci.

Par défaut : désactivé. Téléphone et TV. Clé : `neverTranscodeAtMax`

### Part du débit mesuré {#autoBitrateRatio}

La part du débit mesuré qu'Auto peut utiliser, de 50 % à 90 %. Le reste est gardé en réserve si la connexion ralentit.

Par défaut : 70%. Téléphone et TV. Clé : `autoBitrateRatio`

### Mesurer à nouveau après {#autoBitrateTtlMinutes}

Combien de temps Auto garde une mesure avant d'en refaire une, de 15 minutes à 24 heures.

Par défaut : 1 heure. Téléphone et TV. Clé : `autoBitrateTtlMinutes`

### Minimum sur le réseau du serveur {#autoBitrateInNetworkMin}

Le minimum que demande Auto quand vous êtes sur le même réseau que le serveur : aucun, 40, 80, 140 ou 200 Mb/s.

Par défaut : 140 Mb/s. Téléphone et TV. Clé : `autoBitrateInNetworkMin`

### Adapter pendant la lecture {#autoBitrateAdapt}

Permet à Auto de baisser la qualité quand la vidéo se bloque, puis de la remonter dès que la connexion le permet. Cela ne marche que dans le lecteur natif.

Par défaut : activé. Téléphone et TV. Clé : `autoBitrateAdapt`

### Qualité de lecture à distance {#remotePlaybackQuality}

La qualité sur une Chromecast. Chacune de celles que vous avez utilisées a sa ligne, où vous pouvez lui donner une autre qualité. Le serveur peut seulement verrouiller ce réglage, pas proposer une valeur. Voir [Chromecast](./chromecast.md).

Par défaut : Auto. Téléphone seulement. Clé : `remotePlaybackQuality`

### Récepteur Cast {#castReceiverChannel}

La version de Streamyfin qui tourne sur la Chromecast. **Bêta** reçoit chaque changement en premier et peut ne pas fonctionner. Sur iPhone et iPad, le changement s'applique à la prochaine ouverture de l'application. Sur Android, il arrête la diffusion en cours.

Par défaut : Stable. Téléphone seulement. Clé : `castReceiverChannel`

## Audio et sous-titres

Dans **Réglages**, puis **Audio et sous-titres**. Les deux langues, **Lire la piste audio par défaut**, **Mode des sous-titres** et les deux lignes qui finissent par « de l'élément précédent » sont enregistrés dans votre compte Jellyfin : l'application prend les valeurs déjà présentes, et un changement ici vaut pour vos autres appareils. Voir [Sous-titres et audio](./subtitles-and-audio.md).

### Langue audio {#defaultAudioLanguage}

La langue audio à chercher d'abord. Avec Jellyfin 12 ou plus récent, la langue d'origine de la vidéo fait partie des choix.

Par défaut : aucune. Téléphone et TV. Clé : `defaultAudioLanguage`

### Lire la piste audio par défaut {#playDefaultAudioTrack}

Lit la piste que le fichier indique par défaut, quelle que soit sa langue.

Par défaut : activé. Téléphone et TV. Clé : `playDefaultAudioTrack`

### Piste audio de l'élément précédent {#rememberAudioSelections}

Garde la piste audio choisie pour les autres épisodes de la série.

Par défaut : activé. Téléphone et TV. Clé : `rememberAudioSelections`

### Transcodage audio {#audioTranscodeMode}

Que faire du son multicanal : laisser l'application décider, toujours convertir en stéréo, autoriser jusqu'au 5.1, ou l'envoyer tel quel.

Par défaut : Auto. Téléphone et TV. Clé : `audioTranscodeMode`

### Langue des sous-titres {#defaultSubtitleLanguage}

La langue de sous-titres à chercher d'abord.

Par défaut : aucune. Téléphone et TV. Clé : `defaultSubtitleLanguage`

### Mode des sous-titres {#subtitleMode}

Quand les sous-titres s'affichent tout seuls.

Par défaut : Par défaut. Téléphone et TV. Clé : `subtitleMode`

### Piste de sous-titres de l'élément précédent {#rememberSubtitleSelections}

Garde les sous-titres choisis pour les autres épisodes de la série.

Par défaut : activé. Téléphone et TV. Clé : `rememberSubtitleSelections`

### Activer les sous-titres en sourdine {#subtitlesOnMute}

Affiche les sous-titres tant que le son est coupé.

Par défaut : activé. Téléphone et TV. Clé : `subtitlesOnMute`

### Autoriser le redémarrage de la lecture {#subtitlesOnMuteAllowRestart}

Permet au réglage ci-dessus de choisir des sous-titres qui interrompent un instant la lecture.

Par défaut : désactivé. Téléphone et TV. Clé : `subtitlesOnMuteAllowRestart`

### Taille des sous-titres {#subtitleSize}

De 0,1 à 3 fois la taille normale.

Par défaut : 1. Téléphone et TV. Clé : `subtitleSize`

### Marge verticale {#subtitleMarginY}

L'espace entre les sous-titres et le bord de l'image, de -100 à 100.

Par défaut : 25. Téléphone et TV. Clé : `subtitleMarginY`

### Alignement horizontal {#subtitleAlignX}

Gauche, centre ou droite. La ligne n'apparaît pas avec ExoPlayer sur Android TV.

Par défaut : centre. Téléphone et TV. Clé : `subtitleAlignX`

### Alignement vertical {#subtitleAlignY}

Haut, centre ou bas.

Par défaut : bas. Téléphone et TV. Clé : `subtitleAlignY`

### Police des sous-titres {#subtitleFont}

Cinq polices, dont une pour les personnes dyslexiques.

Par défaut : Système. Téléphone et TV. Clé : `subtitleFont`

### Couleur des sous-titres {#subtitleColor}

Blanc, jaune, cyan, vert, magenta ou rouge.

Par défaut : blanc. Téléphone et TV. Clé : `subtitleColor`

### Arrière-plan des sous-titres {#subtitleBackground}

Place un fond sombre derrière les sous-titres.

Par défaut : désactivé. Téléphone et TV. Clé : `subtitleBackground`

### Opacité de l'arrière-plan {#subtitleBackgroundOpacity}

L'intensité de ce fond.

Par défaut : 60 %. Téléphone et TV. Clé : `subtitleBackgroundOpacity`

### Espacement de l'arrière-plan {#subtitleBackgroundPadding}

L'espace entre le texte et le bord du fond. La ligne n'apparaît pas avec ExoPlayer sur Android TV.

Par défaut : 8. Téléphone et TV. Clé : `subtitleBackgroundPadding`

### Rechercher sur OpenSubtitles {#openSubtitlesEnabled}

Permet à l'application de chercher directement sur OpenSubtitles. Rien n'est envoyé tant que l'application n'a pas de clé API.

Par défaut : activé. Téléphone et TV. Clé : `openSubtitlesEnabled`

### OpenSubtitles : clé API {#openSubtitlesApiKey}

Votre propre clé API OpenSubtitles, ou celle que votre serveur donne à tout le monde. L'application s'en sert pour chercher des sous-titres quand le serveur ne peut pas.

Par défaut : vide. Téléphone et TV. Clé : `openSubtitlesApiKey`

## Saut des segments

Dans **Réglages**, puis **Saut des segments**. Chaque type a trois choix : **Demander avant de passer**, **Passer** ou **Aucune**. Voir [Passer les intros et les génériques](./skip-segments.md).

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

## Musique

Dans **Réglages**, puis **Musique**. Voir [Musique](./music.md).

### Préférer les musiques téléchargées {#preferLocalAudio}

Lit la copie téléchargée d'un morceau quand il y en a une.

Par défaut : activé. Téléphone seulement. Clé : `preferLocalAudio`

### Normalisation du volume {#musicNormalizationMode}

Lit les morceaux à un volume proche. **Piste** harmonise chaque morceau, **Album** garde les écarts à l'intérieur d'un album. Le serveur doit avoir mesuré le volume de votre musique.

Par défaut : Désactivée. Téléphone seulement. Clé : `musicNormalizationMode`

### Activer la mise en cache anticipée {#audioLookaheadEnabled}

Charge à l'avance les morceaux suivants de la file.

Par défaut : activé. Téléphone seulement. Clé : `audioLookaheadEnabled`

### Pistes à mettre en cache à l'avance {#audioLookaheadCount}

Combien de morceaux charger à l'avance : 1, 2, 3 ou 5.

Par défaut : 1 morceau. Téléphone seulement. Clé : `audioLookaheadCount`

### Musique : taille max de cache {#audioMaxCacheSizeMB}

La place que peuvent prendre ces morceaux, de 100 Mo à 2 Go. Les plus anciens sont supprimés d'abord.

Par défaut : 500 Mo. Téléphone seulement. Clé : `audioMaxCacheSizeMB`

## Livres audio

Dans **Réglages**, puis **Livres audio**. Voir [Livres audio](./audiobooks.md) pour le lecteur.

### Saut en arrière {#audiobookSkipBackSeconds}

La durée du saut en arrière, de 5 à 60 secondes. L'écran de verrouillage et le casque la suivent.

Par défaut : 15 secondes. Téléphone seulement. Clé : `audiobookSkipBackSeconds`

### Saut en avant {#audiobookSkipForwardSeconds}

La même chose pour le saut en avant.

Par défaut : 30 secondes. Téléphone seulement. Clé : `audiobookSkipForwardSeconds`

### Livres audio : vitesse de lecture {#audiobookPlaybackRate}

La vitesse de lecture des livres, de 0.5x à 3x. Le lecteur la change aussi.

Par défaut : 1x. Téléphone seulement. Clé : `audiobookPlaybackRate`

### Reculer à la reprise {#audiobookAutoRewind}

Revient un peu en arrière à la reprise : 5 secondes après une pause de 1 minute, 15 après 10 minutes, 30 après 1 heure.

Par défaut : activé. Téléphone seulement. Clé : `audiobookAutoRewind`

### Mettre en cache la partie suivante {#audiobookCacheNextPart}

Quand un livre est en plusieurs fichiers, charge le suivant à l'avance.

Par défaut : activé. Téléphone seulement. Clé : `audiobookCacheNextPart`

## Accueil

Dans **Réglages**, puis **Accueil**.

### Carrousel principal {#showHeroCarousel}

Affiche le grand carrousel en haut de l'accueil.

Par défaut : activé. Téléphone et TV. Clé : `showHeroCarousel`

### Masquer des sections du carrousel principal {#hiddenHomeHeroSections}

Ce qui ne doit pas apparaître dans le carrousel : **Continuer à regarder**, **À suivre** ou **Ajoutés récemment**.

Par défaut : aucune. Téléphone seulement. Clé : `hiddenHomeHeroSections`

### Masquer des médias du carrousel principal {#hiddenHomeHeroMediaTypes}

La même chose pour les **Films** ou les **Séries**.

Par défaut : aucun. Téléphone seulement. Clé : `hiddenHomeHeroMediaTypes`

### Fusionner « Continuer à regarder » et « À suivre » {#mergeNextUpAndContinueWatching}

Réunit les deux rangées de l'accueil en une seule.

Par défaut : désactivé. Téléphone et TV. Clé : `mergeNextUpAndContinueWatching`

### Utiliser les images d'épisode pour « À suivre » et « Continuer à regarder » {#useEpisodeImagesForNextUp}

Affiche dans ces rangées l'image de l'épisode au lieu de celle de la série.

Par défaut : désactivé. Téléphone et TV. Clé : `useEpisodeImagesForNextUp`

### Épisodes à venir sur l'accueil {#showUpcomingOnHome}

Ajoute une rangée avec les épisodes bientôt diffusés dans vos bibliothèques de séries.

Par défaut : désactivé. Téléphone et TV. Clé : `showUpcomingOnHome`

### Arrière-plan d'accueil dynamique {#showHomeBackdrop}

Affiche l'image du titre sélectionné derrière l'accueil. Sans effet quand le grand carrousel est affiché.

Par défaut : activé. TV seulement. Clé : `showHomeBackdrop`

## Interface

Dans **Réglages**, puis **Interface**.

### Langue de l'application {#preferedLanguage}

La langue des menus. Elle ne change pas celle de vos vidéos.

Par défaut : la langue de l'appareil. Téléphone et TV. Clé : `preferedLanguage`

### Masquer les bibliothèques {#hiddenLibraries}

Les bibliothèques à retirer de l'accueil et de l'onglet **Bibliothèque**.

Par défaut : aucune. Téléphone et TV. Clé : `hiddenLibraries`

### Library in the tab bar {#tabBarLibrary}

Donne à une bibliothèque, comme votre musique ou vos livres audio, son propre onglet en bas de l'écran. Le plugin 0.71 ne peut pas régler celui-ci.

Par défaut : aucune. Téléphone seulement. Clé : `tabBarLibrary`

### Masquer l'onglet des listes de suivi {#hideWatchlistsTab}

Retire les listes de suivi de Streamystats de l'onglet **Plus** et des pages des titres. Sur une TV, retire leur onglet. Il faut l'adresse de Streamystats.

Par défaut : désactivé. Téléphone et TV. Clé : `hideWatchlistsTab`

### Afficher les liens personnalisés {#showCustomMenuLinks}

Ajoute à l'onglet **Plus** les liens que votre administrateur a mis dans le client web de Jellyfin.

Par défaut : désactivé. Téléphone seulement. Clé : `showCustomMenuLinks`

### Masquer le bouton de session distante {#hideRemoteSessionButton}

Sur la page d'un titre, masque le bouton qui le lit sur un autre appareil. Seuls les administrateurs ont ce bouton.

Par défaut : désactivé. Téléphone seulement. Clé : `hideRemoteSessionButton`

### Taille d'affichage {#tvTypographyScale}

La taille des textes et des affiches, en quatre crans.

Par défaut : Par défaut. TV seulement. Clé : `tvTypographyScale`

### Afficher l'affiche de la série sur les épisodes {#showSeriesPosterOnEpisode}

Sur la page d'un épisode, affiche l'image de la série.

Par défaut : désactivé. TV seulement. Clé : `showSeriesPosterOnEpisode`

### Musique de thème {#tvThemeMusicEnabled}

Joue le thème musical d'un titre sur sa page, quand le serveur en a un.

Par défaut : activé. TV seulement. Clé : `tvThemeMusicEnabled`

## Téléchargements

Dans **Réglages**, puis **Téléchargements**.

### Activité en direct {#showDownloadLiveActivity}

Affiche l'avancement d'un téléchargement sur l'écran verrouillé et dans la Dynamic Island.

Par défaut : activé. iPhone et iPad seulement. Clé : `showDownloadLiveActivity`

## Intégrations

Dans **Réglages**, puis **Intégrations**. Voir [Demander des films et des séries](./seerr.md) et [Streamystats, Marlin et les autres extensions](./integrations.md).

### Seerr : URL du serveur {#seerrServerUrl}

L'adresse de votre serveur Seerr.

Par défaut : vide. Téléphone seulement. Clé : `seerrServerUrl` (`jellyseerrServerUrl` dans le plugin)

### Seerr : clé API {#seerrApiKey}

Vous connecte sans mot de passe, avec la clé d'un administrateur de Seerr. Le champ n'apparaît que si la Connexion rapide ne peut pas le faire.

Par défaut : vide. Téléphone seulement. Clé : `seerrApiKey` (`jellyseerrApiKey` dans le plugin)

### Seerr : connexion automatique {#autoLoginSeerr}

Se connecte à Seerr au démarrage de l'application et quand vous vous connectez à Jellyfin. La ligne n'apparaît qu'une fois connecté, quand le plugin donne l'adresse de Seerr.

Par défaut : activé. Téléphone seulement. Clé : `autoLoginSeerr` (`autoLoginJellyseerr` dans le plugin)

### Streamystats : URL {#streamyStatsServerUrl}

L'adresse de votre serveur Streamystats.

Par défaut : vide. Téléphone et TV. Clé : `streamyStatsServerUrl`

### Recommandations de films {#streamyStatsMovieRecommendations}

Ajoute à l'accueil une rangée de films choisis par Streamystats. Il faut l'adresse de Streamystats.

Par défaut : désactivé. Téléphone et TV. Clé : `streamyStatsMovieRecommendations`

### Recommandations de séries {#streamyStatsSeriesRecommendations}

Ajoute à l'accueil une rangée de séries choisies par Streamystats. Il faut l'adresse de Streamystats.

Par défaut : désactivé. Téléphone et TV. Clé : `streamyStatsSeriesRecommendations`

### Listes de suivi promues {#streamyStatsPromotedWatchlists}

Affiche sur l'accueil les listes mises en avant dans Streamystats. Il faut l'adresse de Streamystats.

Par défaut : désactivé. Téléphone et TV. Clé : `streamyStatsPromotedWatchlists`

### Marlin : URL {#marlinServerUrl}

L'adresse de votre serveur Marlin.

Par défaut : vide. Téléphone et TV. Clé : `marlinServerUrl`

### Moteur de recherche {#searchEngine}

Ce qui répond à une recherche : Jellyfin, Marlin ou Streamystats. Les deux derniers ne se choisissent qu'une fois leur adresse remplie.

Par défaut : Jellyfin. Téléphone et TV. Clé : `searchEngine`

### KefinTweaks : liste de suivi {#useKefinTweaks}

Ajoute la liste de suivi de KefinTweaks aux filtres d'une bibliothèque.

Par défaut : désactivé. Téléphone et TV. Clé : `useKefinTweaks`

### Récompenses via Wikidata {#wikidataAwardsEnabled}

Affiche les récompenses d'un film ou d'une série sur sa page. L'application interroge Wikidata directement.

Par défaut : activé. Téléphone et TV. Clé : `wikidataAwardsEnabled`

## Lecteur vidéo

Dans **Réglages**, puis **Lecteur vidéo**. Laissez le tampon et la sortie vidéo tels quels, sauf si une vidéo saccade ou ne s'affiche pas. Leurs lignes n'apparaissent pas avec ExoPlayer sur Android TV.

### Lecteur vidéo {#videoPlayer}

Sur un téléphone, les commandes affichées : **Natif (recommandé)** ou **Classique**. Sur Android TV, la ligne s'appelle **Moteur de lecture** et choisit ce qui lit la vidéo : **MPV** ou **ExoPlayer**. Le plugin ne peut pas régler celui-ci : chaque appareil choisit son lecteur.

Par défaut : Natif sur iPhone et iPad, Classique sur Android, MPV sur Android TV. Téléphone et Android TV. Clé : `videoPlayer`

### Lecteur natif sur Apple TV {#nativeVideoPlayerTV}

Les commandes faites pour l'Apple TV. Désactivez-le pour revenir au lecteur précédent. Il faut tvOS 26 ou plus récent.

Par défaut : activé. Apple TV seulement. Clé : `nativeVideoPlayerTV`

### Lecteur natif sur Android TV {#nativeVideoPlayerAndroidTV}

Les commandes faites pour Android TV, avec MPV ou ExoPlayer. L'application le dit expérimental.

Par défaut : désactivé. Android TV seulement. Clé : `nativeVideoPlayerAndroidTV`

### Adapter la fréquence de l'écran {#matchRefreshRate}

Règle le téléviseur sur une fréquence adaptée à la vidéo, pour des mouvements plus fluides. L'écran devient noir un instant au changement. La ligne n'apparaît qu'avec le lecteur natif.

Par défaut : désactivé. Android TV seulement. Clé : `matchRefreshRate`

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

La mémoire gardée pour ce que vous venez de regarder, pour revenir en arrière sans attendre, de 25 à 200 Mo.

Par défaut : 50 Mo, ou 30 Mo sur Android TV. Téléphone et TV. Clé : `mpvDemuxerMaxBackBytes`

### Pilote VO {#mpvVoDriver}

La façon dont MPV dessine la vidéo. Essayez l'autre choix si l'image est mauvaise.

Par défaut : gpu-next. Android et Android TV. Clé : `mpvVoDriver`

## Journaux et diagnostic

Dans **Réglages**, puis **Journaux et diagnostic**.

### Rapports de plantage {#sentryEnabled}

Envoie aux développeurs des rapports de plantage anonymes. Le serveur peut seulement verrouiller ce réglage, pas proposer une valeur.

Par défaut : activé. Téléphone et TV. Clé : `sentryEnabled`

## Compte

Sur une TV, dans **Réglages**, la première ligne, avec votre nom.

### Délai d'inactivité {#inactivityTimeout}

Vous déconnecte quand la télécommande n'a pas servi depuis un moment, de 1 minute à 24 heures.

Par défaut : désactivé. TV seulement. Clé : `inactivityTimeout`

## Réglé en dehors des paramètres

Celui-ci se change là où il s'applique.

### Aspect des bibliothèques {#libraryOptions}

Dans l'onglet **Bibliothèque**, le menu du haut : liste ou rangée, affiche ou couverture, titres et statistiques.

Par défaut : une liste avec couvertures, titres et statistiques. Téléphone seulement. Clé : `libraryOptions`
