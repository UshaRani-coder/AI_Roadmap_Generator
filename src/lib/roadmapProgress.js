export function addTaskIds(roadmap) {
  return {
    ...roadmap,
    phases: roadmap.phases.map((phase) => ({
      ...phase,
      actions: phase.actions.map((action, index) => {
        // Preserve existing task objects and IDs
        if (typeof action === "object" && action.id) {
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
    completedPhases: [],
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

export function togglePhaseProgress(progress, phaseId) {
  const isCompleted = progress.completedPhases.includes(phaseId);

  return {
    ...progress,
    completedPhases: isCompleted
      ? progress.completedPhases.filter((id) => id !== phaseId)
      : [...progress.completedPhases, phaseId],
  };
}
