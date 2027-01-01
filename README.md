# New Year Countdown

A full-screen New Year countdown for your TV, your laptop or your stream. The last ten seconds are written in fireworks, and at midnight the sky writes your own words.

**[Open it → yorben.me/new-year/countdown](https://yorben.me/new-year/countdown/)**

![A clock counts down above a snowy village at night. Three, two, one appear in sparks, then 2027 in gold](media/countdown.webp)

- **Every country gets its moment.** 34 groups of time zones, from Kiribati to American Samoa. When one of them gets to the new year, its name goes up in fireworks.
- **Your own midnight.** It uses the clock of the device. After midnight it counts on to the next time zone.
- **Your own words.** Type them, copy the link, open it on the big screen. They live in the link after the `#`, so they are never sent to a server.
- **See-through version for OBS.** Add `?overlay`.
- **15 languages.** The page follows the browser. `?lang=ja` forces one.
- **No dependencies, no build step.** Plain JavaScript and Canvas 2D. Open `index.html` and it works.

## In OBS, for a stream

1. Sources → **+** → **Browser**.
2. URL: `https://yorben.me/new-year/countdown/?overlay`, width `1920`, height `1080`.
3. For your own words at midnight, put them behind the address: `?overlay#m=Happy%20New%20Year%20chat`.

![An example stream with a camera and a chat, and over it 2027 in golden fireworks](media/obs.jpg)

The background is transparent: only the clock, the next country and the fireworks are drawn. It is silent, and it also works in Streamlabs and other programs with a browser source. Step by step: [New Year countdown for OBS](https://yorben.me/guides/new-year-countdown-obs/).

Want to see midnight now? Add `&now=2026-12-31T22:59:45Z`: the clock starts there. (That is 23:59:45 in Berlin. Pick the time that is just before midnight for you.)

## On a TV or projector

Open the page, press **Full screen**. The screen stays awake. **Try the last ten seconds** shows the finale, then the clock goes back to the real time.

## Put it on your own site

1. Fork this repository (or copy the files to any web host).
2. In your fork: Settings → Pages → Deploy from a branch → `main`.
3. Open `https://<your name>.github.io/new-year-countdown/`.

The words are in [`texts.js`](texts.js). For a picture in chat previews, fill in the `og:image` address in [`index.html`](index.html).

| Address | What it does |
|---|---|
| `?overlay` | Transparent, only the clock and the fireworks |
| `?lang=es` | One language: `en nl de fr es it pt pl tr id hi ru zh ja ko` |
| `?now=2026-12-31T22:59:45Z` | Starts the clock at that moment, for testing |
| `#m=Hello` | The words at midnight |

## Related

- [Fireworks Wish](https://github.com/Yvsleyen00941/fireworks-wish): send somebody fireworks with their name in them. The same engine, with its own documentation.
- [Frostline](https://github.com/Yvsleyen00941/Frostline): snow on your real Windows or Mac desktop, with the little red plow from this page. Free and open source.
- [Snow for websites](https://github.com/Yvsleyen00941/frostline-snow): one script tag.
- [Ember](https://github.com/Yvsleyen00941/Ember): is your computer hot or loud? It shows which app does it, on that app's own window. For Mac and Windows, free and open source.
- [Selkie](https://github.com/Yvsleyen00941/Selkie): the edges of a MacBook trackpad as sliders for volume and brightness. Free and open source.

## License

[MIT](LICENSE). Made by [Yorben Vander Sleyen](https://yorben.me).
