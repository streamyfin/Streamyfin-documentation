---
title: Settings reference
description: Every setting of the app, page by page, with what it does, its value on a new install and the name administrators use for it.
toc_max_heading_level: 2
---

On a phone or a tablet, open the **More** tab, then **Settings**. On a TV, **Settings** is a tab. The search at the top finds a setting by its name. A line that is grayed out says why, often another setting to turn on first.

Each entry here ends with three things: the value on a new install, the devices where you can change it, and its key. "Phone" also means tablet.

The key is for administrators. With the [Streamyfin plugin](../plugin/app-settings.md), the person who runs the server can choose the value of a setting for everyone, or lock it. A locked line says **Disabled by admin**.

To go back to the original values, or to the ones your administrator suggests, use **Reset the settings on this page**, at the bottom of a page, or **Reset all settings**, at the bottom of **Settings**. Each setting takes the value your server gives, or the one of the app when it gives none. The addresses and keys you typed for Seerr, Streamystats, Marlin and OpenSubtitles go too: the app asks first, and you may have to sign in to Seerr again. What your administrator locked, the crash reports setting, your accounts, custom headers, local network and downloads stay as they are.

## Playback

In **Settings**, then **Playback**.

### Auto-play next episode {#autoPlayNextEpisode}

Starts the next episode at the end of the current one. On a TV, the setting only works with the native player.

Default: on. Phone and TV. Key: `autoPlayNextEpisode`

### Ask "Are you still watching?" {#stillWatchingPreset}

When episodes have followed one another by themselves for a while, asks if you are still there instead of starting the next one. **Short** asks once you have watched for 1 hour and 2 episodes have started by themselves, **Default** 1 hour 30 and 3 episodes, **Long** 2 hours 30 and 5 episodes, **Very long** 4 hours and 8 episodes. The count starts over when you start a video yourself. With the Classic player, the same time without touching the screen is enough, whatever the number of episodes. **Disabled** never asks. On a TV, the setting only works with the native player.

Default: Default. Phone and TV. Key: `stillWatchingPreset`

### Ask to resume or start over {#showResumeDialog}

When you play something you had started, asks whether to resume or start over. When it is off, the video resumes.

Default: off. Phone and TV. Key: `showResumeDialog`

### Confirm before stopping playback {#confirmBeforeStoppingPlayback}

Asks before the Back button of the remote closes the player.

Default: off. TV only. Key: `confirmBeforeStoppingPlayback`

### Forward skip length {#forwardSkipTime}

How far one skip forward goes, from 0 to 60 seconds.

Default: 30 seconds. Phone only. Key: `forwardSkipTime`

### Rewind length {#rewindSkipTime}

How far one skip backward goes, from 0 to 60 seconds.

Default: 10 seconds. Phone only. Key: `rewindSkipTime`

### Default playback speed {#defaultPlaybackSpeed}

The speed a video starts with, from 0.25x to 3x. The speed menu of the player changes this setting too.

Default: 1x. Phone only. Key: `defaultPlaybackSpeed`

### Video orientation {#defaultVideoOrientation}

How the screen turns when a video starts: with the device, or always the same way.

Default: Follow device orientation. Phone only. Key: `defaultVideoOrientation`

### Don't wait for this device {#syncPlayIgnoreWait}

In a [SyncPlay group](./syncplay.md), the others start and resume without waiting for this device. On an Apple TV, the line only appears from tvOS 26, which SyncPlay needs.

Default: off. Phone and TV. Key: `syncPlayIgnoreWait`

## Gestures and controls

In **Settings**, then **Gestures and controls**.

### Player gestures {#enablePlayerGestures}

Turns off every swipe, hold, pinch and double tap below at once. A tap still shows the controls.

Default: on. Phone only. Key: `enablePlayerGestures`

### Horizontal swipe to skip {#enableHorizontalSwipeSkip}

Swipe left or right with the controls hidden to skip.

Default: on. Phone only. Key: `enableHorizontalSwipeSkip`

### Left side brightness control {#enableLeftSideBrightnessSwipe}

Swipe up or down on the left side to change the brightness.

Default: on. Phone only. Key: `enableLeftSideBrightnessSwipe`

### Right side volume control {#enableRightSideVolumeSwipe}

Swipe up or down on the right side to change the volume.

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

### Disable haptic feedback {#disableHapticFeedback}

