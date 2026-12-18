# SunriseWithEnoh proxy

This repository contains a minimal Netlify reverse-proxy configuration for the SunriseWithEnoh Cloudflare Worker.

- Upstream: https://sunrisewithenoh.sunrisewithenoh.workers.dev/
- Intended custom hostname: https://sunrisewithenoh.swely.tech
- Build command: none
- Publish directory: .

All paths are proxied to the Worker without changing the visitor's URL. This repository is separate from the SunriseWithEnoh application and the main Swely website.

Do not change DNS until the Netlify deploy has been tested on its temporary `.netlify.app` hostname.
