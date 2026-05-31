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

// Simple in-memory cache for stats to avoid re-fetching on every navigation
let statsCache: { data: UserStats; ts: number } | null = null;
const STATS_TTL = 30_000; // 30 seconds

export function invalidateStatsCache() {
  statsCache = null;
}

export async function fetchSessions(): Promise<PracticeSession[]> {
  try {
    const res = await fetch("/api/progress/sessions", { credentials: "include" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.sessions ?? [];
  } catch {
    return [];
  }
}

export async function saveSession(body: {
  mudraId: string;
  mudraName: string;
  durationSeconds: number;
  accuracyScore: number;
  notes?: string;
}): Promise<PracticeSession | null> {
  try {
    const res = await fetch("/api/progress/sessions", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    invalidateStatsCache();
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchStats(forceRefresh = false): Promise<UserStats | null> {
  if (!forceRefresh && statsCache && Date.now() - statsCache.ts < STATS_TTL) {
    return statsCache.data;
  }
  try {
    const res = await fetch("/api/progress/stats", { credentials: "include" });
    if (!res.ok) return null;
    const data: UserStats = await res.json();
    statsCache = { data, ts: Date.now() };
    return data;
  } catch {
    return null;
  }
}

export async function fetchAchievements(): Promise<Achievement[]> {
  try {
    const res = await fetch("/api/achievements", { credentials: "include" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.achievements ?? [];
  } catch {
    return [];
  }
}
