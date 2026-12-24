<p align="center"><img src="logo.png" alt="Nexora Radio logo" width="120"></p>

<h1 align="center">Nexora Radio (public beta)</h1>

<p align="center">Internet radio for LG webOS TVs. Browse stations from every country, see what's playing, and control everything with the remote.</p>

<p align="center"><a href="https://github.com/nexoraDV/nexora-radio/raw/main/release/com.nexora.radio_3.10.0_all.ipk"><b>Download version 3.10.0 (.ipk)</b></a></p>

<p align="center">
  <a href="#install"><b>Install</b></a> ·
  <a href="#update"><b>Update</b></a> ·
  <a href="#remote"><b>Remote</b></a> ·
  <a href="#features"><b>Features</b></a> ·
  <a href="#styles-and-screenshots"><b>Styles</b></a> ·
  <a href="#help"><b>Help</b></a>
  <br>
  <a href="#compatibility">Compatibility</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#rights-holders">Rights holders</a> ·
  <a href="#for-developers">For developers</a> ·
  <a href="#thanks">Thanks</a>
</p>

![Home](screenshots/home.png)

> **Public beta:** expect some bugs. So far the only real TV it has been used on is an LG G4 with webOS 26. Tried it on another TV? Please [open an issue](../../issues) with your TV model, your webOS version and whether stations play without stuttering.
>
> **Made with AI:** the idea, features and design choices are mine; the code was written by AI (Claude).

## Install

**[Download Nexora Radio 3.10.0 (.ipk)](../../raw/main/release/com.nexora.radio_3.10.0_all.ipk)** (public beta)

All versions are on the [releases page](../../releases).

Pick the way that fits your TV:

