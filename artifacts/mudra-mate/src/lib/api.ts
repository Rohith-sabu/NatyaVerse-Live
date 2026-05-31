export interface PracticeSession {
  id: number;
  userId: string;
  mudraId: string;
  mudraName: string;
  durationSeconds: number;
  accuracyScore: number;
  notes?: string | null;
  createdAt: string;
}

export interface UserStats {
  totalSessions: number;
  totalMinutes: number;
  currentStreak: number;
  mudrasMastered: number;
  averageAccuracy: number;
}

export interface Achievement {
  id: number;
  userId: string;
  achievementId: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export async function fetchSessions(): Promise<PracticeSession[]> {
  const res = await fetch("/api/progress/sessions", { credentials: "include" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.sessions ?? [];
}

export async function saveSession(body: {
  mudraId: string;
  mudraName: string;
  durationSeconds: number;
  accuracyScore: number;
  notes?: string;
}): Promise<PracticeSession | null> {
  const res = await fetch("/api/progress/sessions", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchStats(): Promise<UserStats | null> {
  const res = await fetch("/api/progress/stats", { credentials: "include" });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchAchievements(): Promise<Achievement[]> {
  const res = await fetch("/api/achievements", { credentials: "include" });
  if (!res.ok) return [];
  const data = await res.json();
  return data.achievements ?? [];
}
