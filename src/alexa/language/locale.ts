import type { AlexaDevice, Language, SkillLocale } from "../types.ts";
import { AMAZON_SITE_LOCALES, DEFAULT_SKILL_LOCALE, LOCALES, SKILL_LOCALES } from "./constants.ts";

const BY_LOWER_CASE = new Map<string, SkillLocale>(
  SKILL_LOCALES.map((locale) => [locale.toLowerCase(), locale]),
);

export function normalizeLocale(value: unknown): SkillLocale | null {
  if (typeof value !== "string") return null;
  const first = value.split(",")[0].trim().replace("_", "-").toLowerCase();
  return BY_LOWER_CASE.get(first) ?? null;
}

export function resolveLocale(
  deviceLocale: SkillLocale | null | undefined,
  override: SkillLocale | undefined,
  fallback: SkillLocale = DEFAULT_SKILL_LOCALE,
): SkillLocale {
  return override ?? deviceLocale ?? fallback;
}

export function siteLocale(amazonPage: string | undefined): SkillLocale {
  return (amazonPage && AMAZON_SITE_LOCALES[amazonPage]) || DEFAULT_SKILL_LOCALE;
}

export function languageOf(locale: SkillLocale): Language {
  return LOCALES[locale].language;
}

export function skillLocales(
  devices: AlexaDevice[],
  selectedSerials: string[],
  override: SkillLocale | undefined,
  fallback: SkillLocale = DEFAULT_SKILL_LOCALE,
): SkillLocale[] {
  const selected = devices.filter((device) => selectedSerials.includes(device.serial));
  const relevant = selected.length ? selected : devices;
  const locales = relevant.map((device) => resolveLocale(device.locale, override, fallback));
  return locales.length ? [...new Set(locales)] : [resolveLocale(null, override, fallback)];
}
