import { BANNED_PATTERNS, BANNED_PHRASES, BANNED_WORDS } from "./bans.ts";

export interface VoiceProblem {
  readonly rule: string;
  readonly excerpt: string;
}

/** Prose only: code, URLs and markup are not Omar's voice. */
export const extractProse = (markdown: string): string =>
  markdown
    .replaceAll(/^```[\s\S]*?^```/gmu, " ")
    .replaceAll(/`[^`]*`/gu, " ")
    .replaceAll(/!?\[([^\]\n]{0,300})\]\([^)\n]{0,500}\)/gu, "$1")
    .replaceAll(/<[^>\n]{1,300}>/gu, " ")
    .replaceAll(/https?:\/\/\S+/gu, " ");

const extractExcerpt = (text: string, index: number): string =>
  text.slice(Math.max(0, index - 30), index + 30).trim();

const escapeRegExp = (text: string): string => text.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");

const findAll = (lower: string, rule: string, pattern: RegExp): readonly VoiceProblem[] =>
  [...lower.matchAll(new RegExp(pattern.source, "gu"))].map((match) => ({
    rule,
    excerpt: extractExcerpt(lower, match.index),
  }));

const findWords = (lower: string): readonly VoiceProblem[] =>
  BANNED_WORDS.flatMap((word) =>
    findAll(lower, `word:${word}`, new RegExp(`(?<![\\w-])${escapeRegExp(word)}(?![\\w-])`, "u")),
  );

const findPhrases = (lower: string): readonly VoiceProblem[] =>
  BANNED_PHRASES.flatMap((phrase) =>
    findAll(lower, `phrase:${phrase}`, new RegExp(escapeRegExp(phrase), "u")),
  );

const findPatterns = (lower: string): readonly VoiceProblem[] =>
  BANNED_PATTERNS.flatMap(({ name, pattern }) => findAll(lower, `pattern:${name}`, pattern));

export const lintVoice = (prose: string): readonly VoiceProblem[] => {
  const lower = prose.toLowerCase();
  return [...findWords(lower), ...findPhrases(lower), ...findPatterns(lower)];
};
