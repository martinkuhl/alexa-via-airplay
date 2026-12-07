import { DEFAULT_SKILL_LOCALE } from "../alexa/language/constants.ts";
import { isSkillLocale } from "./validation.ts";

// Fork 0.1.1–0.1.3 stored one language for all Echos as `skillLocale` (default en-US). Any other
// value becomes the language override, so those setups keep starting the skill as before;
// clearing it under Settings → Language switches to each Echo's own language.
export function migrateSkillLocale<T extends Record<string, unknown>>(raw: T): T {
  if (!("skillLocale" in raw)) return raw;
  const { skillLocale, ...rest } = raw;
  const keep = isSkillLocale(skillLocale) && skillLocale !== DEFAULT_SKILL_LOCALE;
  const unset = rest.echoLocale === undefined || rest.echoLocale === null;
  return (unset && keep ? { ...rest, echoLocale: skillLocale } : rest) as T;
}