Stops the small vibrations of the app.

Default: off. Phone only. Key: `disableHapticFeedback`

### Safe area in controls {#safeAreaInControlsEnabled}

Keeps the buttons away from the notch and the edges of the screen. The line only appears with the Classic player.

Default: on. Phone only. Key: `safeAreaInControlsEnabled`

## Quality

In **Settings**, then **Quality**. If Auto picks a quality that does not suit your connection, the lines from **Share of the measured speed** to **Adapt during playback** change how it works. Under them, **Auto streams at** shows the last result and **Measure now** takes a new one.

### Default quality {#defaultBitrate}

The quality a video starts with. **Auto** measures your connection and picks a quality that fits. **Max** sets no limit. The others go from 8 Mb/s down to 250 Kb/s, and the server may have to convert the video.

Default: Auto. Phone and TV. Key: `defaultBitrate`

### Never transcode at Max {#neverTranscodeAtMax}

At Max, always plays the original file, even when the app does not expect to be able to read it. Some files may not play. The plugin 0.71 cannot set this one.

Default: off. Phone and TV. Key: `neverTranscodeAtMax`

### Share of the measured speed {#autoBitrateRatio}

How much of the measured speed Auto may use, from 50% to 90%. The rest is kept in case the connection slows down.

Default: 70%. Phone and TV. Key: `autoBitrateRatio`

### Measure again after {#autoBitrateTtlMinutes}

How long Auto uses a measure before it takes a new one, from 15 minutes to 24 hours.

Default: 1 hour. Phone and TV. Key: `autoBitrateTtlMinutes`

### Minimum in the server's network {#autoBitrateInNetworkMin}

The least Auto asks for when you are on the same network as the server: none, 40, 80, 140 or 200 Mb/s.

Default: 140 Mb/s. Phone and TV. Key: `autoBitrateInNetworkMin`

### Adapt during playback {#autoBitrateAdapt}

Lets Auto lower the quality when the video stalls, and raise it again once the connection allows. This only works in the native player.

Default: on. Phone and TV. Key: `autoBitrateAdapt`

### Remote playback quality {#remotePlaybackQuality}

The quality on a Chromecast. Each one you have used gets its own line, where you can give it another quality. The server can only lock this one, not suggest a value. See [Chromecast](./chromecast.md).

Default: Auto. Phone only. Key: `remotePlaybackQuality`

### Cast receiver {#castReceiverChannel}

The version of Streamyfin that runs on the Chromecast. **Beta** gets every change first and can break. On an iPhone or iPad, the change applies the next time you open the app. On Android, it ends the cast in progress.

Default: Stable. Phone only. Key: `castReceiverChannel`

## Audio & subtitles

In **Settings**, then **Audio & subtitles**. Both languages, **Play default audio track**, **Subtitle mode** and the two lines that end in "from previous item" are saved in your Jellyfin account: the app takes the values already there, and a change here applies to your other devices. See [Subtitles and audio](./subtitles-and-audio.md).

### Audio language {#defaultAudioLanguage}

The audio language to look for first. With Jellyfin 12 or later, the original language of the video is one of the choices.

Default: none. Phone and TV. Key: `defaultAudioLanguage`

### Play default audio track {#playDefaultAudioTrack}

Plays the track the file marks as its default, whatever its language.

Default: on. Phone and TV. Key: `playDefaultAudioTrack`

### Set audio track from previous item {#rememberAudioSelections}

Keeps the audio track you pick for the other episodes of the show.

Default: on. Phone and TV. Key: `rememberAudioSelections`

### Audio transcoding {#audioTranscodeMode}

What to do with surround sound: let the app decide, always convert to stereo, allow up to 5.1, or send it as it is.

Default: Auto. Phone and TV. Key: `audioTranscodeMode`

### Subtitle language {#defaultSubtitleLanguage}

The subtitle language to look for first.

Default: none. Phone and TV. Key: `defaultSubtitleLanguage`

### Subtitle mode {#subtitleMode}

When subtitles come on by themselves.

Default: Default. Phone and TV. Key: `subtitleMode`

### Set subtitle track from previous item {#rememberSubtitleSelections}

Keeps the subtitles you pick for the other episodes of the show.

Default: on. Phone and TV. Key: `rememberSubtitleSelections`

### Subtitles when muted {#subtitlesOnMute}

