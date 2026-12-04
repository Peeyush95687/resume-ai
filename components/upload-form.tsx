"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, FileText, Loader2, X } from "lucide-react";

const steps = ["Reading your PDF…", "AI is reviewing your resume…", "Checking ATS compatibility…", "Writing suggestions…"];

export function UploadForm() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [dragging, setDragging] = useState(false);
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
    if (!file) return setError("Please choose your resume first.");

    setLoading(true);
    setError("");
    setStep(0);
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 3500);

    try {
      const body = new FormData();
      body.append("resume", file);
      body.append("jobDescription", jobDescription);

      const res = await fetch("/api/analyze", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      router.push(`/result/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    } finally {
      clearInterval(timer);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          pickFile(e.dataTransfer.files[0]);
        }}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition ${
          dragging ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary"
        }`}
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
            <FileUp className="mx-auto h-10 w-10 text-primary" />
            <p className="mt-3 font-medium">Drag &amp; drop your resume here</p>
            <p className="text-sm text-muted">or click to browse · PDF, max 4 MB</p>
          </>
        )}
      </div>

      <div>
        <label htmlFor="jd" className="text-sm font-medium">
          Job description <span className="text-muted">(optional)</span>
        </label>
        <textarea
          id="jd"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={6}
          placeholder="Paste the job posting here to get a job match score…"
          className="mt-2 w-full rounded-xl border border-border bg-card p-4 text-sm outline-none focus:border-primary"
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
          "Analyze resume"
        )}
      </button>
    </form>
  );
}
