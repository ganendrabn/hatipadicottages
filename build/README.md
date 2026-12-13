# Site build (source of truth for public/)
1. `cp -r public/images build/assets/images` (images aren't duplicated in git)
2. `pip install jinja2 && python3 build/build.py` renders `content/<lang>.json` + `tpl/` into `out/live` (clean URLs) and `out/art` (.html links, for the Claude artifact).
3. Replace `public/` contents with `out/live/` and push (Workers Builds deploys).
`python3 build/check.py fr` checks a translation against en.json.
Go-live: set `INDEX=True` and `BASE` to the real domain in build.py, rebuild, redeploy, then submit /sitemap.xml in Google Search Console.
