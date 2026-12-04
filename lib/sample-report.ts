import type { Report } from "@/lib/analyze";

/**
 * Hardcoded demo report for /sample-report. Fictional candidate: a frontend
 * developer with ~2 years of experience, checked against a Frontend Engineer
 * job description. Same shape the AI returns for a real analysis.
 */
export const sampleReport: Report = {
  score: 78,
  summary:
    "A solid frontend resume with real shipped projects and a clean, single-column layout. The experience section is strong, but several bullets describe duties instead of results, and the skills list misses tooling this role asks for.",
  strengths: [
    "Experience section lists shipped client work with the stack used for each project.",
    "Single-column layout with standard headings that ATS software reads reliably.",
    "Projects section links to live demos and GitHub repositories.",
    "Education and certifications are short and placed after experience, where they belong.",
  ],
  weaknesses: [
    "Four bullets start with weak verbs like “worked on” or “helped with”.",
    "Only two bullets include a measurable result (time saved, users, performance).",
    "No mention of testing, CI/CD or containers, which the job description lists as required.",
    "The summary is generic and could belong to any developer.",
  ],
  missingKeywords: ["Docker", "CI/CD", "GraphQL", "Jest", "Accessibility (WCAG)"],
  atsScore: 86,
  atsIssues: [
    "Dates mix two formats (“Jan 2024” and “03/2023”); pick one.",
    "Skills are inside a two-column table; a plain comma-separated list parses more reliably.",
  ],
  sections: [
    { name: "Contact", score: 92, feedback: "Name, email, phone, LinkedIn and GitHub are all present and easy to parse." },
    { name: "Summary", score: 61, feedback: "Name your target role and one or two specific strengths instead of general traits." },
    { name: "Experience", score: 84, feedback: "Good scope and stack detail. Lead each bullet with an action verb and end with a result." },
    { name: "Projects", score: 79, feedback: "Strong choice of projects. Add one line on the problem each one solved." },
    { name: "Skills", score: 71, feedback: "Group skills by type and add the tools from the job description you actually use." },
    { name: "Education", score: 82, feedback: "Clear and concise. Coursework can be dropped now that you have work experience." },
  ],
  rewrites: [
    {
      original: "Worked on website development for clients",
      improved: "Built and shipped [N] responsive React sites for clients, cutting average load time by [X%]",
    },
    {
      original: "Helped with fixing bugs in the dashboard",
      improved: "Resolved [N] production bugs in the analytics dashboard, reducing support tickets by [X%]",
    },
    {
      original: "Responsible for making the app work on mobile",
      improved: "Rebuilt the checkout flow mobile-first, raising mobile conversion by [X%]",
    },
  ],
  jobMatch: 64,
};
