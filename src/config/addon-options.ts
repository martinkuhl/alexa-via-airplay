import fs from "node:fs";
import path from "node:path";
import { readTextIfExists } from "../lib/files.ts";
import { errorMessage } from "../lib/errors.ts";
import { logger } from "../lib/log.ts";
import { ADDON_OPTION_ENV, ADDON_OPTIONS_FILE, DEFAULT_DATA_DIR } from "./constants.ts";
import { envString } from "./env.ts";

function optionText(value: unknown): string | undefined {
  if (Array.isArray(value)) return value.map(String).join(",").trim() || undefined;
  if (typeof value === "string") return value.trim() || undefined;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return undefined;
}

export function optionsToEnv(options: unknown): Record<string, string> {
  if (typeof options !== "object" || options === null || Array.isArray(options)) return {};
  const values = options as Record<string, unknown>;
  const env: Record<string, string> = {};
  for (const [option, name] of Object.entries(ADDON_OPTION_ENV)) {
    const text = optionText(values[option]);
    if (text !== undefined) env[name] = text;
  }
  return env;
}

export function applyAddonOptions(file = addonOptionsFile()): void {
  const raw = readTextIfExists(file);
  if (raw === undefined) return;
  try {
    for (const [name, value] of Object.entries(optionsToEnv(JSON.parse(raw)))) {
      if (envString(name) === undefined) process.env[name] = value;
    }
  } catch (err) {
    logger("config").warn("ignoring unreadable add-on options", { file, error: errorMessage(err) });
  }
}

export function isHomeAssistantApp(file = addonOptionsFile()): boolean {
  return fs.existsSync(file);
}

function addonOptionsFile(): string {
  return path.join(envString("DATA_DIR") ?? DEFAULT_DATA_DIR, ADDON_OPTIONS_FILE);
}
