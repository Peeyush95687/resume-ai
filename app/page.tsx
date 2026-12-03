import Link from "next/link";
import { Gauge, ScanSearch, Target, Wand2, KeyRound, LineChart, Mail } from "lucide-react";

const features = [
  { icon: Gauge, title: "Resume score", text: "An honest 0–100 score with section-by-section feedback." },
  { icon: ScanSearch, title: "ATS check", text: "See if company hiring software can actually read your resume." },
  { icon: Target, title: "Job match", text: "Paste a job description and get a match % for that role." },
  { icon: KeyRound, title: "Missing keywords", text: "Find the skills recruiters search for that you left out." },
  { icon: Wand2, title: "AI rewrites", text: "Weak bullet points rewritten with action verbs and impact." },
  { icon: LineChart, title: "Progress tracking", text: "Every analysis is saved so you can watch your score grow." },
  { icon: Mail, title: "Cover letters", text: "Paste a job description and get a tailored letter built from your real experience." },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="py-20 text-center sm:py-28">
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
          100% free · powered by open LLMs
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Get your resume <span className="text-primary">interview-ready</span> in 15 seconds
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          Upload your PDF resume. AI scores it, checks it against ATS systems, matches it to a job
          and rewrites your weakest lines.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <Link
            href="/analyze"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-white hover:opacity-90"
          >
            Analyze my resume
          </Link>
          <Link
            href="/cover-letter"
            className="rounded-lg border border-border bg-card px-6 py-3 font-medium hover:border-primary"
          >
            Write a cover letter
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-border bg-card px-6 py-3 font-medium hover:border-primary"
          >
            My dashboard
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6">
            <Icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
