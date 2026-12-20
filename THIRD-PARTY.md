# Third-party software

| Part | Use | License |
|---|---|---|
| [mpg123-decoder](https://github.com/eshaz/wasm-audio-decoders) | MP3 decoding | MIT |
| [mpg123](https://www.mpg123.de/), compiled into mpg123-decoder | MP3 decoding | LGPL 2.1 |
| [simple-yenc](https://github.com/eshaz/simple-yenc), part of mpg123-decoder | Unpacking the decoder | MIT |
| [web-worker](https://github.com/eshaz/web-worker), used by mpg123-decoder | Background threads | Apache 2.0 |
| [flag-icons](https://github.com/lipis/flag-icons) | Flags, turned into small PNG images | MIT |
| [Figtree](https://github.com/erikdkennedy/figtree) | Font | SIL OFL 1.1 |
| [Commissioner](https://github.com/kosbarts/Commissioner) | Font for Greek and Cyrillic letters | SIL OFL 1.1 |
| [core-js](https://github.com/zloirock/core-js), [whatwg-fetch](https://github.com/JakeChampion/fetch), [abortcontroller-polyfill](https://github.com/mo/abortcontroller-polyfill) | Support for older TVs | MIT |

The full license texts are in [app/licenses](app/licenses) and are included in the app.

mpg123 is used under the LGPL 2.1. It sits in a separate file, `app/mpg123.js`, so you can replace it with your own build and repackage the app.

## Services

- Stations: [Radio Browser](https://www.radio-browser.info/)
- Album lookup: [MusicBrainz](https://musicbrainz.org/)
- Covers: [Cover Art Archive](https://coverartarchive.org/). The images are copyrighted by their respective owners.