Turns subtitles on while the sound is off.

Default: on. Phone and TV. Key: `subtitlesOnMute`

### Allow restarting playback {#subtitlesOnMuteAllowRestart}

Lets the setting above pick subtitles that interrupt playback for a moment.

Default: off. Phone and TV. Key: `subtitlesOnMuteAllowRestart`

### Subtitle size {#subtitleSize}

From 0.1 to 3 times the normal size.

Default: 1. Phone and TV. Key: `subtitleSize`

### Vertical margin {#subtitleMarginY}

The space between the subtitles and the edge of the picture, from -100 to 100.

Default: 25. Phone and TV. Key: `subtitleMarginY`

### Horizontal alignment {#subtitleAlignX}

Left, center or right. The line does not appear with ExoPlayer on Android TV.

Default: center. Phone and TV. Key: `subtitleAlignX`

### Vertical alignment {#subtitleAlignY}

Top, center or bottom.

Default: bottom. Phone and TV. Key: `subtitleAlignY`

### Subtitle font {#subtitleFont}

Five fonts, one of them for dyslexic readers.

Default: System. Phone and TV. Key: `subtitleFont`

### Subtitle color {#subtitleColor}

White, yellow, cyan, green, magenta or red.

Default: white. Phone and TV. Key: `subtitleColor`

### Subtitle background {#subtitleBackground}

Puts a dark box behind the subtitles.

Default: off. Phone and TV. Key: `subtitleBackground`

### Background opacity {#subtitleBackgroundOpacity}

How dark that box is.

Default: 60%. Phone and TV. Key: `subtitleBackgroundOpacity`

### Background padding {#subtitleBackgroundPadding}

The space between the text and the edge of the box. The line does not appear with ExoPlayer on Android TV.

Default: 8. Phone and TV. Key: `subtitleBackgroundPadding`

### Search OpenSubtitles {#openSubtitlesEnabled}

Lets the app search OpenSubtitles directly. Nothing is sent while the app has no API key.

Default: on. Phone and TV. Key: `openSubtitlesEnabled`

### OpenSubtitles: API key {#openSubtitlesApiKey}

Your own OpenSubtitles API key, or the one your server gives to everyone. The app uses it to search for subtitles when the server cannot.

Default: empty. Phone and TV. Key: `openSubtitlesApiKey`

## Segment skip

In **Settings**, then **Segment skip**. Each kind has three choices: **Ask to skip**, **Skip** or **None**. See [Skip intros and credits](./skip-segments.md).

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

## Music

In **Settings**, then **Music**. See [Music](./music.md).

### Prefer downloaded songs {#preferLocalAudio}

Plays the downloaded copy of a song when there is one.

Default: on. Phone only. Key: `preferLocalAudio`

### Volume normalization {#musicNormalizationMode}

Plays songs at a similar loudness. **Track** evens out every song, **Album** keeps the differences inside an album. The server must have measured the loudness of your music.

Default: Off. Phone only. Key: `musicNormalizationMode`

### Enable look-ahead caching {#audioLookaheadEnabled}

Loads the next songs of the queue ahead of time.

Default: on. Phone only. Key: `audioLookaheadEnabled`

### Songs to pre-cache {#audioLookaheadCount}

How many songs to load ahead: 1, 2, 3 or 5.

Default: 1 song. Phone only. Key: `audioLookaheadCount`

### Music: max cache size {#audioMaxCacheSizeMB}

The space these songs can take, from 100 MB to 2 GB. The oldest ones are removed first.

Default: 500 MB. Phone only. Key: `audioMaxCacheSizeMB`

## Audiobooks

In **Settings**, then **Audiobooks**. See [Audiobooks](./audiobooks.md) for the player.

### Skip back {#audiobookSkipBackSeconds}

How far the back button goes, from 5 to 60 seconds. The lock screen and headphones follow it.

Default: 15 seconds. Phone only. Key: `audiobookSkipBackSeconds`

### Skip forward {#audiobookSkipForwardSeconds}

The same for the forward button.

Default: 30 seconds. Phone only. Key: `audiobookSkipForwardSeconds`

### Audiobooks: playback speed {#audiobookPlaybackRate}

The speed books play at, from 0.5x to 3x. The player changes it too.

Default: 1x. Phone only. Key: `audiobookPlaybackRate`

### Rewind on resume {#audiobookAutoRewind}

