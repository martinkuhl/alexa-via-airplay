# Home Assistant App: Alexa via AirPlay

Turns your Amazon Echos into AirPlay 2 speakers. This app runs the same bridge as the Docker
image; the [setup guide](https://github.com/martinkuhl/alexa-via-airplay/blob/main/SETUP.md)
explains the Amazon sign-in, the Alexa skill and the public URL in detail.

## Installation

1. In Home Assistant, open **Settings → Apps → App store → ⋮ → Repositories** and add
   `https://github.com/martinkuhl/alexa-via-airplay`.
2. Install **Alexa via AirPlay** and start it.
3. Click **Open Web UI** (port 8098) and follow the four steps: public URL, Amazon sign-in,
   your Alexa skill, your Echos.

Settings you change in the web UI, the Amazon sign-in and the signing secret are stored in the
app's data folder and are part of Home Assistant backups.

## Public stream URL

Echos only play audio from public HTTPS addresses, so port 8099 must be reachable over HTTPS.
With the **Cloudflared** app:

- Add the hostname under **Additional hosts** in the Cloudflared app's options and restart it.
  Cloudflared creates the DNS entry itself:

  ```yaml
  additional_hosts:
    - hostname: airplay.example.com
      service: http://172.30.32.1:8099
  ```

  `172.30.32.1` is how apps reach the Home Assistant host, the same address you would use for any
  other app that runs on the host network. The IP address of your Home Assistant works as well.
  `localhost` does not: the Cloudflared app runs in its own container. Use `http://`, Cloudflare
  already serves HTTPS to the Echo.

- Keep the default **Trusted proxies** (`172.30.33.0/24`, the network the Cloudflared app runs in).
  Without it the bridge ignores `cf-connecting-ip` and refuses the Echo's requests.
- Leave **Public listener address** at `0.0.0.0`. `127.0.0.1` would make port 8099 unreachable for
  the Cloudflared app.
- Enter the HTTPS URL in the web UI, or in the **Public base URL** option.

The **Trusted proxies** option of this app is not the same as the trusted proxies of Home
Assistant's HTTP server (`http:` in `configuration.yaml`, or **Settings → System → Network**). That
one lets Home Assistant accept the Cloudflared app; this one lets the bridge believe the client
address Cloudflared forwards. Ranges you added there, such as `172.30.232.0/24`, are not needed
here. Only add ranges whose containers really connect to port 8099.

## Echos in other languages

The bridge starts the skill on an Echo with a spoken-style text command in that Echo's
language, which it reads from your Amazon account: "öffne …" on a German Echo, "open …" on an
English one. The skill needs every language your Echos use:

1. In the web UI, step 3 lists those languages. Add each one to the skill in the Alexa
   developer console and paste its interaction model, then press **Save** and **Build**.
2. Use an invocation name in that language, for example `meine klangbrücke`. If all your Echos
   speak German, the compound word `klangbrücke` works too.
3. In step 4, press **Identify** again on each Echo.

If an Echo's language is read wrong, set it under **Settings → Language**. If the Echo still
doesn't open the skill, try another phrase with the **Launch phrase** option, for example
`starte {name}`.

## Configuration

All options are optional.

| Option                | Default                                | Meaning                                                 |
| --------------------- | -------------------------------------- | ------------------------------------------------------- |
| `log_level`           | `info`                                 | `debug`, `info`, `warn` or `error`                      |
| `public_base_url`     |                                        | HTTPS URL of the public port; locks the field in the UI |
| `public_bind`         | `0.0.0.0`                              | Address the public port listens on                      |
| `client_ip_header`    | `cf-connecting-ip`                     | Header with the client address, or `none`               |
| `trusted_proxies`     | `127.0.0.1`, `::1`, `172.30.33.0/24`   | Proxies allowed to set that header                      |
| `public_ip_trace_url` | `https://cloudflare.com/cdn-cgi/trace` | Where the bridge learns its public IP                   |
| `avahi_interfaces`    | default route's interface              | Interfaces to announce the AirPlay receivers on         |
| `launch_phrase`       | follows each Echo's language           | Phrase that starts the skill, e.g. `starte {name}`      |

## Ports

The app uses the host network, so these ports are fixed:

| Port                   | Use                                         |
| ---------------------- | ------------------------------------------- |
| 8098/tcp               | Web UI. Home network only, it has no login. |
| 8099/tcp               | Public stream (only `/play.mp3`)            |
| 3456/tcp               | Amazon sign-in proxy, used while signing in |
| 7000+                  | AirPlay receivers, one port per Echo        |
| 319, 320/udp, 5353/udp | NQPTP and mDNS                              |

## Known limitations

- The app starts its own mDNS responder (Avahi) and NQPTP. Home Assistant OS always runs its own
  mDNS on UDP 5353 (for `homeassistant.local` and discovery); the app shares that port, which is
  expected. Another app that uses UDP 319 or 320 (for example an AirPlay 2 or PTP service) does
  conflict: the web UI's checks show a warning, and you have to stop the other app.
- Home Assistant OS on a virtual machine needs a bridged network adapter, so that the iPhone
  can see the receivers.
- Never publish port 8098 to the internet.
