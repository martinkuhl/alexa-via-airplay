# Changelog

## 0.1.7

- Shairport Sync 5.8.2 (from 5.8.1), with more security fixes against malformed AirPlay data and a fix for an over-strict session check that occasionally caused problems.
- The Amazon connection uses alexa-remote2 9.0.0 (from 8.1.1). When refreshing the Amazon session fails but the session is still valid, the app keeps using it instead of reporting "Couldn't renew the Amazon session". Signing in to Amazon works as before: the fix that keeps Amazon's sign-in page working through the app is now part of alexa-cookie2 itself.
- The app's internal event broker (aedes 2.1.0, from 1.2.0) includes a fix for a high-severity denial-of-service issue ([GHSA-pxv9-wgpm-p888](https://github.com/moscajs/aedes/security/advisories/GHSA-pxv9-wgpm-p888)). The broker only accepts connections from the same host.
- Updated the web interface's framework (Next.js 16.5.1), components (Radix UI) and icons (Lucide).

## 0.1.6

- Shairport Sync 5.8.1 (from 5.6.3), with security fixes: stricter checks against memory allocation and out-of-bounds problems from malformed AirPlay data. Shairport Sync now publishes its AirPlay services over mDNS in a new way; all your Echos should still show up in the AirPlay menu as before.
- The app now lives in the repository [martinkuhl/ha-repository](https://github.com/martinkuhl/ha-repository), together with Vaultwarden. Installs from the alexa-via-airplay repository no longer get updates: export the settings under **Settings → Move to another host**, install the app from ha-repository, import them there and sign in to Amazon again.

## 0.1.5

- Shairport Sync 5.6.3 (from 5.6), including a security fix for malformed DACP data ([GHSA-vfxr-hxq9-9h35](https://github.com/mikebrady/shairport-sync/security/advisories/GHSA-vfxr-hxq9-9h35)), a fix for AirPlay setup on hosts with many network interfaces, and a fix for audio going silent after about 12.5 hours of play.
- Updated the web interface's components (Radix UI) and icons (Lucide).

## 0.1.4

- Each Echo starts the skill in its own language, which the bridge reads from your Amazon account, so Echos in different languages work side by side ([upstream #3](https://github.com/btreitz/alexa-via-airplay/pull/3)). Step 3 lists every language the skill needs, each with its own interaction model: add any missing language to the skill and paste its model. A language other than English (US) that you chose before stays set under **Settings → Language**; pick **Each Echo's own language** there to switch.
- Invocation names may contain apostrophes. New names can't contain the wake words "computer" or "ziggy", or words Alexa uses to start skills; saved names keep working.
- The Amazon sign-in survives a network outage: when the regular session renewal fails, the bridge retries by itself after 1, 5, 15 and then every 60 minutes. Before, the Echos stopped starting by themselves until you signed in again ([upstream #4](https://github.com/btreitz/alexa-via-airplay/pull/4)).
- Updated the Node build image and shadcn.

## 0.1.3

- Sharing UDP 5353 with Home Assistant OS's own mDNS no longer counts as a problem. The startup log no longer shows Avahi's "another mDNS stack" and "No NSS support" warnings.

## 0.1.2

- An Echo whose skill ID was learned for another speaker is fixed by pressing **Identify** on it. Before, it stayed "Not identified" and its stream was refused with `no-session`.
- Updated dependencies, including security fixes in the Amazon sign-in proxy and in Next.js.

## 0.1.1

- Non-English Echos: choose their language in step 3 (**Alexa skill → Create**), paste the interaction model again, then press **Identify** ([#2](https://github.com/btreitz/alexa-via-airplay/issues/2)).
- New option `launch_phrase` to replace the phrase that starts the skill, e.g. `starte {name}`.

## 0.1.0

- First release of the Home Assistant app.
