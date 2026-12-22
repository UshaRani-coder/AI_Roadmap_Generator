"use client";

import { useState } from "react";
import { HiDownload } from "react-icons/hi";
import { BiLoaderCircle } from "react-icons/bi";

export default function ExportRoadmapButton({
  roadmap,
  progress,
  overallProgress,
}) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(false);

  if (!roadmap) return null;

  const fileName = `${(roadmap.title || "my-roadmap")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}.pdf`;

  async function handleExport() {
    try {
      setIsExporting(true);
      setExportError(false);

      const [{ pdf }, { default: RoadmapPDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./RoadmapPDF"),
      ]);

      const blob = await pdf(
        <RoadmapPDF
          roadmap={roadmap}
          progress={progress}
          overallProgress={overallProgress}
        />,
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to export roadmap:", error);
      setExportError(true);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[#8b7cff] hover:bg-[#8b7cff]/10 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isExporting ? (
        <BiLoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <HiDownload className="h-4 w-4" />
      )}

      {isExporting
        ? "Preparing PDF..."
        : exportError
          ? "Retry Export"
          : "Export PDF"}
    </button>
  );
}
