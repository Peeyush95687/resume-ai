"use client";

import { useState, useTransition } from "react";
import { Check, Copy, Download, FileDown, Loader2, Save, Sparkles } from "lucide-react";
import { letterToText, type LetterBody } from "@/lib/letter-text";
import { saveCoverLetter } from "@/app/cover-letter/[id]/actions";

const quickEdits = ["Make it shorter", "More confident", "More specific to the company", "Simpler words"];

/**
 * Editable cover letter. Every paragraph can be edited by hand or rewritten
 * by AI. On screen it is a form; when printed ("Download PDF") only the
 * clean letter text is shown.
 */
export function CoverLetterEditor({
  id,
  initial,
  fileName,
  rewritesLeft: initialRewritesLeft,
}: {
  id: string;
  initial: LetterBody;
  fileName: string;
  rewritesLeft: number;
}) {
  const [letter, setLetter] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [saving, startSaving] = useTransition();
  const [busyIndex, setBusyIndex] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [rewritesLeft, setRewritesLeft] = useState(initialRewritesLeft);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  function update(patch: Partial<LetterBody>) {
    setLetter((l) => ({ ...l, ...patch }));
    setDirty(true);
  }

  function setParagraph(i: number, text: string) {
    update({ paragraphs: letter.paragraphs.map((p, j) => (j === i ? text : p)) });
  }

  function save() {
    setError("");
    startSaving(async () => {
      try {
        await saveCoverLetter(id, letter);
        setDirty(false);
      } catch {
        setError("Could not save. Please try again.");
      }
    });
  }

  async function rewrite(index: number, instruction: string) {
    if (!instruction.trim()) return;
    setBusyIndex(index);
    setError("");
    try {
      const res = await fetch(`/api/cover-letter/${id}/rewrite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paragraphs: letter.paragraphs, index, instruction }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Rewrite failed.");
      // The server saved all paragraphs (including unsaved hand edits) with this rewrite in place
      setLetter((l) => ({ ...l, paragraphs: l.paragraphs.map((p, j) => (j === index ? data.paragraph : p)) }));
      setRewritesLeft(data.rewritesLeft);
      setOpenIndex(null);
      setCustom("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Rewrite failed.");
    } finally {
      setBusyIndex(null);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(letterToText(letter));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadTxt() {
    const blob = new Blob([letterToText(letter)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${fileName}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function downloadPdf() {
    const oldTitle = document.title;
    document.title = fileName; // becomes the default PDF file name
    window.print();
    document.title = oldTitle;
  }

  const field =
    "w-full resize-none rounded-lg border border-transparent bg-transparent p-2 leading-relaxed outline-none [field-sizing:content] hover:border-border focus:border-primary";

  return (
    <>
      <section className="rounded-xl border border-border bg-card print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
          <h2 className="text-lg font-semibold">Your letter</h2>
          <div className="flex flex-wrap gap-2">
            <ToolbarButton onClick={save} disabled={!dirty || saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {dirty ? "Save edits" : "Saved"}
            </ToolbarButton>
            <ToolbarButton onClick={copy}>
              {copied ? <Check className="h-4 w-4 text-good" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </ToolbarButton>
            <ToolbarButton onClick={downloadTxt}>
              <FileDown className="h-4 w-4" /> .txt
            </ToolbarButton>
            <ToolbarButton onClick={downloadPdf}>
              <Download className="h-4 w-4" /> PDF
            </ToolbarButton>
          </div>
        </div>

        {error && <p className="mx-4 mt-4 rounded-lg bg-bad/10 p-3 text-sm text-bad">{error}</p>}

        <div className="space-y-2 p-4 sm:p-6">
          <input value={letter.greeting} onChange={(e) => update({ greeting: e.target.value })} className={field} />

          {letter.paragraphs.map((p, i) => (
            <div key={i} className="group relative">
              <textarea
                value={p}
                onChange={(e) => setParagraph(i, e.target.value)}
                disabled={busyIndex === i}
                className={`${field} ${busyIndex === i ? "animate-pulse opacity-60" : ""}`}
              />
              <div className="flex flex-wrap items-center gap-2 px-2">
                {openIndex === i ? (
                  <>
                    {quickEdits.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={busyIndex !== null}
                        onClick={() => rewrite(i, q)}
                        className="rounded-full border border-border px-3 py-1 text-xs hover:border-primary hover:text-primary disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                    <form
                      className="flex flex-1 gap-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        rewrite(i, custom);
                      }}
                    >
                      <input
                        value={custom}
                        onChange={(e) => setCustom(e.target.value)}
                        placeholder="Or say how to change it…"
                        maxLength={500}
                        className="min-w-40 flex-1 rounded-full border border-border bg-transparent px-3 py-1 text-xs outline-none focus:border-primary"
                      />
                    </form>
                    <button type="button" onClick={() => setOpenIndex(null)} className="text-xs text-muted">
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busyIndex !== null || rewritesLeft <= 0}
                    onClick={() => {
                      setOpenIndex(i);
                      setCustom("");
                    }}
                    className="flex items-center gap-1 text-xs text-muted opacity-0 transition group-hover:opacity-100 focus:opacity-100 hover:text-primary disabled:hidden"
                  >
                    {busyIndex === i ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    Rewrite with AI
                  </button>
                )}
              </div>
            </div>
          ))}

          <input value={letter.closing} onChange={(e) => update({ closing: e.target.value })} className={field} />
          <input value={letter.signature} onChange={(e) => update({ signature: e.target.value })} className={field} />
        </div>

        <p className="border-t border-border px-6 py-3 text-xs text-muted">
          Hover a paragraph to rewrite it with AI · {rewritesLeft} AI rewrites left · Replace any [placeholders]
          before sending
        </p>
      </section>

      {/* Print-only version: just the letter, for "Download PDF" */}
      <article className="hidden whitespace-pre-wrap font-serif text-[11pt] leading-relaxed text-black print:block">
        {letterToText(letter)}
      </article>
    </>
  );
}

function ToolbarButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
  return (
    <button
      type="button"
      {...props}
      className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium hover:border-primary hover:text-primary disabled:opacity-60 disabled:hover:border-border disabled:hover:text-current"
    >
      {children}
    </button>
  );
}
