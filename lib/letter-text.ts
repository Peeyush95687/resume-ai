/** Shared by server and browser code (no "server-only"). */
export type LetterBody = {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
};

/** The letter as plain text, for copy / .txt download / AI context. */
export function letterToText(l: LetterBody) {
  return [l.greeting, ...l.paragraphs, `${l.closing}\n${l.signature}`].join("\n\n");
}
