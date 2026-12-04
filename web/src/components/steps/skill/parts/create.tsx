import { ExternalLinkIcon } from "lucide-react";
import { SKILL_LOCALES } from "@bridge/alexa/constants.ts";
import { DefinitionList } from "@/components/common/layout/definition-list";
import { ExternalLink } from "@/components/common/links/external-link";
import { Instructions } from "@/components/steps/skill/instructions";
import { SkillLocaleForm } from "@/components/steps/skill/skill-locale-form";
import type { SkillLocale } from "@/lib/api";
import { DEVELOPER_CONSOLE_URL, TEXT_LINK_CLASS } from "@/lib/constants";
import type { Fact } from "@/lib/types";

function choices(skillLocale: SkillLocale): Fact[] {
  return [
    ["Name", "Anything, e.g. Sound Bridge"],
    ["Primary locale", `${SKILL_LOCALES[skillLocale]}, the language of your Echos`],
    ["Experience", "Other"],
    ["Model", "Custom"],
    ["Hosting", "Alexa-hosted (Node.js)"],
    ["Template", "Start from Scratch"],
  ];
}

export function CreatePart({
  skillLocale,
  amazonPage,
}: {
  skillLocale: SkillLocale;
  amazonPage: string | null;
}) {
  return (
    <div className="space-y-4">
      <SkillLocaleForm skillLocale={skillLocale} amazonPage={amazonPage} />
      <Instructions>
        <p>
          Open the{" "}
          <ExternalLink className={TEXT_LINK_CLASS} href={DEVELOPER_CONSOLE_URL}>
            Alexa developer console <ExternalLinkIcon className="inline size-3.5" />
          </ExternalLink>{" "}
          with the Amazon account that owns your Echos, choose <b>Create Skill</b> and pick:
        </p>
        <DefinitionList rows={choices(skillLocale)} />
      </Instructions>
    </div>
  );
}
