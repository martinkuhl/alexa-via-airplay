import { INVOCATION_WORD, MAX_INVOCATION_NAME_LENGTH, UNSPACED_SCRIPT } from "../constants.ts";
import {
  COMPOUND_WORD_LANGUAGES,
  LANGUAGES,
  NAME_PLACEHOLDER,
  RESERVED_WORDS,
} from "../language/constants.ts";
import { languageOf } from "../language/locale.ts";
import type { SkillLocale } from "../types.ts";

const LAUNCH_WORDS = Object.values(LANGUAGES).flatMap((language) => language.launchWords);

function normalizeInvocationName(input: string): string {
  return input.normalize("NFC").trim().toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ");
}

function hasEnoughWords(words: string[], compoundWord: boolean): boolean {
  return words.length >= 2 || compoundWord || UNSPACED_SCRIPT.test(words[0]);
}

// Fork: a single compound word ("klangbrücke") is valid when every skill language allows it.
export function allowsCompoundWord(locales: readonly SkillLocale[]): boolean {
  return (
    locales.length > 0 &&
    locales.every((locale) => COMPOUND_WORD_LANGUAGES.includes(languageOf(locale)))
  );
}

function foundIn(name: string, candidates: string[]): string | undefined {
  const parts = name.split(/[ ']/);
  return candidates.find((candidate) =>
    UNSPACED_SCRIPT.test(candidate) ? name.includes(candidate) : parts.includes(candidate),
  );
}

export function validateInvocationName(input: string, compoundWord = false): string {
  const name = normalizeInvocationName(input);
  const words = name.split(" ");
  if (
    !name ||
    name.length > MAX_INVOCATION_NAME_LENGTH ||
    !words.every((word) => INVOCATION_WORD.test(word)) ||
    !hasEnoughWords(words, compoundWord)
  ) {
    const shape = compoundWord ? "two words or one compound word" : "at least two words";
    throw new Error(
      `The invocation name needs ${shape}, using only letters, apostrophes and spaces`,
    );
  }
  const reserved = foundIn(name, RESERVED_WORDS);
  if (reserved) {
    throw new Error(
      `The invocation name must not contain "${reserved}": it's a wake word or a word Alexa reserves`,
    );
  }
  return name;
}

export function validateNewInvocationName(input: string, compoundWord = false): string {
  const name = validateInvocationName(input, compoundWord);
  const launchWord = foundIn(name, LAUNCH_WORDS);
  if (launchWord) {
    throw new Error(
      `The invocation name must not contain "${launchWord}": Alexa uses it to start skills`,
    );
  }
  return name;
}

// Fork: `override` is LAUNCH_PHRASE / the app's launch_phrase option, used for every Echo.
export function launchPhrase(
  invocationName: string,
  locale: SkillLocale,
  override?: string,
): string {
  const template = override ?? LANGUAGES[languageOf(locale)].launch;
  return template.replace(NAME_PLACEHOLDER, () => invocationName);
}
