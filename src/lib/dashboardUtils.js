import {
  calculateOverallProgress,
  getRoadmapProgressStats,
} from "@/lib/roadmaps/roadmapProgress";

// Find the most recently accessed roadmap
export function getRecentlyAccessedRoadmap(roadmaps = []) {
  return roadmaps.reduce((latest, roadmap) => {
    if (!latest) return roadmap;

    const latestAccess = latest.last_accessed_at
      ? new Date(latest.last_accessed_at).getTime()
      : 0;

    const currentAccess = roadmap.last_accessed_at
      ? new Date(roadmap.last_accessed_at).getTime()
      : 0;

    if (currentAccess > latestAccess) return roadmap;

    if (
      currentAccess === latestAccess &&
      new Date(roadmap.created_at) > new Date(latest.created_at)
    ) {
      return roadmap;
    }

    return latest;
  }, null);
}

// Calculate statistics across all saved roadmaps
export function getRoadmapOverviewStats(roadmaps = []) {
  const roadmapStats = roadmaps.map((roadmap) =>
    getRoadmapProgressStats(
      roadmap.roadmap_data || { phases: [] },
      roadmap.progress || { completedTasks: [] },
    ),
  );

  const totalRoadmaps = roadmaps.length;

  const completedRoadmaps = roadmapStats.filter(
    (stats) => stats.totalTasks > 0 && stats.percentage === 100,
  ).length;

  const inProgressRoadmaps = roadmapStats.filter(
    (stats) => stats.percentage > 0 && stats.percentage < 100,
  ).length;


  const totalTasks = roadmapStats.reduce(
    (total, stats) => total + stats.totalTasks,
    0,
  );

  const totalCompletedTasks = roadmapStats.reduce(
    (total, stats) => total + stats.completedTasks,
    0,
  );

  const overallProgress =
    totalTasks === 0 ? 0 : Math.round((totalCompletedTasks / totalTasks) * 100);

  return {
    totalRoadmaps,
    completedRoadmaps,
    inProgressRoadmaps,
    totalTasks,
    totalCompletedTasks,
    overallProgress,
  };
}

// Combine all dashboard-related calculations
export function getDashboardData(roadmaps = []) {
  const continueRoadmap = getRecentlyAccessedRoadmap(roadmaps);

  const continueProgress = continueRoadmap
    ? calculateOverallProgress(
        continueRoadmap.roadmap_data || { phases: [] },
        continueRoadmap.progress || { completedTasks: [] },
      )
    : 0;

  const overviewStats = getRoadmapOverviewStats(roadmaps);

  return {
    continueRoadmap,
    continueProgress,
    overviewStats,
  };
}
