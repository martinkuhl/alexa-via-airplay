import {
  AMAZON_PAGE_LOCALES,
  INVOCATION_NAME_PLACEHOLDER,
  SKILL_LANGUAGES,
  SKILL_LOCALES,
} from "../constants.ts";
import type { SkillLanguage, SkillLocale } from "../types.ts";

export function isSkillLocale(value: unknown): value is SkillLocale {
  return typeof value === "string" && Object.hasOwn(SKILL_LOCALES, value);
}

export function skillLanguage(locale: SkillLocale): SkillLanguage {
  return SKILL_LANGUAGES[locale.slice(0, 2)] ?? SKILL_LANGUAGES.en;
}

export function launchWords(language: SkillLanguage): string[] {
  return language.launch.replace(INVOCATION_NAME_PLACEHOLDER, " ").trim().split(/\s+/);
}

export function suggestedLocales(amazonPage: string | null | undefined): readonly SkillLocale[] {
  return (amazonPage && AMAZON_PAGE_LOCALES[amazonPage]) || [];
}
