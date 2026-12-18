# Artlas — Your Cultural Compass

Artlas is a cultural discovery and itinerary planning prototype. Explore a city’s museum collection, collect artworks, then build, save or export a visit plan.

## Getting started

```sh
npm ci
npm run dev
```

Run `npm test` for automated tests and `npm run build` for a production build.

## Catalogue

`src/data/artworks.json` is the artwork source of truth. Museum records are stored in `src/data/museums.json` and linked by museum ID. Artwork context displayed in the gallery and itinerary comes from each catalogue description.

The catalogue is a prototype dataset, not a live exhibition inventory. Confirm opening hours and artwork availability with each venue before visiting.
