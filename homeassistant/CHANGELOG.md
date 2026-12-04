# Changelog

## Unreleased

- An Echo whose skill ID was learned for another speaker is fixed by pressing **Identify** on it. Before, it stayed "Not identified" and its stream was refused with `no-session`.

## 0.1.1

- Non-English Echos: choose their language in step 3 (**Alexa skill → Create**), paste the interaction model again, then press **Identify** ([#2](https://github.com/btreitz/alexa-via-airplay/issues/2)).
- New option `launch_phrase` to replace the phrase that starts the skill, e.g. `starte {name}`.

## 0.1.0

- First release of the Home Assistant app.
