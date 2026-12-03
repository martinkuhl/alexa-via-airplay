<p align="center">
  <img src=".github/assets/logo.png" alt="Alexa via AirPlay logo" width="250">
</p>

# Alexa via AirPlay

**Turn your Amazon Echos into AirPlay 2 speakers.**

> Fork of [btreitz/alexa-via-airplay](https://github.com/btreitz/alexa-via-airplay) that adds a Home Assistant app.

Your Echos show up in the AirPlay menu of your iPhone, iPad and Mac, right next to your other speakers. Pick one or multiple, press play, and the music comes out of the Echo. No Bluetooth pairing, no Alexa app, no "Alexa, connect my phone".

## Features

- **Real AirPlay 2 speakers.** Every Echo you choose becomes its own AirPlay 2 receiver. It works from Control Center, from the lock screen, and from every app that can play to AirPlay: Apple Music, Spotify, Podcasts, Audible, YouTube, Safari, ...
- **Group them.** AirPlay 2 lets you pick several speakers at once: play to the kitchen and the bathroom Echo together, or add them to a group with your other AirPlay speakers. Be aware: Due to technical limitations it is not possible to achieve perfect synchronization.
- **It just follows along.** Start AirPlay and the Echo starts by itself. Change the volume on your phone and the Echo follows. Stop or switch speakers and the Echo stops.
- **Yours alone.** It runs on your own hardware. The stream is only served to your own Echos: short-lived signed links, only from your home's internet address, only while you play.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/how-it-works-dark.png">
  <img alt="iPhone or Mac sends AirPlay to the bridge on your network; the bridge streams the audio through your public HTTPS URL to the Echo; Amazon tells the Echo to open your skill and sets its volume" src=".github/assets/how-it-works-light.png">
</picture>

A small Docker container on your home network runs one AirPlay 2 receiver per Echo. When you play to one, the bridge asks Amazon to open your own private Alexa skill on that Echo. The skill hands the Echo a short-lived link to the bridge's audio stream, and the Echo plays it. Echos only play audio from public HTTPS addresses, so the stream is reachable through a public URL of yours.

## Get started

1. **Make one port reachable over HTTPS**: a Cloudflare Tunnel takes about five minutes. On Home Assistant, use the Cloudflared app, see [below](#home-assistant-public-url-with-the-cloudflared-app).
2. **Start the container** with `docker compose up -d --build`, or as a Portainer stack. On Home Assistant OS, install it as an app instead: [![Add repository to Home Assistant](https://my.home-assistant.io/badges/supervisor_store.svg)](https://my.home-assistant.io/redirect/supervisor_store/?repository_url=https%3A%2F%2Fgithub.com%2Fmartinkuhl%2Falexa-via-airplay)
3. **Open the web UI** at `http://<your-server>:8098` and follow the four steps: public URL, Amazon sign-in, your Alexa skill, your Echos.

The **[setup guide](SETUP.md)** takes you through the rest of the setup.

## Home Assistant: public URL with the Cloudflared app

On Home Assistant OS, the recommended way to get the public HTTPS URL is the
[Cloudflared app](https://github.com/homeassistant-apps/app-cloudflared). It needs no open ports on
your router, and Cloudflare serves the HTTPS for you. You need a domain that uses Cloudflare for DNS.

1. Install and set up the Cloudflared app as its documentation describes.
2. In the Cloudflared app's options, add an entry under **Additional hosts** and restart the app. It
   creates the DNS record itself:

   ```yaml
   additional_hosts:
     - hostname: airplay.example.com
       service: http://172.30.32.1:8099
   ```

   `172.30.32.1` is the address apps use to reach the Home Assistant host; your Home Assistant's IP
   address works too. `localhost` does not, because Cloudflared runs in its own container. Use
   `http://`: Cloudflare already serves HTTPS to the Echo.

3. In the Alexa via AirPlay app, keep the defaults: **Trusted proxies** must include
   `172.30.33.0/24`, the network the Cloudflared app runs in, and **Public listener address** must
   stay at `0.0.0.0`. Without the trusted proxy, the bridge can't see your home IP behind the tunnel
   and refuses the Echo's requests.
4. Open the web UI and enter `https://airplay.example.com` as the public URL in the first step.

The trusted proxies of this app are separate from the ones in Home Assistant's own HTTP settings,
which only let Home Assistant itself accept the Cloudflared app. More details, options and known
limitations are in the app's [documentation](homeassistant/DOCS.md).

## Limitations

- Due to technical limitations with alexa, the delay of the media device and actual audio output can vary quite a bit between 1-4 seconds, making it unsuitable for perfect audio synchronization between alexa devices and other speakers or video playback.
- Echo groups and stereo pairs from the Alexa app aren't supported; each Echo is its own AirPlay speaker.
- The bridge controls Echos through Amazon's unofficial web API, which can change without notice.

## For developers

```bash
pnpm install
pnpm check        # format check, type checks, lint, tests
pnpm build        # build the web UI into web/out
```

AirPlay and audio need Linux, Shairport Sync and ffmpeg, so they run in the container:

```bash
pnpm build
DATA_DIR=./data RUN_DIR=/tmp/avb MANAGE_RECEIVERS=false pnpm start
```

To work on the UI with hot reload, point the Next.js dev server at a running bridge:

```bash
UI_DEV_ORIGIN=http://localhost:3000 DATA_DIR=./data RUN_DIR=/tmp/avb MANAGE_RECEIVERS=false pnpm start
BRIDGE_URL=http://localhost:8098 pnpm dev:web
```

| Folder     | What's inside                                                                        |
| ---------- | ------------------------------------------------------------------------------------ |
| `src/`     | The bridge: AirPlay receivers, audio pipeline, Alexa control, public stream, LAN API |
| `test/`    | Tests (Node's test runner), mirroring `src/`                                         |
| `web/`     | The web UI                                                                           |
| `SETUP.md` | Setup guide, configuration reference, security model                                 |
