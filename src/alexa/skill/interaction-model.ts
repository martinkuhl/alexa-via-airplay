import { BUILT_IN_INTENTS } from "../constants.ts";
import type { SkillLocale } from "../types.ts";
import { validateInvocationName } from "./invocation.ts";
import { skillLanguage } from "./locale.ts";

export function interactionModel(invocationName: string, locale: SkillLocale): string {
  const model = {
    interactionModel: {
      languageModel: {
        invocationName: validateInvocationName(invocationName, locale),
        intents: [
          { name: "PlayIntent", samples: skillLanguage(locale).playSamples },
          ...BUILT_IN_INTENTS.map((name) => ({ name, samples: [] })),
        ],
        types: [],
      },
    },
  };
  return `${JSON.stringify(model, null, 2)}\n`;
}
