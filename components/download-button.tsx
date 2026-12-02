"use client";

import { Download } from "lucide-react";

/**
 * Downloads the report as a PDF using the browser's print dialog
 * ("Save as PDF"). Print styles in globals.css hide the navbar/buttons
 * and switch to a light theme so the PDF looks clean.
 */
export function DownloadButton({ fileName }: { fileName: string }) {
  function download() {
    const oldTitle = document.title;
    // The page title becomes the default PDF file name
    document.title = `Resume-Report-${fileName.replace(/\.pdf$/i, "")}`;
    window.print();
    document.title = oldTitle;
  }

  return (
    <button
      onClick={download}
      className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
    >
      <Download className="h-4 w-4" />
      Download PDF
    </button>
  );
}
