# japantrip

A small static itinerary site for a family trip to Japan (14–22 Jan 2027). It has English and Bahasa Indonesia, light and dark mode, and big text. It is built for older parents using a phone.

- One `index.html` file with inline CSS and JS. No framework, no web fonts, no CDN, no analytics.
- The page itself is about 88 KB. Photos load from Unsplash and Wikimedia Commons, so they don't count toward that, and they are cached for offline use after the first view.
- After the first visit it works offline (`sw.js`), and it can be added to the home screen (`manifest.webmanifest`).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: styles, content (`DATA`), Near me buttons (`NEAR_ME`), UI text (`UI`) |
| `sw.js` | Offline cache, network first |
| `manifest.webmanifest`, `icon.svg` | Add to Home Screen |
| `vercel.json` | noindex, security headers and cache headers |

## Editing content

Open `index.html`. Content lives in three marked blocks:

- **`NEAR_ME`**: the Near me buttons. Each line is one button: `{ id, en, id_, q, i }`. `q` is the Google Maps search term and `i` is the emoji. The first two entries are shown as the biggest buttons.
- **`DATA`**: all trip content. Any text is a `{en:'…', id:'…'}` pair, or a plain string if it is the same in both languages.
  - `days`: the day-by-day timeline. Add `tbd` to mark a day as not booked.
  - `flights`, `baggage`.
  - `hotels`: an entry with `tbd:1` shows the "To be booked" placeholder. Replace it with a full hotel object once booked. Hotel fields:
    - `q` is the Google Maps query.
    - `jp` is the Japanese address shown in the taxi card.
  - `eat`, `explore`, `info`: these are lists of blocks.
    - A block with `places` renders a list of place cards with `name, jp, area, why, effort (easy|medium|long), how, best, hours, order, price, veg, q`.
    - Any other block renders a collapsible section with `steps` (numbered), `list` (bullets) or `phr` (phrase cards).
  - `emergency`, `phrases`.
  - `verified`: the "Last verified" date shown on each tab.
  - `plan`: the time steps for the Now / Next card at the top of the Trip tab. `at` is the local time with its UTC offset, for example `2027-01-15T08:30+09:00`. Set `fix:1` for fixed times such as flights; other steps show as "planned".
  - `book`: the To book reminders. `opens` is the date booking opens, `by` is the deadline, and `url` is the official site.
  - `pack`: the packing list groups.
  - `nights` on a hotel: the dates for the "I'm lost" sheet, which shows tonight's hotel first.
- **`PHOTOS`**: the photo list, as `key: {src, by, lic, link}`. Use a photo by adding `img:'key'` to a day, hotel, place or section. Use only freely licensed photos (Unsplash, or Wikimedia Commons with an author and license) and keep the credit fields. Other image hosts also need to be added to `img-src` in `vercel.json` and to `IMG_HOSTS` in `sw.js`.
- **`DATA.cats`**: the filter chips on Eat and Explore. A block shows under a chip when its `cat` matches.
- **`UI`**: the labels for buttons and headings.
- **Text size**: the default is 16px, the smallest step. A+ in Settings goes up to 26px (`FS_MIN` / `FS_MAX`).

Ticks on the To book and packing lists are saved on each phone only (localStorage). They are not shared between phones.

To test the Now / Next card at another time, add `?now=` to the URL, for example `?now=2027-01-15T09:20%2B09:00`.

After editing, bump `V` in `sw.js` (for example to `trip-v2`) so phones load the new version.

### Privacy (the URL is public)

Never add any of these:

- passport numbers
- door PINs or check-in codes
- booking or confirmation numbers
- pre-registration links
- personal emails or phone numbers
- traveler names

Hotel phone numbers are fine.

## Run locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Deploy to Vercel

1. Import this repo at vercel.com/new. Framework preset: **Other**. No build command. Output directory: `.` (root).
2. Deploy. `vercel.json` adds the `X-Robots-Tag: noindex` header and the security headers.
3. Use a non-obvious project name, because anyone with the URL can open the site.
4. After deploying, test the Near me buttons on a real phone, because location permission behaves differently on each device.
