"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { HiDownload } from "react-icons/hi";
import { BiLoaderCircle } from "react-icons/bi";
import RoadmapPDF from "./RoadmapPDF";

export default function ExportRoadmapButton({
  roadmap,
  progress,
  overallProgress,
}) {
  if (!roadmap) return null;

  const fileName = `${(roadmap.title || "my-roadmap")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}.pdf`;

  return (
    <PDFDownloadLink
      document={
        <RoadmapPDF
          roadmap={roadmap}
          progress={progress}
          overallProgress={overallProgress}
        />
      }
      fileName={fileName}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[#8b7cff] hover:bg-[#8b7cff]/10"
    >
      {({ loading, error }) => (
        <>
          {loading ? (
            <BiLoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <HiDownload className="h-4 w-4" />
          )}

          {loading ? "Preparing PDF..." : error ? "Retry Export" : "Export PDF"}
        </>
      )}
    </PDFDownloadLink>
  );
}
