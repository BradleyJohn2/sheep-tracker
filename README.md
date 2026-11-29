# Sheep Tracker

A sheep management app for a small farm, built to be used in the paddock and the yards: big buttons, big text, easy to read in sunlight and easy to use with gloves on. It runs on iPhone and iPad as a web app you add to the Home Screen. It works without signal.

**Current version: v16.1 (December 2026)**

<p>
  <img src="screenshots/jobs.jpg" alt="Jobs screen: Weigh and sort, Mob jobs, Mark lambs, and the mobs with their paddocks" width="220">
  <img src="screenshots/farm-map.jpg" alt="Farm map: paddocks traced on the aerial photo, each with its hectares and sheep count" width="220">
  <img src="screenshots/breeding.jpg" alt="A joining page: lamb tally by sex, marking percentage and the joining details" width="220">
  <img src="screenshots/keypad.jpg" alt="The big number keypad typing a drench amount" width="220">
</p>

*Jobs · Farm map · a joining in Breeding · the number keypad. Screenshots use made-up demo data.*

## Install on iPhone or iPad

1. Open this site's address in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**.
3. Open Sheep Tracker from the Home Screen icon. From then on it runs full screen and works offline.

When a new version is uploaded, the app shows a **New version ready** bar. Tap **Update now**.

## What it does

- **Jobs:** weigh and sort into pens, mob jobs (move, drench or weigh a whole mob), mark lambs, add sheep, sold, dead, flags, notes and money.
- **Flock:** every sheep by tag number, with its weights, mob, paddock history and eID. Search by tag number or by mob name. Mobs, with how long they've been in their paddock, and a See all button that lists every sheep in the mob. A mob can be in more than one paddock at once (a gate left open).
- **Breeding:** a page for each joining (rams in and out, ewes joined, lambing dates), lamb tallies, tagging, weaning weights, marking % and a year-on-year table. Tallies and taggings can be edited or removed.
- **Reports:** overview, by year, money and drench, plus PDF and spreadsheet exports.
- **Farm map:** each paddock traced on the aerial photo, with its size worked out from the outline and the mob and sheep count shown on it. You can move a mob from the map.
- **eID tag reader:** a Bluetooth reader pairs with the phone like a keyboard. Scan a tag in Mark lambs or Weigh and the sheep's number fills in.
- **Number keypad:** big on-screen keys for every number box, so the tag reader can stay connected all day.

## Your data

- Records are saved **on the phone first**, so the app works with no signal.
- **Cloud sync** (optional) keeps two phones in step once you're signed in. Changes made offline are sent when signal comes back.
- **Backups:** Settings lets you save a backup file and restore it.
- The farm map's aerial photos load from the web the first time you look at an area. The phone keeps what it has shown for when there's no signal. Photo sources: NSW Government Spatial Services, and Esri as a backup. Map drawing uses [Leaflet](https://leafletjs.com).

## Files in this repository

| File | What it is |
|---|---|
| `index.html` | The whole app, in one file |
| `sw.js` | Service worker: keeps the app (and map photos) on the phone for offline use. Its cache name changes with every version, so phones pick up updates |
| `manifest.json` | Home Screen name and icon settings |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | App icons |
| `screenshots/` | The pictures on this page |

## Updating the app

Upload the new `index.html` and `sw.js` (and any other changed files) over the old ones. Every update must change the cache name at the top of `sw.js`, or phones that already have the app will keep showing the old version.
