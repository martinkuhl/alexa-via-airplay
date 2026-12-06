import type { SkillLanguage, SkillLocale } from "./types.ts";

export const COMMAND_TIMEOUT_MS = 15_000;
export const AUTH_REFRESH_MS = 25 * 60_000;
export const WARM_MIN_INTERVAL_MS = 30_000;
export const VOLUME_GAP_MS = 1000;
export const MIN_VOLUME = 0;
export const MAX_VOLUME = 100;
export const HTTPS_KEEP_ALIVE_MS = 60_000;
export const SESSION_FILE_MODE = 0o600;
export const SESSION_REFRESH_MS = 4 * 24 * 60 * 60_000;
export const RECONNECT_BACKOFF_MS = [60_000, 5 * 60_000, 15 * 60_000, 60 * 60_000];
export const REFRESH_QUIET_MS = 2 * 60_000;

export const AMAZON_PAGES = [
  "amazon.com",
  "amazon.ca",
  "amazon.com.mx",
  "amazon.com.br",
  "amazon.co.uk",
  "amazon.de",
  "amazon.fr",
  "amazon.it",
  "amazon.es",
  "amazon.nl",
  "amazon.in",
  "amazon.co.jp",
  "amazon.com.au",
] as const;

export const EXCLUDED_DEVICE_FAMILIES = new Set(["WHA", "UNKNOWN", "VOX", "TABLET", "MSHOP"]);
export const AUDIO_PLAYER_CAPABILITY = "AUDIO_PLAYER";
export const LOGIN_URL_PATTERN = /Please open (http:\/\/\S+?)\/? with your browser/;
export const PROXY_LISTEN_BIND = "0.0.0.0";

export const SKILL_REPORT_TIMEOUT_MS = 1500;
export const MAX_INVOCATION_NAME_LENGTH = 50;
export const RESERVED_INVOCATION_WORDS = ["alexa", "amazon", "echo", "skill", "app"];
export const INVOCATION_NAME_PLACEHOLDER = "{name}";

export const SKILL_LOCALES = {
  "en-US": "English (US)",
  "en-GB": "English (UK)",
  "en-CA": "English (CA)",
  "en-AU": "English (AU)",
  "en-IN": "English (IN)",
  "de-DE": "German (DE)",
  "fr-FR": "French (FR)",
  "fr-CA": "French (CA)",
  "it-IT": "Italian (IT)",
  "es-ES": "Spanish (ES)",
  "es-MX": "Spanish (MX)",
  "es-US": "Spanish (US)",
  "pt-BR": "Portuguese (BR)",
  "nl-NL": "Dutch (NL)",
  "ja-JP": "Japanese (JP)",
  "hi-IN": "Hindi (IN)",
} as const;

export const DEFAULT_SKILL_LOCALE: SkillLocale = "en-US";

const LETTERS_A_TO_Z = /^[a-z]+$/;
const ANY_LETTERS = /^[\p{L}\p{M}]+$/u;

export const SKILL_LANGUAGES: Readonly<Record<string, SkillLanguage>> = {
  en: {
    launch: "open {name}",
    playSamples: ["play", "start", "start playing", "resume playing"],
    help: "This speaker plays what you send to it with AirPlay. Start AirPlay on your phone or computer.",
    minWords: 2,
    word: LETTERS_A_TO_Z,
  },
  de: {
    launch: "öffne {name}",
    playSamples: ["spiel", "starte", "abspielen", "weiterspielen"],
    help: "Dieser Lautsprecher spielt ab, was du per AirPlay sendest. Starte AirPlay auf deinem iPhone, iPad oder Mac.",
    minWords: 1,
    word: ANY_LETTERS,
  },
  fr: {
    launch: "ouvre {name}",
    playSamples: ["joue", "démarre", "lance la lecture", "reprends la lecture"],
    help: "Cette enceinte joue ce que tu lui envoies avec AirPlay. Lance AirPlay sur ton iPhone, ton iPad ou ton Mac.",
    minWords: 2,
    word: ANY_LETTERS,
  },
  it: {
    launch: "apri {name}",
    playSamples: ["riproduci", "avvia", "inizia", "riprendi la riproduzione"],
    help: "Questo altoparlante riproduce ciò che invii con AirPlay. Avvia AirPlay sul tuo iPhone, iPad o Mac.",
    minWords: 2,
    word: ANY_LETTERS,
  },
  es: {
    launch: "abre {name}",
    playSamples: ["reproduce", "empieza", "comienza", "sigue reproduciendo"],
    help: "Este dispositivo reproduce lo que envías con AirPlay. Inicia AirPlay en tu iPhone, iPad o Mac.",
    minWords: 2,
    word: ANY_LETTERS,
  },
  pt: {
    launch: "abre {name}",
    playSamples: ["toca", "começa", "inicia", "continua tocando"],
    help: "Este dispositivo toca o que você envia pelo AirPlay. Inicie o AirPlay no seu iPhone, iPad ou Mac.",
    minWords: 2,
    word: ANY_LETTERS,
  },
  nl: {
    launch: "open {name}",
    playSamples: ["speel", "start", "afspelen", "verder spelen"],
    help: "Deze speaker speelt af wat je met AirPlay stuurt. Start AirPlay op je iPhone, iPad of Mac.",
    minWords: 2,
    word: ANY_LETTERS,
  },
  ja: {
    launch: "{name}を開いて",
    playSamples: ["再生", "再生して", "スタート", "続けて"],
    help: "このスピーカーは AirPlay で送った音声を再生します。iPhone、iPad、または Mac で AirPlay を開始してください。",
    minWords: 1,
    word: ANY_LETTERS,
  },
  hi: {
    launch: "{name} खोलो",
    playSamples: ["चलाओ", "बजाओ", "शुरू करो", "फिर से चलाओ"],
    help: "यह स्पीकर वह चलाता है जो आप AirPlay से भेजते हैं। अपने iPhone, iPad या Mac पर AirPlay शुरू करें।",
    minWords: 2,
    word: ANY_LETTERS,
  },
};

export const AMAZON_PAGE_LOCALES: Readonly<Record<string, readonly SkillLocale[]>> = {
  "amazon.com": ["en-US", "es-US"],
  "amazon.ca": ["en-CA", "fr-CA"],
  "amazon.com.mx": ["es-MX"],
  "amazon.com.br": ["pt-BR"],
  "amazon.co.uk": ["en-GB"],
  "amazon.de": ["de-DE"],
  "amazon.fr": ["fr-FR"],
  "amazon.it": ["it-IT"],
  "amazon.es": ["es-ES"],
  "amazon.nl": ["nl-NL"],
  "amazon.in": ["en-IN", "hi-IN"],
  "amazon.co.jp": ["ja-JP"],
  "amazon.com.au": ["en-AU"],
};

export const BUILT_IN_INTENTS = [
  "AMAZON.CancelIntent",
  "AMAZON.HelpIntent",
  "AMAZON.StopIntent",
  "AMAZON.NavigateHomeIntent",
  "AMAZON.FallbackIntent",
  "AMAZON.PauseIntent",
  "AMAZON.ResumeIntent",
  "AMAZON.NextIntent",
  "AMAZON.PreviousIntent",
  "AMAZON.StartOverIntent",
  "AMAZON.RepeatIntent",
  "AMAZON.LoopOnIntent",
  "AMAZON.LoopOffIntent",
  "AMAZON.ShuffleOnIntent",
  "AMAZON.ShuffleOffIntent",
];
