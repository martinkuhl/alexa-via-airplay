import {
  INVOCATION_NAME_PLACEHOLDER,
  MAX_INVOCATION_NAME_LENGTH,
  RESERVED_INVOCATION_WORDS,
} from "../constants.ts";
import type { SkillLanguage, SkillLocale } from "../types.ts";
import { launchWords, skillLanguage } from "./locale.ts";

function shapeError({ minWords, word }: SkillLanguage): Error {
  const letters = word.unicode ? "letters" : "letters a–z";
  return new Error(
    minWords > 1
      ? `The invocation name needs at least two words, using only ${letters} and spaces`
      : `The invocation name may only use ${letters} and spaces`,
  );
}

function listWords(words: string[]): string {
  return `${words.slice(0, -1).join(", ")} or ${words.at(-1)}`;
}

export function validateInvocationName(input: string, locale: SkillLocale): string {
  const language = skillLanguage(locale);
  const name = input.trim().toLowerCase().replace(/\s+/g, " ");
  const words = name.split(" ");
  const shapeOk = words.length >= language.minWords && words.every((w) => language.word.test(w));
  if (!shapeOk || name.length > MAX_INVOCATION_NAME_LENGTH) throw shapeError(language);
  const forbidden = [...RESERVED_INVOCATION_WORDS, ...launchWords(language)];
  if (words.some((w) => forbidden.includes(w))) {
    throw new Error(`The invocation name must not contain ${listWords(forbidden)}`);
  }
  return name;
}

export function launchPhrase(
  invocationName: string,
  locale: SkillLocale,
  template?: string,
): string {
  const name = validateInvocationName(invocationName, locale);
  return (template ?? skillLanguage(locale).launch).replace(
    INVOCATION_NAME_PLACEHOLDER,
    () => name,
  );
}
