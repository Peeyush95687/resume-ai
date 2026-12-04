"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, FileText, Loader2, X } from "lucide-react";

const steps = ["Reading your resume…", "Matching it to the job…", "Picking your strongest proof…", "Writing your letter…"];

const tones = [
  { value: "professional", label: "Professional" },
  { value: "enthusiastic", label: "Enthusiastic" },
  { value: "concise", label: "Concise" },
  { value: "startup", label: "Startup" },
];

type SavedResume = { id: string; label: string };

export function CoverLetterForm({
  savedResumes,
  defaultAnalysisId,
  defaultJobDescription,
}: {
  savedResumes: SavedResume[];
  defaultAnalysisId?: string;
  defaultJobDescription: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<"saved" | "upload">(savedResumes.length ? "saved" : "upload");
  const [analysisId, setAnalysisId] = useState(defaultAnalysisId ?? savedResumes[0]?.id ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState(defaultJobDescription);
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("short");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  function pickFile(f: File | undefined) {
    setError("");
    if (!f) return;
    if (f.type !== "application/pdf") return setError("Please choose a PDF file.");
    if (f.size > 4 * 1024 * 1024) return setError("File is too large (max 4 MB).");
    setFile(f);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (source === "upload" && !file) return setError("Please choose your resume first.");
    if (source === "saved" && !analysisId) return setError("Please pick a saved resume.");
    if (jobDescription.trim().length < 100) return setError("Please paste the full job description.");

    setLoading(true);
    setError("");
    setStep(0);
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 3500);

    try {
      const body = new FormData();
      if (source === "upload" && file) body.append("resume", file);
      else body.append("analysisId", analysisId);
      body.append("jobDescription", jobDescription);
      body.append("tone", tone);
      body.append("length", length);
      body.append("notes", notes);

      const res = await fetch("/api/cover-letter", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      router.push(`/cover-letter/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    } finally {
      clearInterval(timer);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      {/* 1. Resume */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Your resume</span>
          {savedResumes.length > 0 && (
            <div className="flex rounded-lg border border-border bg-card p-0.5 text-xs">
              {(["saved", "upload"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSource(s)}
                  className={`rounded-md px-3 py-1 ${source === s ? "bg-primary text-primary-foreground" : "text-muted"}`}
                >
                  {s === "saved" ? "Use a saved resume" : "Upload new PDF"}
                </button>
              ))}
            </div>
          )}
        </div>

        {source === "saved" ? (
          <select
            value={analysisId}
            onChange={(e) => setAnalysisId(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-card p-3 text-sm outline-none focus:border-primary"
          >
            {savedResumes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        ) : (
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              pickFile(e.dataTransfer.files[0]);
            }}
            className="mt-2 cursor-pointer rounded-xl border-2 border-dashed border-border bg-card p-8 text-center transition hover:border-primary"
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              hidden
              onChange={(e) => pickFile(e.target.files?.[0])}
            />
            {file ? (
              <div className="flex items-center justify-center gap-3">
                <FileText className="h-6 w-6 text-primary" />
                <span className="font-medium">{file.name}</span>
                <button
                  type="button"
                  aria-label="Remove file"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="text-muted hover:text-bad"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <FileUp className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-2 font-medium">Drag &amp; drop your resume here</p>
                <p className="text-sm text-muted">or click to browse · PDF, max 4 MB</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* 2. Job description */}
      <div>
        <label htmlFor="jd" className="text-sm font-medium">
          Job description
        </label>
        <textarea
          id="jd"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={8}
          placeholder="Paste the full job posting here…"
          className="mt-2 w-full rounded-xl border border-border bg-card p-4 text-sm outline-none focus:border-primary"
        />
      </div>

      {/* 3. Style */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className="text-sm font-medium">Tone</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {tones.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setTone(t.value)}
                className={`rounded-lg border px-3 py-2 text-sm ${
                  tone === t.value ? "border-primary bg-primary-soft text-primary" : "border-border bg-card"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="text-sm font-medium">Length</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { value: "short", label: "Short", hint: "~200 words" },
              { value: "medium", label: "Medium", hint: "~320 words" },
            ].map((l) => (
              <button
                key={l.value}
                type="button"
                onClick={() => setLength(l.value)}
                className={`rounded-lg border px-3 py-2 text-sm ${
                  length === l.value ? "border-primary bg-primary-soft text-primary" : "border-border bg-card"
                }`}
              >
                {l.label} <span className="block text-xs text-muted">{l.hint}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="text-sm font-medium">
          Anything to mention? <span className="text-muted">(optional)</span>
        </label>
        <input
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={1000}
          placeholder="e.g. I use their product daily · I'm relocating to Bangalore · referred by Priya"
          className="mt-2 w-full rounded-xl border border-border bg-card p-3 text-sm outline-none focus:border-primary"
        />
      </div>

      {error && <p className="rounded-lg bg-bad/10 p-3 text-sm text-bad">{error}</p>}

      <button
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90 disabled:opacity-70"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> {steps[step]}
          </>
        ) : (
          "Write my cover letter"
        )}
      </button>
    </form>
  );
}
