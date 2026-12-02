import "server-only";
import { extractText, getDocumentProxy } from "unpdf";

/** Pull plain text out of a PDF file. */
export async function pdfToText(file: File): Promise<string> {
  const buffer = new Uint8Array(await file.arrayBuffer());
  const pdf = await getDocumentProxy(buffer);
  const { text } = await extractText(pdf, { mergePages: true });
  return text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
