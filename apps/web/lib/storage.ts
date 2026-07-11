import type { UserProfile } from './types';

const PROFILE_KEY = 'monsoon:profile';
const CHECKLIST_KEY_PREFIX = 'monsoon:checklist:';

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProfile(): UserProfile | null {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function clearProfile(): void {
  localStorage.removeItem(PROFILE_KEY);
}

function checklistKey(planId: string): string {
  return `${CHECKLIST_KEY_PREFIX}${planId}`;
}

export function saveChecklistState(planId: string, checkedItems: Record<string, boolean>): void {
  localStorage.setItem(checklistKey(planId), JSON.stringify(checkedItems));
}

export function loadChecklistState(planId: string): Record<string, boolean> {
  const raw = localStorage.getItem(checklistKey(planId));
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}