Goes back a little when you resume: 5 seconds after a pause of 1 minute, 15 after 10 minutes, 30 after 1 hour.

Default: on. Phone only. Key: `audiobookAutoRewind`

### Cache the next part {#audiobookCacheNextPart}

When a book is in several files, loads the next one ahead of time.

Default: on. Phone only. Key: `audiobookCacheNextPart`

## Home

In **Settings**, then **Home**.

### Hero carousel {#showHeroCarousel}

Shows the large carousel at the top of the home screen.

Default: on. Phone and TV. Key: `showHeroCarousel`

### Hide sections in the hero carousel {#hiddenHomeHeroSections}

What to leave out of the carousel: **Continue watching**, **Next up** or **Recently added**.

Default: none. Phone only. Key: `hiddenHomeHeroSections`

### Hide media in the hero carousel {#hiddenHomeHeroMediaTypes}

The same for **Movies** or **TV shows**.

Default: none. Phone only. Key: `hiddenHomeHeroMediaTypes`

### Merge Continue watching & Next up {#mergeNextUpAndContinueWatching}

Makes one row of the two on the home screen.

Default: off. Phone and TV. Key: `mergeNextUpAndContinueWatching`

### Use episode images for Next Up & Continue Watching {#useEpisodeImagesForNextUp}

Shows the image of the episode in these rows instead of the image of the series.

Default: off. Phone and TV. Key: `useEpisodeImagesForNextUp`

### Upcoming episodes on home {#showUpcomingOnHome}

Adds a row with the episodes about to air in your TV libraries.

Default: off. Phone and TV. Key: `showUpcomingOnHome`

### Dynamic home backdrop {#showHomeBackdrop}

Shows the image of the selected title behind the home screen. It has no effect while the hero carousel is shown.

Default: on. TV only. Key: `showHomeBackdrop`

## Interface

In **Settings**, then **Interface**.

### App language {#preferedLanguage}

The language of the menus. It does not change the language of your videos.

Default: the language of the device. Phone and TV. Key: `preferedLanguage`

### Hide libraries {#hiddenLibraries}

The libraries to leave out of the home screen and of the **Library** tab.

Default: none. Phone and TV. Key: `hiddenLibraries`

### Library in the tab bar {#tabBarLibrary}

Gives one library, such as your music or your audiobooks, its own tab at the bottom of the screen. The plugin 0.71 cannot set this one.

Default: none. Phone only. Key: `tabBarLibrary`

### Hide watchlists {#hideWatchlistsTab}

Removes the watchlists of Streamystats from the **More** tab and from the pages of titles. On a TV, removes their tab. It needs the address of Streamystats.

Default: off. Phone and TV. Key: `hideWatchlistsTab`

### Show custom menu links {#showCustomMenuLinks}

Adds to the **More** tab the links your administrator put in the Jellyfin web client.

Default: off. Phone only. Key: `showCustomMenuLinks`

### Hide remote session button {#hideRemoteSessionButton}

On the page of a title, hides the button that plays it on another device. Only administrators have this button.

Default: off. Phone only. Key: `hideRemoteSessionButton`

### Display size {#tvTypographyScale}

The size of the texts and posters, in four steps.

Default: Default. TV only. Key: `tvTypographyScale`

### Show series poster on episodes {#showSeriesPosterOnEpisode}

On the page of an episode, shows the image of the series.

Default: off. TV only. Key: `showSeriesPosterOnEpisode`

### Theme music {#tvThemeMusicEnabled}

Plays the theme song of a title on its page, when the server has one.

Default: on. TV only. Key: `tvThemeMusicEnabled`

## Downloads

In **Settings**, then **Downloads**.

### Live Activity {#showDownloadLiveActivity}

Shows the progress of a download on the Lock Screen and in the Dynamic Island.

Default: on. iPhone and iPad only. Key: `showDownloadLiveActivity`

## Integrations

In **Settings**, then **Integrations**. See [Request movies and shows](./seerr.md) and [Streamystats, Marlin and other add-ons](./integrations.md).

### Seerr: server URL {#seerrServerUrl}

The address of your Seerr server.

Default: empty. Phone only. Key: `seerrServerUrl` (`jellyseerrServerUrl` in the plugin)

### Seerr: API key {#seerrApiKey}

Signs you in without a password, with the key of a Seerr administrator. The field only appears when Quick Connect cannot do it.

