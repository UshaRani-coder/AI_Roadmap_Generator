import { getProgressStorageKey } from "./roadmapProgress";

// Pending guest roadmap (sessionStorage)

export function getPendingRoadmap() {
  const pending = sessionStorage.getItem("pendingRoadmap");

  return pending ? JSON.parse(pending) : null;
}

export function savePendingRoadmap(roadmapData) {
  sessionStorage.setItem("pendingRoadmap", JSON.stringify(roadmapData));
}

export function removePendingRoadmap() {
  sessionStorage.removeItem("pendingRoadmap");
}

// Guest roadmap progress (localStorage)

export function getGuestProgress(localId) {
  try {
    const savedProgress = localStorage.getItem(getProgressStorageKey(localId));

    return savedProgress ? JSON.parse(savedProgress) : null;
  } catch (error) {
    console.error("Failed to restore roadmap progress:", error);
    return null;
  }
}

export function saveGuestProgress(localId, progress) {
  localStorage.setItem(
    getProgressStorageKey(localId),
    JSON.stringify(progress),
  );
}

export function removeGuestProgress(localId) {
  localStorage.removeItem(getProgressStorageKey(localId));
}

// Raw storage helpers (used when restoring previous data)

export function getRawPendingRoadmap() {
  return sessionStorage.getItem("pendingRoadmap");
}

export function restorePendingRoadmap(rawData) {
  if (rawData === null) {
    removePendingRoadmap();
    return;
  }

  sessionStorage.setItem("pendingRoadmap", rawData);
}

export function getRawGuestProgress(localId) {
  return localStorage.getItem(getProgressStorageKey(localId));
}

export function restoreGuestProgress(localId, rawData) {
  const key = getProgressStorageKey(localId);

  if (rawData === null) {
    localStorage.removeItem(key);
    return;
  }

  localStorage.setItem(key, rawData);
}
