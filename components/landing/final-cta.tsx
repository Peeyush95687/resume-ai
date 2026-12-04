import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#0b3d38] px-6 py-16 text-center text-white sm:px-12 sm:py-20 dark:bg-[#0c2926]">
          <div
            aria-hidden
            className="dot-grid absolute inset-0 -z-10 opacity-40 [--dot:rgb(255_255_255/0.25)]"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 -z-10 h-64 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf]/30 blur-3xl"
          />
          <h2
            id="cta-title"
            className="mx-auto max-w-2xl font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance"
          >
            Your next application deserves a{" "}
            <span className="text-[#5eead4]">sharper resume</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-white/75">
            Upload your PDF and get your score, ATS check and rewrites in about 15 seconds.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-medium text-[#0b3d38] transition hover:bg-white/90 focus-visible:outline-white"
            >
              Analyze my resume — free
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/cover-letter"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-6 text-[15px] font-medium text-white transition hover:bg-white/10 focus-visible:outline-white"
            >
              Write a cover letter
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
