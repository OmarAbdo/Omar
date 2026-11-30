const WORDS_PER_MINUTE = 230;

export const countReadingMinutes = (markdown: string): number => {
  const prose = markdown.replaceAll(/```[\s\S]*?```/gu, " ");
  const words = prose.split(/\s+/u).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
};
