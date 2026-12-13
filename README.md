# Hati Padi Cottages — website prototype

Static one-page site for Hati Padi Cottages (Kelusa, Payangan, Ubud). No build step: everything lives in `public/`.

- `public/index.html` — the whole page (logo intro, zoom-out cover with booking bar, stay, offers, reviews, location, Instagram, WhatsApp booking form)
- `public/images/` — photos. **Current photos are temporary Unsplash stock images** (free licence) until the owner sends real ones. Replace files keeping the same names.

Deploy: Cloudflare Workers static assets (`wrangler.jsonc`). Connected through Workers Builds: push to `main` = deploy. Build command empty, deploy command `npx wrangler deploy`.

Prototype status: the site sends `noindex` so search engines skip it. Remove the robots meta tag and the `X-Robots-Tag` header in `public/_headers` before go-live.

Open items before go-live: real photos, hi-res/vector logo, confirmed WhatsApp number, check-out time, room capacity, breakfast, real offers, Instagram handle, Google Reviews + Instagram live feeds (needs Places API key + Place ID, and an Instagram Business account token).