| Your situation | Use this |
|---|---|
| Rooted TV with Homebrew Channel | [Homebrew Channel](#homebrew-channel) (easiest) |
| TV without root | [Developer Mode](#developer-mode) |
| Rooted TV and a computer | [webOS Dev Manager](#webos-dev-manager) |
| Rooted TV and only a phone | [iPhone or Android over SSH](#iphone-or-android-over-ssh) |
| You already have the app | [Update](#update) |

### Homebrew Channel

For rooted TVs.

Add this repository once and Nexora Radio shows up in Homebrew Channel, where you can install and update it without a computer:

1. On the TV, open Homebrew Channel and choose the gear icon.
2. Choose **Add repository** and enter this address:

```
https://raw.githubusercontent.com/nexoraDV/nexora-radio/main/homebrew.json
```

3. Go back to the list, open **Nexora Radio** and choose **Install**.
4. Restart the TV after the first install so it picks up the background service.

Don't want to type the address with the remote? If SSH is on, run this on the TV and Homebrew Channel opens with the address filled in:

```sh
luna-send-pub -n 1 'luna://com.webos.applicationManager/launch' '{"id":"org.webosbrew.hbchannel","params":{"launchMode":"addRepository","url":"https://raw.githubusercontent.com/nexoraDV/nexora-radio/main/homebrew.json"}}'
```

This is the app's own repository, not the official one at repo.webosbrew.org.

### Developer Mode

Works on any TV, no root needed.

1. Install LG's *Developer Mode* app from the LG Content Store and sign in with a free LG developer account.
2. Turn on *Dev Mode Status* and *Key Server*.
3. On your computer, install [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) and add your TV.
4. Choose **Apps**, then **Install**, and pick the `.ipk`.

Developer Mode expires after a while. Extend the session in the Developer Mode app now and then, or the app disappears.

### webOS Dev Manager

For rooted TVs.

Do not install the Developer Mode app on a rooted TV. The easiest way is [webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop) on a Windows, Mac or Linux computer:

1. On the TV, open Homebrew Channel, go to its settings, turn on the SSH server and restart the TV.
2. In webOS Dev Manager, add the TV as a rooted device: its IP address, port `22`, user `root` and password `alpine` (the default), or your SSH key if you added one to the TV.
3. Choose **Apps**, then **Install**, and pick the `.ipk`.
4. Restart the TV after the first install so it picks up the background service.

You can also copy the `.ipk` to the TV's `/tmp` yourself and run this on the TV:

```sh
luna-send-pub -i 'luna://com.webos.appInstallService/dev/install' '{"id":"com.ares.defaultName","ipkUrl":"/tmp/com.nexora.radio_3.10.0_all.ipk","subscribe":true}'
```

### iPhone or Android over SSH

For rooted TVs.

You need a rooted TV with Homebrew Channel, and your phone on the same network.

1. On the TV, open Homebrew Channel, go to its settings, turn on the SSH server and restart the TV.
2. Look up the TV's IP address in its network settings. Use it below instead of `TV_IP`.
3. Open a terminal app on your phone:
   - **iPhone or iPad:** install [a-Shell](https://apps.apple.com/app/a-shell/id1473805438) from the App Store.
   - **Android:** install [Termux](https://f-droid.org/packages/com.termux/) from F-Droid, then run `pkg install openssh curl`.
4. Download the app to your phone and copy it to the TV:

```sh
curl -L -o radio.ipk https://github.com/nexoraDV/nexora-radio/raw/main/release/com.nexora.radio_3.10.0_all.ipk
scp radio.ipk root@TV_IP:/tmp/radio.ipk
```

5. Log in to the TV and install it:

```sh
ssh root@TV_IP
luna-send-pub -i 'luna://com.webos.appInstallService/dev/install' '{"id":"com.ares.defaultName","ipkUrl":"/tmp/radio.ipk","subscribe":true}'
```

6. Wait until you see `installed`, close the terminal app, then restart the TV.

Answer `yes` if you're asked about the TV's fingerprint. The default password is `alpine`; nothing shows on screen while you type it. If you added an SSH key to the TV, that password no longer works and you need the key on your phone.

If `scp` fails with an `sftp-server` or `subsystem` error, use `scp -O` instead. Turn the SSH server off again when you're done, because anyone on your network can try the default password.

### Update

- **With Homebrew Channel on the TV:** open Nexora Radio and choose **Update now** when it finds a new version, or go to Settings and choose **Check for updates**.
- **Without Homebrew Channel:** download the new `.ipk` and install it over the old one, the same way as the first time. Your favorites and settings stay.

## Remote

| Button | Action |
|---|---|
| OK | Play; press again on the playing station to open the player |
| Hold OK, or yellow | Add or remove a favorite, or save a song. On your own station: edit or remove it |
| Music note on the player | Show the QR code and save the song |
| CH + / CH - | Next or previous station |
| Red | Screen off; the radio keeps playing. Press any button to turn it back on |
| Blue | Search |
| Green | Show or hide technical details on the player screen |
| Back | Back to the menu, then Home, then exit |

## Features

- Stations from around the world, from the free [Radio Browser](https://www.radio-browser.info/) directory
- Home shows the most popular stations in your country, chosen on first start and changeable in Settings
- Artist and song title, when the station sends them, with the album cover. If no cover can be found, the app draws its own with the artist and title. You can turn covers off in Settings
- Picks up where it was when the connection drops, without playing the last seconds twice
- The background takes on the colors of the cover or station logo
- Station sends its titles too early? Press the music note while it plays and choose "Show titles later", in steps of 5 seconds. In Settings you can do the same for all stations
- Songs: everything you just heard, with covers, and a list of songs you saved
- Search, genres, favorites and recently played
- Sharp text and covers on TVs that render apps at 4K
- Sleep timer (15 to 90 minutes)
- Eight styles to choose from: Glass, Cinema, Player, Vinyl, Light, Gallery, Tuner and OLED (true black, dims when you leave it alone)
- Christmas decorations you can switch on and off in any style: lights, snow and a hat on the cover
- QR code for every song: scan it to find the song in Spotify, Apple Music or YouTube Music
- Put your favorites in your own order
- Add your own station with a stream address
- Starts in the language of your TV and suggests your country. You can choose another language in Settings
- Twelve languages: English, Dutch, German, French, Spanish, Italian, Portuguese, Polish, Turkish, Swedish, Greek and Russian. Found a translation mistake? [Open an issue](../../issues)
- Stations of Russian state media that may not be passed on in the EU are left out
- Tells you when a new version is out and, on TVs with Homebrew Channel, installs it with one button
- Turn the screen off while the radio keeps playing, with the red button or on the player. Settings can also do it for you after 2 to 30 minutes
- Leaves the TV's own screen saver alone

## Styles and screenshots

| Glass | Cinema | Player |
|---|---|---|
| ![Glass](screenshots/home.png) | ![Cinema](screenshots/cinema.png) | ![Player](screenshots/player-style.png) |

| Vinyl | Light |
|---|---|
| ![Vinyl](screenshots/vinyl.png) | ![Light](screenshots/light.png) |
| **Gallery** | **Tuner** |
| ![Gallery](screenshots/gallery.png) | ![Tuner](screenshots/tuner.png) |
| **OLED** | **Christmas decorations** |
| ![OLED](screenshots/oled.png) | ![Christmas](screenshots/christmas.png) |

| Songs | Countries |
|---|---|
| ![Songs](screenshots/songs.png) | ![Countries](screenshots/countries.png) |
| **QR code for a song** | **Sorting favorites** |
| ![QR code](screenshots/qr.png) | ![Sorting](screenshots/sort.png) |
| **Stations in a country** | **Choosing a style** |
| ![Country](screenshots/country.png) | ![Styles](screenshots/styles.png) |
| **Settings** | |
| ![Settings](screenshots/settings.png) | |

*The screenshots use made-up stations, songs, covers and station counts. The app shows live data.*

## Help

**A station doesn't play**
Try another station first. If only one fails, its stream may be down or blocked in your country. If none play, restart the TV so it picks up the background service.

**It plays, but stutters**
Press the green button on the player screen and include those lines in an [issue](../../issues), with the station, your TV model and your webOS version.

**Song titles show up too early**
Press the music note while the station plays and choose **Show titles later**.

**No song title or cover**
Not every station sends song titles. Without a title, there is no cover either.

**The station list keeps loading**
Some providers cut off large answers from foreign servers. The app then loads the list in small pieces, which can take about 10 seconds the first time.

**The screen saver doesn't start**
Go to Settings and choose **Turn the screen off while listening**, or press the red button.

Something else? [Open an issue](../../issues).

## Compatibility

| webOS | Year | Status |
|---|---|---|
| 26 (LG G4 OLED) | 2024 TV, updated | Playback confirmed on a real TV (version 2.5) |
| 5 to 25 | 2020 to 2025 | Built for it, not yet tested on a real TV |
| 3 and 4 | 2016 to 2019 | Built for it, uses the TV's own player, not yet tested on a real TV |
| 1 and 2 | 2014 to 2015 | Not supported |

Does it work on your TV? Please open an issue with your model and webOS version.

## Privacy

There is no account, analytics or advertising. Favorites, songs and settings stay on the TV. To work, the app contacts:

- Radio Browser, for the station list. It also counts each play, which feeds the popularity ranking.
- The station's own servers, for audio, logos and song titles
- Triton Digital, for song titles of stations hosted there
- MusicBrainz, which receives the artist and title to find an album, and the [Cover Art Archive](https://coverartarchive.org/) at the Internet Archive, for its cover. Only when the station sends no cover itself, and not when covers are turned off in Settings
- GitHub, to check for a new version
- Google and DuckDuckGo icon services, for the logo of a station that has none listed

On old TVs without current certificates, the station list and audio may be fetched over unencrypted HTTP.

## Rights holders

Nexora Radio does not host, store, record or rebroadcast audio. It plays the streams that stations put online themselves and shows covers from the station or the Cover Art Archive. Station names, logos and covers belong to their owners.

Do you own the rights to a station, logo or cover and want it removed? [Open an issue](../../issues) with the station name. I'll block the station in the next version of the app. To remove it from other apps too, contact [Radio Browser](https://www.radio-browser.info/), which runs the directory. For covers, you can also contact [MusicBrainz](https://musicbrainz.org/doc/Cover_Art_Archive).

Nexora Radio is not affiliated with LG, Spotify, Apple, YouTube or any station.

## For developers

### How playback works

On the webOS 26 TV this was developed on, the browser cut off endless streams after about 32 KB, roughly two seconds of radio. Nexora Radio includes a small background service that fetches the stream with Node.js and passes it to the app over the TV's internal bus. No network port is opened. MP3 is decoded in the app, so audio keeps playing from the buffer while a dropped connection is restored. If that fails, the app falls back to the TV's own player.

If a station doesn't play, press the green button on the player screen and include those lines in your issue.

### Build

Needs Node.js 18 or newer.

```sh
cd build
npm install
npm run build
```

The package appears in `release/`. `app/` is the TV app, `service/` is the background service. Some names in the code are in Dutch.

### Publish an update

1. Change the version in `app/appinfo.json`, `service/package.json` and `VERSIE` in `app/app.js`, and in the install commands in this README. Then build.
2. On GitHub, create a release with the tag `v` plus that version, for example `v3.10.0`.
3. Attach the `.ipk` and describe what's new. That text appears in the app's pop-up.
4. `homebrew.json`, the repository for Homebrew Channel, follows by itself (see `.github/workflows/homebrew.yml`).

The app looks at the latest release six seconds after it starts and every six hours after that. Drafts and pre-releases are ignored. Homebrew Channel checks the file against the SHA-256 digest that GitHub lists for it.

## Thanks

- [Valnjes](https://github.com/Valnjes), for the idea of turning the screen off with the red button and for building and testing a first version on an LG B4 ([#3](https://github.com/nexoraDV/nexora-radio/issues/3))

## License

[MIT](LICENSE). Third-party parts are listed in [THIRD-PARTY.md](THIRD-PARTY.md). Station names and logos belong to their owners. This project is not affiliated with LG or Radio Browser.
