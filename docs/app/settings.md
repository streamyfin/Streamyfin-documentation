---
title: Settings reference
description: Every setting of the app, screen by screen, with what it does, its value on a new install and the name administrators use for it.
toc_max_heading_level: 2
---

Each entry ends with three things: the value on a new install, the devices where you can change it, and its key.

The key is for administrators. With the [Streamyfin plugin](../plugin/index.md), the person who runs the server can choose the value of a setting for everyone, or lock it. A locked line is grayed out or says **Disabled by admin**.

"Phone" also means tablet. On a TV, all the settings are on one page, in the **Settings** tab.

## Language

On the first page of **Settings**.

### App language {#preferedLanguage}

The language of the menus. It does not change the language of your videos.

Default: the language of the device. Phone and TV. Key: `preferedLanguage`

## Playback and controls

In **Settings**, then **Playback & controls**.

### Video player {#videoPlayer}

On a phone, the controls you see: **Native (recommended)** or **Classic**. On Android TV, what plays the video: **MPV** or **ExoPlayer**. The plugin cannot set this one. For a TV, it can set [Native player on Apple TV](#nativeVideoPlayerTV) and [Native player on Android TV](#nativeVideoPlayerAndroidTV).

Default: Native on iPhone and iPad, Classic on Android, MPV on Android TV. Phone and Android TV. Key: `videoPlayer`

### Forward skip length {#forwardSkipTime}

How far one skip forward goes, from 0 to 60 seconds.

Default: 30 seconds. Phone only. Key: `forwardSkipTime`

### Rewind length {#rewindSkipTime}

How far one skip backward goes, from 0 to 60 seconds.

Default: 10 seconds. Phone only. Key: `rewindSkipTime`

### Horizontal swipe to skip {#enableHorizontalSwipeSkip}

Swipe left or right with the controls hidden to skip. Used by the Classic player.

Default: on. Phone only. Key: `enableHorizontalSwipeSkip`

### Left side brightness control {#enableLeftSideBrightnessSwipe}

Swipe up or down on the left side to change the brightness. Used by the Classic player.

Default: on. Phone only. Key: `enableLeftSideBrightnessSwipe`

### Right side volume control {#enableRightSideVolumeSwipe}

Swipe up or down on the right side to change the volume. Used by the Classic player.

Default: on. Phone only. Key: `enableRightSideVolumeSwipe`

### Hold to change speed {#enableHoldToSpeed}

Press and hold the video to play it faster until you let go.

Default: on. Phone only. Key: `enableHoldToSpeed`

### Hold speed {#holdToSpeedRate}

The speed of that long press, from 0.25x to 3x.

Default: 2x. Phone only. Key: `holdToSpeedRate`

### Pinch to zoom {#enablePinchToZoom}

Spread two fingers to fill the screen. The line only appears with the Native player.

Default: on. Phone only. Key: `enablePinchToZoom`

### Double tap to seek {#enableDoubleTapToSeek}

Double tap one side of the video to skip. The line only appears with the Native player.

Default: off. Phone only. Key: `enableDoubleTapToSeek`

### Hide volume slider {#hideVolumeSlider}

Removes the volume slider from the player.

Default: off. Phone only. Key: `hideVolumeSlider`

### Hide brightness slider {#hideBrightnessSlider}

Removes the brightness slider from the player.

Default: off. Phone only. Key: `hideBrightnessSlider`

### Video orientation {#defaultVideoOrientation}

How the screen turns when a video starts: with the device, or always the same way.

Default: Follow device orientation. Phone only. Key: `defaultVideoOrientation`

### Safe area in controls {#safeAreaInControlsEnabled}

Keeps the buttons away from the notch and the edges of the screen. Used by the Classic player.

Default: on. Phone only. Key: `safeAreaInControlsEnabled`

### Default quality {#defaultBitrate}

The quality a video starts with, from Max down to 250 Kb/s. Below Max, the server may have to convert the video.

Default: Max. Phone only. Key: `defaultBitrate`

### Default playback speed {#defaultPlaybackSpeed}

The speed a video starts with, from 0.25x to 3x. The speed menu of the player changes this setting too.

Default: 1x. Phone only. Key: `defaultPlaybackSpeed`

### Disable haptic feedback {#disableHapticFeedback}

Stops the small vibrations of the app.

Default: off. Phone only. Key: `disableHapticFeedback`

### Ask to resume or start over {#showResumeDialog}

When you play something you had started, asks whether to resume or start over. When it is off, the video resumes.

Default: off. Phone and TV. Key: `showResumeDialog`

### Auto-play next episode {#autoPlayNextEpisode}

Starts the next episode at the end of the current one.

Default: on. Phone only. Key: `autoPlayNextEpisode`

### Max auto-play episode count {#maxAutoPlayEpisodeCount}

How many episodes can follow one another before the app asks if you are still watching, from 1 to 7. **Disabled** removes the limit.

Default: 3. Phone only. Key: `maxAutoPlayEpisodeCount`

## Segments to skip

In **Settings**, then **Playback & controls**, then **Segment skip settings**. Each kind has three choices: **Ask to skip**, **Skip** or **None**. See [Skip intros and credits](./skip-segments.md).

### Skip intro {#skipIntro}

What to do during an intro.

Default: Ask to skip. Phone and TV. Key: `skipIntro`

### Skip outro {#skipOutro}

What to do during the credits.

Default: Ask to skip. Phone and TV. Key: `skipOutro`

### Skip recap {#skipRecap}

What to do during the recap of earlier episodes.

Default: Ask to skip. Phone and TV. Key: `skipRecap`

### Skip commercial {#skipCommercial}

What to do during commercials.

Default: Ask to skip. Phone and TV. Key: `skipCommercial`

### Skip preview {#skipPreview}

What to do during the preview of the next episode.

Default: Ask to skip. Phone and TV. Key: `skipPreview`

## Buffer, video output and Chromecast

At the bottom of **Playback & controls**. Leave these as they are unless a video stutters or does not show.

### Cache mode {#mpvCacheEnabled}

Whether the player loads the video ahead of time.

Default: Auto. Phone and TV. Key: `mpvCacheEnabled`

### Buffer duration {#mpvCacheSeconds}

How much to load ahead, from 5 to 120 seconds.

Default: 10 seconds. Phone and TV. Key: `mpvCacheSeconds`

### Max cache size {#mpvDemuxerMaxBytes}

The memory the video loaded ahead can take, from 50 to 500 MB.

Default: 150 MB, or 75 MB on Android TV. Phone and TV. Key: `mpvDemuxerMaxBytes`

### Max backward cache {#mpvDemuxerMaxBackBytes}

The memory kept for what you have just watched, so that going back is instant, from 25 to 200 MB.

Default: 50 MB, or 30 MB on Android TV. Phone and TV. Key: `mpvDemuxerMaxBackBytes`

### VO driver {#mpvVoDriver}

How MPV draws the video on Android. Try the other choice if the image is wrong. The native players do not use it.

Default: gpu-next. Android and TV. Key: `mpvVoDriver`

### Enable H265 for Chromecast {#enableH265ForChromecast}

Sends H.265 video to the Chromecast without converting it. Only for a Chromecast that can play it. See [Chromecast](./chromecast.md).

Default: off. Phone only. Key: `enableH265ForChromecast`

## Audio and subtitles

In **Settings**, then **Audio & subtitles**. The first six, down to **Set subtitle track from previous item**, are saved in your Jellyfin account: the app takes the values already there, and a change here applies to your other devices. See [Subtitles and audio](./subtitles-and-audio.md).

### Audio language {#defaultAudioLanguage}

The audio language to look for first.

Default: none. Phone and TV. Key: `defaultAudioLanguage`

### Play default audio track {#playDefaultAudioTrack}

Plays the track the file marks as its default, whatever its language.

Default: on. Phone and TV. Key: `playDefaultAudioTrack`

### Set audio track from previous item {#rememberAudioSelections}

Keeps the audio track you pick for the other episodes of the show.

Default: on. Phone and TV. Key: `rememberAudioSelections`

### Subtitle language {#defaultSubtitleLanguage}

The subtitle language to look for first.

Default: none. Phone and TV. Key: `defaultSubtitleLanguage`

### Subtitle mode {#subtitleMode}

When subtitles come on by themselves.

Default: Default. Phone and TV. Key: `subtitleMode`

### Set subtitle track from previous item {#rememberSubtitleSelections}

Keeps the subtitles you pick for the other episodes of the show.

Default: on. Phone and TV. Key: `rememberSubtitleSelections`

### Audio transcoding {#audioTranscodeMode}

What to do with surround sound: let the app decide, always convert to stereo, allow up to 5.1, or send it as it is.

Default: Auto. Phone and TV. Key: `audioTranscodeMode`

### Subtitles when muted {#subtitlesOnMute}

Turns subtitles on while the sound is off.

Default: on. Phone and TV. Key: `subtitlesOnMute`

### Allow restarting playback {#subtitlesOnMuteAllowRestart}

Lets the setting above pick subtitles that interrupt playback for a moment. The line only appears when that setting is on.

Default: off. Phone and TV. Key: `subtitlesOnMuteAllowRestart`

### Subtitle font {#subtitleFont}

Five fonts, one of them for dyslexic readers.

Default: System. Phone and TV. Key: `subtitleFont`

### Subtitle color {#subtitleColor}

White, yellow, cyan, green, magenta or red.

Default: white. Phone and TV. Key: `subtitleColor`

### Subtitle size {#subtitleSize}

From 0.1 to 3 times the normal size.

Default: 1. Phone and TV. Key: `subtitleSize`

### Vertical margin {#subtitleMarginY}

The space between the subtitles and the edge of the picture, from -100 to 100.

Default: 25. Phone and TV. Key: `subtitleMarginY`

### Horizontal alignment {#subtitleAlignX}

Left, center or right. Not available with ExoPlayer on Android TV.

Default: center. Phone and TV. Key: `subtitleAlignX`

### Vertical alignment {#subtitleAlignY}

Top, center or bottom.

Default: bottom. Phone and TV. Key: `subtitleAlignY`

### Subtitle background {#subtitleBackground}

Puts a dark box behind the subtitles.

Default: off. Phone and TV. Key: `subtitleBackground`

### Background opacity {#subtitleBackgroundOpacity}

How dark that box is. The line only appears when the background is on.

Default: 60%. Phone and TV. Key: `subtitleBackgroundOpacity`

### Background padding {#subtitleBackgroundPadding}

The space between the text and the edge of the box. Not available with ExoPlayer on Android TV.

Default: 8. Phone and TV. Key: `subtitleBackgroundPadding`

### OpenSubtitles {#openSubtitlesApiKey}

Your own OpenSubtitles API key, or the one your server gives to everyone. The app uses it to search for subtitles when the server cannot.

Default: empty. Phone and TV. Key: `openSubtitlesApiKey`

## Music

In **Settings**, then **Music**. See [Music](./music.md).

### Prefer downloaded songs {#preferLocalAudio}

Plays the downloaded copy of a song when there is one.

Default: on. Phone only. Key: `preferLocalAudio`

### Enable look-ahead caching {#audioLookaheadEnabled}

Loads the next songs of the queue ahead of time.

Default: on. Phone only. Key: `audioLookaheadEnabled`

### Songs to pre-cache {#audioLookaheadCount}

How many songs to load ahead: 1, 2, 3 or 5.

Default: 1 song. Phone only. Key: `audioLookaheadCount`

### Max cache size {#audioMaxCacheSizeMB}

The space these songs can take, from 100 MB to 2 GB. The oldest ones are removed first.

Default: 500 MB. Phone only. Key: `audioMaxCacheSizeMB`

## Appearance

In **Settings**, then **Appearance**.

### Show custom menu links {#showCustomMenuLinks}

Adds a tab with the links your administrator put in the Jellyfin web client.

Default: off. Phone only. Key: `showCustomMenuLinks`

### Hero carousel {#showHeroCarousel}

Shows the large carousel at the top of the home screen.

Default: on. Phone and TV. Key: `showHeroCarousel`

### Merge Continue watching & Next up {#mergeNextUpAndContinueWatching}

Makes one row of the two on the home screen.

Default: off. Phone and TV. Key: `mergeNextUpAndContinueWatching`

### Use episode images for Next Up & Continue Watching {#useEpisodeImagesForNextUp}

Shows the image of the episode in these rows instead of the image of the series.

Default: off. Phone and TV. Key: `useEpisodeImagesForNextUp`

### Hide remote session button {#hideRemoteSessionButton}

On the page of a title, hides the button that plays it on another device. Only administrators have this button.

Default: off. Phone only. Key: `hideRemoteSessionButton`

### Live Activity {#showDownloadLiveActivity}

Shows the progress of a download on the Lock Screen and in the Dynamic Island.

Default: on. iPhone and iPad only. Key: `showDownloadLiveActivity`

### Hide libraries {#hiddenLibraries}

The libraries to leave out of the home screen and of the **Library** tab.

Default: none. Phone only. Key: `hiddenLibraries`

## Plugins

In **Settings**, then **Plugins**. See [Request movies and shows](./seerr.md) and [Streamystats, Marlin and other add-ons](./integrations.md).

### Seerr: server URL {#seerrServerUrl}

The address of your Seerr server.

Default: empty. Phone only. Key: `seerrServerUrl`

### Seerr: API key {#seerrApiKey}

Signs you in without a password, with the key of a Seerr administrator. The field only appears when Quick Connect cannot do it.

Default: empty. Phone only. Key: `seerrApiKey`

### Seerr: sign in automatically {#autoLoginSeerr}

Signs in to Seerr when the app starts. The line only appears once you are signed in, when the plugin gives the address of Seerr.

Default: on. Phone only. Key: `autoLoginSeerr`

### Streamystats: URL {#streamyStatsServerUrl}

The address of your Streamystats server.

Default: empty. Phone only. Key: `streamyStatsServerUrl`

### Search engine {#searchEngine}

What answers a search. **Use for search**, in the Streamystats page, and **Enable Marlin search**, in the Marlin page, both change it.

Default: Jellyfin. Phone only. Key: `searchEngine`

### Movie recommendations {#streamyStatsMovieRecommendations}

Adds a row of movies picked by Streamystats to the home screen.

Default: off. Phone only. Key: `streamyStatsMovieRecommendations`

### Series recommendations {#streamyStatsSeriesRecommendations}

Adds a row of shows picked by Streamystats to the home screen.

Default: off. Phone only. Key: `streamyStatsSeriesRecommendations`

### Promoted watchlists {#streamyStatsPromotedWatchlists}

Shows the promoted watchlists of Streamystats on the home screen.

Default: off. Phone only. Key: `streamyStatsPromotedWatchlists`

### Hide watchlists tab {#hideWatchlistsTab}

Removes the tab that Streamystats adds.

Default: off. Phone only. Key: `hideWatchlistsTab`

### Marlin: URL {#marlinServerUrl}

The address of your Marlin server.

Default: empty. Phone only. Key: `marlinServerUrl`

### KefinTweaks: watchlist {#useKefinTweaks}

Adds the watchlist of KefinTweaks to the filters of a library.

Default: off. Phone only. Key: `useKefinTweaks`

### Awards from Wikidata {#wikidataAwardsEnabled}

Shows the awards of a movie or a show on its page. The app asks Wikidata directly.

Default: on. Phone and TV. Key: `wikidataAwardsEnabled`

### Search OpenSubtitles {#openSubtitlesEnabled}

Lets the app search OpenSubtitles directly. Nothing is sent while the app has no API key.

Default: on. Phone and TV. Key: `openSubtitlesEnabled`

### Crash reports {#sentryEnabled}

Sends anonymous crash reports to the developers.

Default: on. Phone and TV. Key: `sentryEnabled`

## Only on a TV

In the **Settings** tab of the TV app. See [Streamyfin on a TV](./tv.md).

### Inactivity timeout {#inactivityTimeout}

Signs you out when the remote has not been used for a while, from 1 minute to 24 hours.

Default: off. TV only. Key: `inactivityTimeout`

### Native player on Apple TV {#nativeVideoPlayerTV}

The controls made for Apple TV. Turn it off to go back to the previous player.

Default: on. Apple TV with tvOS 26 or later. Key: `nativeVideoPlayerTV`

### Native player on Android TV {#nativeVideoPlayerAndroidTV}

The controls made for Android TV, with MPV or ExoPlayer.

Default: off. Android TV only. Key: `nativeVideoPlayerAndroidTV`

### Display size {#tvTypographyScale}

The size of the texts and posters, in four steps.

Default: Default. TV only. Key: `tvTypographyScale`

### Dynamic home backdrop {#showHomeBackdrop}

Shows the image of the selected title behind the home screen. It has no effect while the hero carousel is shown.

Default: on. TV only. Key: `showHomeBackdrop`

### Show series poster on episodes {#showSeriesPosterOnEpisode}

On the page of an episode, shows the image of the series.

Default: off. TV only. Key: `showSeriesPosterOnEpisode`

### Theme music {#tvThemeMusicEnabled}

Plays the theme song of a title on its page, when the server has one.

Default: on. TV only. Key: `tvThemeMusicEnabled`

## Set outside the settings

These are changed where they apply, not in **Settings**.

### Look of the libraries {#libraryOptions}

In the **Library** tab, the menu at the top: list or row, poster or cover, titles and stats.

Default: a list with cover images, titles and stats. Phone only. Key: `libraryOptions`

### Groups of the carousel {#hiddenHomeHeroSections}

In the filter of the home carousel, under **Groups**: what you are watching, what comes next, what was just added.

Default: all shown. Phone only. Key: `hiddenHomeHeroSections`

### Media of the carousel {#hiddenHomeHeroMediaTypes}

In the same filter, under **Media**: movies, TV shows.

Default: all shown. Phone only. Key: `hiddenHomeHeroMediaTypes`
