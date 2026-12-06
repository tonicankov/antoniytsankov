# antoniytsankov

My personal site: a 3D desk you can inspect. Click the monitor for projects, the corkboard for about me, the watch for my last run, the photo album on the shelf, the books and the folder. The desk lamp switches between day and night, and the drawers open.

Static files, no build step, so GitHub Pages serves them as is:

- `index.html`: page, styles and the content object (`window.site`). Edit `site` to change what the desk and the zoomed views show. Placeholder text is in square brackets.
- `desk.js`: the three.js scene and the interactions.
- `img/`: photos for the album (`name.jpg` full size, `name_t.jpg` thumbnail). Add a name to `site.photos` to show it.
- `vendor/`: three.js r170 (MIT) and two of its add-ons.

## Last run from Strava

`.github/workflows/strava.yml` runs every two hours. It asks Strava for my latest run that is not private, and writes a few numbers (name, date, distance, time, pace, elevation, heart rate, link and the outline of the route, without coordinates and without the first and last 15%) to `strava.json` on the `strava-data` branch. The watch reads that file. Strava may replace the refresh token on every refresh, so the workflow keeps the newest one on the same branch, encrypted with `STRAVA_TOKEN_KEY`.

One-time setup:

1. On <https://www.strava.com/settings/api>, create an application. Website: this site's address. Authorization Callback Domain: `localhost`.
2. In this repository, under Settings › Secrets and variables › Actions, add three secrets: `STRAVA_CLIENT_ID` and `STRAVA_CLIENT_SECRET` from that page, and `STRAVA_TOKEN_KEY`, any long random string (for example from `openssl rand -hex 32`).
3. Open this address with your client ID filled in, and click Authorize:
   `https://www.strava.com/oauth/authorize?client_id=YOUR_ID&response_type=code&redirect_uri=http://localhost&approval_prompt=force&scope=activity:read_all`
   The browser then fails to load `localhost`; that is expected. Copy the `code=` value from its address bar.
4. Under Actions › Strava last run › Run workflow, paste that code and run it. The code works once and expires quickly, so do this straight away.

After that it updates on its own.
