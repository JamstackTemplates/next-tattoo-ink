export type HeadlineTone = 'solid' | 'outline' | 'neon';

export interface HeadlineLine {
  text: string;
  tone: HeadlineTone;
}

/**
 * Splits a single hero headline string into styled display lines:
 * first line solid bone, middle line(s) hollow outline, final line red neon.
 * Handles multi-sentence headlines as well as headlines with no sentence stops.
 */
export function splitHeadlineLines(headline: string): HeadlineLine[] {
  const trimmed = headline.trim();
  if (!trimmed) return [];

  const sentences = (trimmed.match(/[^.!?]+[.!?]*/g) ?? [trimmed])
    .map(part => part.trim())
    .filter(Boolean);

  let lines: string[];
  if (sentences.length >= 2) {
    lines = sentences;
  } else {
    const words = trimmed.split(/\s+/);
    if (words.length <= 2) {
      lines = [trimmed];
    } else {
      const mid = Math.ceil(words.length / 2);
      lines = [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
    }
  }

  return lines.map((text, index) => {
    if (lines.length === 1 || index === lines.length - 1) return { text, tone: 'neon' };
    if (index === 0) return { text, tone: 'solid' };
    return { text, tone: 'outline' };
  });
}