Default: empty. Phone only. Key: `seerrApiKey` (`jellyseerrApiKey` in the plugin)

### Seerr: sign in automatically {#autoLoginSeerr}

Signs in to Seerr when the app starts and when you sign in to Jellyfin. The line only appears once you are signed in, when the plugin gives the address of Seerr.

Default: on. Phone only. Key: `autoLoginSeerr` (`autoLoginJellyseerr` in the plugin)

### Streamystats: URL {#streamyStatsServerUrl}

The address of your Streamystats server.

Default: empty. Phone and TV. Key: `streamyStatsServerUrl`

### Movie recommendations {#streamyStatsMovieRecommendations}

Adds a row of movies picked by Streamystats to the home screen. It needs the address of Streamystats.

Default: off. Phone and TV. Key: `streamyStatsMovieRecommendations`

### Series recommendations {#streamyStatsSeriesRecommendations}

Adds a row of shows picked by Streamystats to the home screen. It needs the address of Streamystats.

Default: off. Phone and TV. Key: `streamyStatsSeriesRecommendations`

### Promoted watchlists {#streamyStatsPromotedWatchlists}

Shows the promoted watchlists of Streamystats on the home screen. It needs the address of Streamystats.

Default: off. Phone and TV. Key: `streamyStatsPromotedWatchlists`

### Marlin: URL {#marlinServerUrl}

The address of your Marlin server.

Default: empty. Phone and TV. Key: `marlinServerUrl`

### Search engine {#searchEngine}

What answers a search: Jellyfin, Marlin or Streamystats. The last two can only be chosen once their address is filled in.

Default: Jellyfin. Phone and TV. Key: `searchEngine`

### KefinTweaks: watchlist {#useKefinTweaks}

Adds the watchlist of KefinTweaks to the filters of a library.

Default: off. Phone and TV. Key: `useKefinTweaks`

### Awards from Wikidata {#wikidataAwardsEnabled}

Shows the awards of a movie or a show on its page. The app asks Wikidata directly.

Default: on. Phone and TV. Key: `wikidataAwardsEnabled`

## Video player

In **Settings**, then **Video player**. Leave the buffer and the video output as they are unless a video stutters or does not show. Their lines do not appear with ExoPlayer on Android TV.

### Video player {#videoPlayer}

On a phone, the controls you see: **Native (recommended)** or **Classic**. On Android TV, the line is called **Playback engine** and sets what plays the video: **MPV** or **ExoPlayer**. The plugin cannot set this one: each device picks its own player.

Default: Native on iPhone and iPad, Classic on Android, MPV on Android TV. Phone and Android TV. Key: `videoPlayer`

### Native player on Apple TV {#nativeVideoPlayerTV}

The controls made for Apple TV. Turn it off to go back to the previous player. It needs tvOS 26 or later.

Default: on. Apple TV only. Key: `nativeVideoPlayerTV`

### Native player on Android TV {#nativeVideoPlayerAndroidTV}

The controls made for Android TV, with MPV or ExoPlayer. The app calls it experimental.

Default: off. Android TV only. Key: `nativeVideoPlayerAndroidTV`

### Match display refresh rate {#matchRefreshRate}

Sets the TV to a refresh rate that suits the video, so motion looks smoother. The screen goes black for a moment when the rate changes. The line only appears with the native player.

Default: off. Android TV only. Key: `matchRefreshRate`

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

How MPV draws the video. Try the other choice if the image is wrong.

Default: gpu-next. Android and Android TV. Key: `mpvVoDriver`

## Logs and diagnostics

In **Settings**, then **Logs and diagnostics**.

### Crash reports {#sentryEnabled}

Sends anonymous crash reports to the developers. The server can only lock this one, not suggest a value.

Default: on. Phone and TV. Key: `sentryEnabled`

## Account

On a TV, in **Settings**, the first line, with your name.

### Inactivity timeout {#inactivityTimeout}

Signs you out when the remote has not been used for a while, from 1 minute to 24 hours.

Default: off. TV only. Key: `inactivityTimeout`

## Set outside the settings

This one is changed where it applies.

### Look of the libraries {#libraryOptions}

In the **Library** tab, the menu at the top: list or row, poster or cover, titles and stats.

Default: a list with cover images, titles and stats. Phone only. Key: `libraryOptions`
