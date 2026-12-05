# Naksha (Hyderabad Creative Map)

Interactive cartography and curated directory of design studios, specialty coffee roasteries, art galleries, maker spaces, and cultural venues across Hyderabad.

- **Live Deployment:** [https://yprnv7.github.io/hyderabad-creative-map/](https://yprnv7.github.io/hyderabad-creative-map/)

---

## Architecture

- **Frontend:** React 18, TypeScript, Tailwind CSS, Vite 6, and Leaflet interactive canvas.
- **Fallback Mapping:** Uses Leaflet with OpenStreetMap tiles by default; optionally supports CARTO basemaps and Google Places / Google Maps Embed when configured via `.env`.
- **Automated Feed Refresh:** Hourly GitHub Actions workflow pulls Google News Hyderabad arts/design RSS updates into `data/updates.json` and deploys `dist/` to GitHub Pages.

---

## Local Development

```bash
cp .env.example .env
npm install
npm run dev
```

Verify types and production bundle:

```bash
npm run lint
npm run build
```

---

## Environment Variables

See [`.env.example`](.env.example). Never commit `.env` or real API keys to source control. Restrict any browser-side Google Maps / Places API keys strictly by HTTP referrer in Google Cloud Console.

## License

MIT License. See [LICENSE](LICENSE).
