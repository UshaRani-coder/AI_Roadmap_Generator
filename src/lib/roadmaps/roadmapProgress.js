export function addTaskIds(roadmap) {
  return {
    ...roadmap,
    phases: roadmap.phases.map((phase) => ({
      ...phase,
      actions: phase.actions.map((action, index) => {
        // Preserve existing task objects and IDs
        if (action && typeof action === "object" && action.id) {
          return action;
        }

        // Convert older string actions into task objects
        return {
          id: `phase-${phase.id}-task-${index + 1}`,
          title: action,
        };
      }),
    })),
  };
}

export function createInitialProgress() {
  return {
    completedTasks: [],
  };
}

export function getProgressStorageKey(localId) {
  return `roadmap-progress-${localId}`;
}

export function toggleTaskProgress(progress, taskId) {
  const isCompleted = progress.completedTasks.includes(taskId);

  return {
    ...progress,
    completedTasks: isCompleted
      ? progress.completedTasks.filter((id) => id !== taskId)
      : [...progress.completedTasks, taskId],
  };
}

export function getRoadmapProgressStats(roadmap, progress) {
  const phases = roadmap?.phases || [];
  const completedTaskIds = new Set(progress?.completedTasks || []);

  let totalTasks = 0;
  let completedTasks = 0;

  phases.forEach((phase, phaseIndex) => {
    (phase.actions || []).forEach((action, taskIndex) => {
      totalTasks++;

      const taskId =
        typeof action === "object" && action.id
          ? action.id
          : `phase-${phase.id ?? phaseIndex + 1}-task-${taskIndex + 1}`;

      if (completedTaskIds.has(taskId)) {
        completedTasks++;
      }
    });
  });

  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return {
    totalTasks,
    completedTasks,
    percentage,
  };
}

export function calculateOverallProgress(roadmap, progress) {
  return getRoadmapProgressStats(roadmap, progress).percentage;
}
