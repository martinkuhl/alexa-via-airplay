import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { loadConfig } from "../../src/config/config.ts";

const original = process.env.LAUNCH_PHRASE;

afterEach(() => {
  if (original === undefined) delete process.env.LAUNCH_PHRASE;
  else process.env.LAUNCH_PHRASE = original;
});

test("the launch phrase is unset by default", () => {
  delete process.env.LAUNCH_PHRASE;
  assert.equal(loadConfig().launchPhrase, undefined);
});

test("a launch phrase needs the {name} placeholder", () => {
  process.env.LAUNCH_PHRASE = " starte {name} ";
  assert.equal(loadConfig().launchPhrase, "starte {name}");
  process.env.LAUNCH_PHRASE = "starte klangbrücke";
  assert.throws(() => loadConfig(), /LAUNCH_PHRASE must contain \{name\}/);
});
