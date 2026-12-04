import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { afterEach, test } from "node:test";
import {
  applyAddonOptions,
  isHomeAssistantApp,
  optionsToEnv,
} from "../../src/config/addon-options.ts";
import { tempDir } from "../helpers.ts";

const TOUCHED = ["PUBLIC_BASE_URL", "TRUSTED_PROXIES", "LOG_LEVEL", "AVAHI_INTERFACES"];

const original = Object.fromEntries(TOUCHED.map((name) => [name, process.env[name]]));

afterEach(() => {
  for (const name of TOUCHED) {
    if (original[name] === undefined) delete process.env[name];
    else process.env[name] = original[name];
  }
});

function writeOptions(content: string): string {
  const file = path.join(tempDir(), "options.json");
  fs.writeFileSync(file, content);
  return file;
}

test("options map to environment variables, lists become comma-separated", () => {
  assert.deepEqual(
    optionsToEnv({
      public_base_url: " https://airplay.example.com ",
      trusted_proxies: ["127.0.0.1", "172.30.33.0/24"],
      log_level: "debug",
      launch_phrase: "starte {name}",
    }),
    {
      PUBLIC_BASE_URL: "https://airplay.example.com",
      TRUSTED_PROXIES: "127.0.0.1,172.30.33.0/24",
      LOG_LEVEL: "debug",
      LAUNCH_PHRASE: "starte {name}",
    },
  );
});

test("empty, null and unknown options are skipped", () => {
  assert.deepEqual(
    optionsToEnv({ public_base_url: "", avahi_interfaces: null, trusted_proxies: [], other: "x" }),
    {},
  );
  assert.deepEqual(optionsToEnv(null), {});
  assert.deepEqual(optionsToEnv(["a"]), {});
});

test("applying options sets variables that are unset or empty", () => {
  process.env.AVAHI_INTERFACES = "  ";
  applyAddonOptions(
    writeOptions('{"public_base_url":"https://a.example","avahi_interfaces":"eth0"}'),
  );
  assert.equal(process.env.PUBLIC_BASE_URL, "https://a.example");
  assert.equal(process.env.AVAHI_INTERFACES, "eth0");
});

test("an environment variable that is already set wins over the option", () => {
  process.env.PUBLIC_BASE_URL = "https://env.example";
  applyAddonOptions(writeOptions('{"public_base_url":"https://option.example"}'));
  assert.equal(process.env.PUBLIC_BASE_URL, "https://env.example");
});

test("a missing or invalid options file is ignored", () => {
  applyAddonOptions(path.join(tempDir(), "missing.json"));
  applyAddonOptions(writeOptions("{not json"));
  assert.equal(process.env.PUBLIC_BASE_URL, undefined);
});

test("the options file marks the Home Assistant app", () => {
  assert.equal(isHomeAssistantApp(writeOptions("{}")), true);
  assert.equal(isHomeAssistantApp(path.join(tempDir(), "missing.json")), false);
});
