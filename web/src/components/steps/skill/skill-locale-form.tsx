"use client";

import { SKILL_LOCALES } from "@bridge/alexa/constants.ts";
import { suggestedLocales } from "@bridge/alexa/skill/locale.ts";
import { StatusLine } from "@/components/common/status/status-line";
import { OptionSelect } from "@/components/settings/controls/option-select";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { useBridge } from "@/hooks/use-bridge";
import { api, type SkillLocale } from "@/lib/api";

const OPTIONS = (Object.keys(SKILL_LOCALES) as SkillLocale[]).map((value) => ({
  value,
  label: SKILL_LOCALES[value],
}));

export function SkillLocaleForm({
  skillLocale,
  amazonPage,
}: {
  skillLocale: SkillLocale;
  amazonPage: string | null;
}) {
  const { run } = useBridge();
  const suggested = suggestedLocales(amazonPage);

  return (
    <Field>
      <FieldLabel htmlFor="skill-locale">Language of your Echos</FieldLabel>
      <OptionSelect
        id="skill-locale"
        value={skillLocale}
        options={OPTIONS}
        onChange={(next) =>
          run(
            () => api.updateSettings({ skillLocale: next }),
            "Saved: paste the interaction model again",
          )
        }
      />
      <FieldDescription>
        Use it as the skill&apos;s primary locale. The bridge starts the skill in this language,
        e.g. &quot;öffne …&quot; on German Echos.
      </FieldDescription>
      {suggested.length > 0 && !suggested.includes(skillLocale) && (
        <StatusLine tone="warn">
          Echos on {amazonPage} usually speak{" "}
          {suggested.map((locale) => SKILL_LOCALES[locale]).join(" or ")}.
        </StatusLine>
      )}
    </Field>
  );
}
