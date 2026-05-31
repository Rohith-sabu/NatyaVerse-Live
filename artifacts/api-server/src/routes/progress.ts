import { Router, type IRouter } from "express";
import { eq, desc, count, avg, sum } from "drizzle-orm";
import { db, practiceSessionsTable, achievementsTable } from "@workspace/db";
import {
  CreatePracticeSessionBody,
  ListPracticeSessionsResponse,
  GetUserStatsResponse,
  ListAchievementsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/progress/sessions", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const sessions = await db
    .select()
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, req.user.id))
    .orderBy(desc(practiceSessionsTable.createdAt))
    .limit(50);

  res.json(ListPracticeSessionsResponse.parse({ sessions }));
});

router.post("/progress/sessions", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parsed = CreatePracticeSessionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [session] = await db
    .insert(practiceSessionsTable)
    .values({ ...parsed.data, userId: req.user.id })
    .returning();

  await checkAndGrantAchievements(req.user.id);

  res.status(201).json(session);
});

router.get("/progress/stats", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const userId = req.user.id;

  const [totals] = await db
    .select({
      totalSessions: count(),
      totalSeconds: sum(practiceSessionsTable.durationSeconds),
      avgAccuracy: avg(practiceSessionsTable.accuracyScore),
    })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId));

  const mastered = await db
    .select({ mudraId: practiceSessionsTable.mudraId })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId))
    .groupBy(practiceSessionsTable.mudraId);

  const streak = await calculateStreak(userId);

  res.json(
    GetUserStatsResponse.parse({
      totalSessions: Number(totals?.totalSessions ?? 0),
      totalMinutes: Math.floor(Number(totals?.totalSeconds ?? 0) / 60),
      currentStreak: streak,
      mudrasMastered: mastered.length,
      averageAccuracy: Math.round(Number(totals?.avgAccuracy ?? 0)),
    }),
  );
});

router.get("/achievements", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const achievements = await db
    .select()
    .from(achievementsTable)
    .where(eq(achievementsTable.userId, req.user.id))
    .orderBy(desc(achievementsTable.earnedAt));

  res.json(ListAchievementsResponse.parse({ achievements }));
});

async function calculateStreak(userId: string): Promise<number> {
  const sessions = await db
    .select({ createdAt: practiceSessionsTable.createdAt })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId))
    .orderBy(desc(practiceSessionsTable.createdAt));

  if (!sessions.length) return 0;

  const days = new Set(
    sessions.map((s) => s.createdAt.toISOString().slice(0, 10)),
  );

  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (days.has(d.toISOString().slice(0, 10))) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

const ACHIEVEMENT_DEFS = [
  { id: "first_session", title: "First Steps", description: "Completed your first practice session", icon: "🌱" },
  { id: "sessions_5", title: "Budding Dancer", description: "Completed 5 practice sessions", icon: "🌸" },
  { id: "sessions_25", title: "Dedicated Practitioner", description: "Completed 25 practice sessions", icon: "🪷" },
  { id: "sessions_100", title: "Master Student", description: "Completed 100 practice sessions", icon: "🏆" },
  { id: "streak_3", title: "3-Day Streak", description: "Practiced 3 days in a row", icon: "🔥" },
  { id: "streak_7", title: "Weekly Warrior", description: "Practiced 7 days in a row", icon: "⚡" },
  { id: "accuracy_90", title: "Precision Hands", description: "Achieved 90%+ accuracy in a session", icon: "💎" },
  { id: "mudras_5", title: "Five Mudras", description: "Practiced 5 different mudras", icon: "🖐" },
  { id: "mudras_10", title: "Ten Mudras", description: "Practiced 10 different mudras", icon: "✨" },
];

async function checkAndGrantAchievements(userId: string) {
  const existing = await db
    .select({ achievementId: achievementsTable.achievementId })
    .from(achievementsTable)
    .where(eq(achievementsTable.userId, userId));
  const earned = new Set(existing.map((a) => a.achievementId));

  const [totals] = await db
    .select({
      totalSessions: count(),
      avgAccuracy: avg(practiceSessionsTable.accuracyScore),
    })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId));

  const mastered = await db
    .select({ mudraId: practiceSessionsTable.mudraId })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId))
    .groupBy(practiceSessionsTable.mudraId);

  const totalSessions = Number(totals?.totalSessions ?? 0);
  const streak = await calculateStreak(userId);
  const mudraCount = mastered.length;

  const [lastSession] = await db
    .select({ accuracyScore: practiceSessionsTable.accuracyScore })
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.userId, userId))
    .orderBy(desc(practiceSessionsTable.createdAt))
    .limit(1);

  const toGrant = [];
  if (!earned.has("first_session") && totalSessions >= 1) toGrant.push("first_session");
  if (!earned.has("sessions_5") && totalSessions >= 5) toGrant.push("sessions_5");
  if (!earned.has("sessions_25") && totalSessions >= 25) toGrant.push("sessions_25");
  if (!earned.has("sessions_100") && totalSessions >= 100) toGrant.push("sessions_100");
  if (!earned.has("streak_3") && streak >= 3) toGrant.push("streak_3");
  if (!earned.has("streak_7") && streak >= 7) toGrant.push("streak_7");
  if (!earned.has("accuracy_90") && lastSession?.accuracyScore >= 90) toGrant.push("accuracy_90");
  if (!earned.has("mudras_5") && mudraCount >= 5) toGrant.push("mudras_5");
  if (!earned.has("mudras_10") && mudraCount >= 10) toGrant.push("mudras_10");

  for (const id of toGrant) {
    const def = ACHIEVEMENT_DEFS.find((a) => a.id === id);
    if (def) {
      await db.insert(achievementsTable).values({ userId, achievementId: def.id, title: def.title, description: def.description, icon: def.icon });
    }
  }
}

export default router;
