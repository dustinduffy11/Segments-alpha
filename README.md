# Segments alpha: entry point prototype

A clickable prototype of the entry point from Mindbody Core into Segment Builder alpha.

- **Mindbody Core** (recreated, static): Segments sits under Marketing in the left nav and opens
  the builder in a new tab.
- **Segment Builder alpha**: the real `growth-design-system` prototype, imported from its repo
  (nothing is copied), in the Current design system with the `?products=segments,campaigns` flags.
  The nav is trimmed in `src/main.tsx` (no Home, no Analytics, no Journeys or Settings; Segments first;
  Campaigns shown as "Attentive marketing"; "Playlist CRM" shown as "Growth Suite").

## Run it

This needs the `growth-design-system` repo checked out next to this one (or set `GDS_PATH`).

```bash
npm install
npm run dev   # http://localhost:5174/?products=segments,campaigns
```

```bash
GDS_PATH=/path/to/growth-design-system npm run dev
```

## Deploy (Vercel)

The build imports the sibling `growth-design-system` checkout, so it can't build on Vercel from this
repo alone. Build locally and deploy the static output:

```bash
npm run build:static
cd dist && npx vercel        # add --prod for production
```
