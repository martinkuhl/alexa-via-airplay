# Changelog

## Unreleased

- The Amazon sign-in survives a network outage: when the regular session renewal fails, the bridge retries by itself after 1, 5, 15 and then every 60 minutes. Before, the Echos stopped starting by themselves until you signed in again ([upstream #4](https://github.com/btreitz/alexa-via-airplay/pull/4)).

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
