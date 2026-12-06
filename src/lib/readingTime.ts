const WORDS_PER_MINUTE = 200;

/** Entfernt Markdown-/HTML-Grundgerüst, damit nur Fließtext zählt. */
function plainText(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|-]/g, ' ');
}

/** Lesezeit in Minuten, mindestens 1. */
export function readingTime(body: string): number {
  const words = plainText(body).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
