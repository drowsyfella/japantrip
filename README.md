# japantrip

A small static itinerary site for a family trip to Japan (14–22 Jan 2027). It has English and Bahasa Indonesia, light and dark mode, and big text. It is built for older parents using a phone.

- One `index.html` file with inline CSS and JS. No framework, no web fonts, no CDN, no analytics.
- Light mode by default (dark is in Settings). Clean, minimal look (white space, thin lines, line icons, rounded photos). Big touch targets and simple words so it is easy for parents. Colors meet WCAG AA.
- Photos are stored in `img/` as WebP (Unsplash and Wikimedia Commons, with credits). After the first visit the site works offline (`sw.js`), and it can be added to the home screen (`manifest.webmanifest`).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: styles, content (`DATA`), Near me buttons (`NEAR_ME`), UI text (`UI`) |
| `img/` | Photos as WebP, about 1000 px wide (detail pages) |
| `img/t/` | Small copies (480 px) used in lists, so the phone does less work |
| `docs/` | Optional PDFs (tickets, bookings). See the privacy note first |
| `konbini.json` | All 7-Eleven, FamilyMart and Lawson in Tokyo (islands left out): `[lat, lng, branch, type]`, type 1 = Lawson Store 100, 2 = Natural Lawson. From OpenStreetMap (ODbL), 1 Jan 2027 |
| `maps.json` | Offline day maps for Info > Itinerary: streets, rail, water, parks and the route lines. Per date, a list of maps: `b` = [south, west, north, east], `h` height (width is 1000), `l` layers, `st` station labels, `g` route legs (`to` = time of the stop, `k` walk/ride/train, `m` metres). The first map of a day is the whole day, hotel to hotel: `ar` area pins in order, `ho` hotel pins, `w` the steps shown under it (`h` hotel, `a` area, `l` leg). Coast: Natural Earth. Made from OpenStreetMap (ODbL), 2 Jan 2027 |
| `sw.js` | Offline cache, network first |
| `manifest.webmanifest`, `icon.svg` | Add to Home Screen |
| `vercel.json` | noindex, security headers and cache headers |

## Editing content

Open `index.html`. Content lives in three marked blocks:

- **`NEAR_ME`**: the Near me buttons. Each line is one button: `{ id, en, id_, q, i }`.
- **`PHOTOS`**: `key: {by, lic, link}`. The file is `img/<key>.webp`. Use a photo with `img:'key'`. To add one: download it, then `cwebp -q 70 -resize 1000 0 in.jpg -o img/key.webp`, then the small copy: `magick img/key.webp -resize 480x480^ -quality 72 img/t/key.webp`. Use only freely licensed photos (Unsplash, or Wikimedia Commons with author and license).
- **`DATA`**: all trip content. Any text is a `{en:'…', id:'…'}` pair, or a plain string if it is the same in both languages.
  - `days`: the Trip > Days tab. Each step is `{en, id}`. Tap a day to open its page (`#d/<date>`). `see` = place ids shown on that day, `docs` = index in `docs.flights`. Add `tbd` to mark a day as not booked.
  - `flights`, `important` (the yellow box), `baggage`: the Trip > Flights tab. A flight with `tbd:1` shows as "coming".
  - `docs.flights`: the ticket PDF buttons. Set `f` to a file path (for example `docs/flight-go.pdf`) or a private share link. Empty `f` shows "PDF coming soon".
  - `bring`: the Trip > Bring tab ("Nice to bring"). Ticks are saved on each phone only.
  - `hotels`: `pdf` is the booking PDF (empty = coming soon), `gal` is the photo strip `[[key, caption], …]`, `hl` are the small feature chips. `tbd:1` = not booked, `bus:1` = night bus card.
  - `places`: every card on Eat (`kind:'eat'`) and Explore (`kind:'see'`). Fields: `id, area, cat, name, jp, img, r` (rating), `rv` (review count), `src` (rating source, default Google), `rs` (rating note), `lvl` (0 free, 1 ¥, 2 ¥¥, 3 ¥¥¥), `pr` (price text), `veg, effort, where, why, order, how, best, hours, note, q`. Leave `r` empty if you cannot verify it; never guess.
    `nm:1` = no small map picture (exact position not checked).
  - `areas`, `cats`: the filter tabs. A tab only shows if a place uses it.
  - `eatTips`, `exploreTips`, `info`: collapsible guides with `img`, `steps` (numbered), `list` or `phr`. In the Info tab, `info` shows as photo boxes ("Other Information") that open a detail page, so give each one an `img`.
  - `plan`: the Now / Next card. `at` is local time with its UTC offset. `fix:1` = fixed time.
  - `itin`: Info > Itinerary (`#info/itin`), the shopping route 15–21 Jan. Times are Japan time. Each stop: `t` time, `k` dot colour (`go`, `see`, `shop`, `eat`), `n` name, `img` photo key for the card, `h` small line, `q` map search, `ap:1` = estimated time (shown with ~). `ll` = pin on the day map (`#r/<date>`). If you move a stop or change its time, its route leg in `maps.json` (`to`) must change too. Stops added with the + button are saved on that phone only. It is separate from `days` and `plan`: change both if a shared travel time changes.
  - `verified`: the "Last checked" date.
  - `visa`: Info > Our visa waivers. One line per person (`r` role, `n` name) plus dates and notes. Only names and dates: never add registration numbers or the personal QR codes (the site is public).
  - `faq`: the FAQ button at the top of each page. `q` question, `a` answer, optional `go` = tab to open.
  - `hotelLL`: Tokyo hotel location. Places with `ll:[lat,lng]` in the `sancha` area that are within 1 km show under "Within 1 km of the hotel". Every card shows its distance from the hotel.
- **`UI`**: labels for buttons and headings.

Each place has its own page at `#p/<id>`. Trip tabs are `#trip/days`, `#trip/flights`, `#trip/bring`.

To test the Now / Next card at another time, add `?now=` to the URL, for example `?now=2027-01-15T09:20%2B09:00`.

After editing, bump `V` in `sw.js` so phones load the new version. After replacing a photo or PDF with the same name, also bump `IMG`.

### Privacy (the URL is public)

Exception, chosen on purpose: `docs/flight-go.pdf` and `docs/flight-home.pdf` are the real e-tickets, so names and the booking code are public. Anyone with a surname and the booking code can change or cancel the booking. Remove them from `docs/` (and from git history) if that risk is no longer OK.

The hotel PDFs in `docs/` are redacted copies (booking numbers, the voucher PIN, guest name and email addresses blacked out, pages flattened to images). Make new ones the same way; never add the original voucher.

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
