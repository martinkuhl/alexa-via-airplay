"use client";

import type { FormEvent } from "react";
import { skillLanguage } from "@bridge/alexa/skill/locale.ts";
import { Disclosure } from "@/components/common/layout/disclosure";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useBridge } from "@/hooks/use-bridge";
import { useSyncedState } from "@/hooks/use-synced-state";
import { api, type SkillLocale } from "@/lib/api";

function nameRule(skillLocale: SkillLocale): string {
  const words = skillLanguage(skillLocale).minWords > 1 ? "Two or more words" : "One or more words";
  return `${words} in the language of your Echos that no other skill uses.`;
}

export function InvocationNameForm({
  invocationName,
  skillLocale,
  launchPhrase,
}: {
  invocationName: string;
  skillLocale: SkillLocale;
  launchPhrase: string | undefined;
}) {
  const { run } = useBridge();
  const [name, setName, form] = useSyncedState(invocationName);

  async function save(e: FormEvent) {
    e.preventDefault();
    await run(
      () => api.updateSettings({ invocationName: name }),
      "Saved: paste the new interaction model",
    );
    form.reset();
  }

  return (
    <Disclosure title="Change the invocation name">
      <form onSubmit={save}>
        <Field>
          <FieldLabel htmlFor="invocation">Invocation name</FieldLabel>
          <div className="flex gap-2">
            <Input
              id="invocation"
              required
              autoComplete="off"
              spellCheck={false}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" variant="outline" disabled={!form.dirty}>
              Save
            </Button>
          </div>
          <FieldDescription>
            {nameRule(skillLocale)}{" "}
            {launchPhrase && <>The bridge says &quot;{launchPhrase}&quot; to start the skill. </>}
            After a change, paste the interaction model again.
          </FieldDescription>
        </Field>
      </form>
    </Disclosure>
  );
}
