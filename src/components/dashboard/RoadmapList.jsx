"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import { getRoadmapProgressStats } from "@/lib/roadmaps/roadmapProgress";

const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "In Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
  { label: "Not Started", value: "not-started" },
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Title: A–Z", value: "title-asc" },
  { label: "Title: Z–A", value: "title-desc" },
  { label: "Recently Accessed", value: "recently-accessed" },
];

function getRoadmapStatus(roadmap) {
  const stats = getRoadmapProgressStats(
    roadmap.roadmap_data || { phases: [] },
    roadmap.progress || { completedTasks: [] },
  );

  if (stats.totalTasks > 0 && stats.percentage === 100) {
    return "completed";
  }

  if (stats.percentage > 0) {
    return "in-progress";
  }

  return "not-started";
}

export default function RoadmapList({ roadmaps }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Debounce search input
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim().toLowerCase());
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Filter and sort roadmaps
  const filteredRoadmaps = useMemo(() => {
    let result = roadmaps.filter((roadmap) =>
      roadmap.title?.trim().toLowerCase().startsWith(debouncedSearch),
    );

    if (activeFilter !== "all") {
      result = result.filter(
        (roadmap) => getRoadmapStatus(roadmap) === activeFilter,
      );
    }

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.created_at) - new Date(b.created_at);

        case "title-asc":
          return (a.title || "").localeCompare(b.title || "");

        case "title-desc":
          return (b.title || "").localeCompare(a.title || "");

        case "recently-accessed":
          return (
            new Date(b.last_accessed_at || 0) -
            new Date(a.last_accessed_at || 0)
          );

        case "newest":
        default:
          return new Date(b.created_at) - new Date(a.created_at);
      }
    });
  }, [roadmaps, debouncedSearch, activeFilter, sortBy]);

  return (
    <section>
      <div>
        <h2 className="text-xl font-semibold text-foreground">My Roadmaps</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          All your saved roadmaps in one place.
        </p>
      </div>

      {roadmaps.length > 0 && (
        <div className="mt-5 space-y-4">
          {/* Search and Sorting */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative max-w-md flex-1">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search roadmaps..."
                aria-label="Search roadmaps by title"
                className="w-full rounded-lg border border-border bg-transparent py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground hover:border-accent/60 focus:border-accent focus:ring-1 focus:ring-accent/30"
              />

              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>

            <div className="relative w-full sm:w-52">
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort roadmaps"
                className="w-full cursor-pointer appearance-none rounded-lg border border-border bg-transparent px-4 py-3 pr-10 text-sm text-foreground outline-none transition-colors hover:border-accent/60 focus:border-accent focus:ring-1 focus:ring-accent/30"
              >
                {SORT_OPTIONS.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className="bg-[#191722] text-foreground"
                  >
                    {option.label}
                  </option>
                ))}
              </select>

              <svg
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setActiveFilter(option.value)}
                aria-pressed={activeFilter === option.value}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeFilter === option.value
                    ? "bg-accent text-white"
                    : "border border-border text-muted-foreground hover:border-accent hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5">
        {roadmaps.length === 0 ? (
          <div className="rounded-xl border border-border px-6 py-12 text-center">
            <h3 className="font-semibold text-foreground">No roadmaps yet</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Start by creating your first personalized roadmap.
            </p>

            <Link
              href="/onboarding"
              className="mt-5 inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-80"
            >
              Create Your First Roadmap
            </Link>
          </div>
        ) : filteredRoadmaps.length === 0 ? (
          <div className="rounded-xl border border-border px-6 py-12 text-center">
            <h3 className="font-semibold text-foreground">
              No matching roadmaps
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filter criteria.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("all");
                setSortBy("newest");
              }}
              className="mt-5 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent"
            >
              Reset Search and Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:items-stretch sm:grid-cols-2 lg:grid-cols-3">
            {filteredRoadmaps.map((roadmap) => (
              <RoadmapCard key={roadmap.id} roadmap={roadmap} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
