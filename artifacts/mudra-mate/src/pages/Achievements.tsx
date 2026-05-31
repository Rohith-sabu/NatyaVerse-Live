import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Trophy, Lock } from "lucide-react";
import { fetchAchievements, type Achievement } from "@/lib/api";
import { useAuth } from "@workspace/replit-auth-web";

const ALL_ACHIEVEMENTS = [
  { id: "first_session", title: "First Steps", description: "Complete your first practice session", icon: "🌱" },
  { id: "sessions_5", title: "Budding Dancer", description: "Complete 5 practice sessions", icon: "🌸" },
  { id: "sessions_25", title: "Dedicated Practitioner", description: "Complete 25 practice sessions", icon: "🪷" },
  { id: "sessions_100", title: "Master Student", description: "Complete 100 practice sessions", icon: "🏆" },
  { id: "streak_3", title: "3-Day Streak", description: "Practice 3 days in a row", icon: "🔥" },
  { id: "streak_7", title: "Weekly Warrior", description: "Practice 7 days in a row", icon: "⚡" },
  { id: "accuracy_90", title: "Precision Hands", description: "Achieve 90%+ accuracy in a session", icon: "💎" },
  { id: "mudras_5", title: "Five Mudras", description: "Practice 5 different mudras", icon: "🖐" },
  { id: "mudras_10", title: "Ten Mudras", description: "Practice 10 different mudras", icon: "✨" },
];

export default function Achievements() {
  const { isAuthenticated, login } = useAuth();
  const [earned, setEarned] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return; }
    fetchAchievements().then((a) => { setEarned(a); setLoading(false); });
  }, [isAuthenticated]);

  const earnedIds = new Set(earned.map((a) => a.achievementId));

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-serif font-bold text-primary">Achievements</h1>
        <p className="text-muted-foreground text-lg">Milestones earned on your journey</p>
      </motion.div>

      {!isAuthenticated && (
        <Card className="shadow-sm text-center py-8">
          <CardContent>
            <Trophy size={48} className="mx-auto mb-4 text-accent" />
            <h3 className="font-serif text-xl font-bold text-primary mb-2">Sign in to track achievements</h3>
            <p className="text-muted-foreground mb-4">Log in to earn badges as you practice.</p>
            <button
              onClick={login}
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-2 font-medium hover:bg-primary/90 transition-colors"
            >
              Log In
            </button>
          </CardContent>
        </Card>
      )}

      {isAuthenticated && (
        <>
          <div className="flex items-center gap-3">
            <Trophy size={20} className="text-accent" />
            <span className="font-medium text-foreground">
              {loading ? "..." : `${earnedIds.size} / ${ALL_ACHIEVEMENTS.length} unlocked`}
            </span>
            <div className="flex-1 bg-border rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all"
                style={{ width: `${loading ? 0 : (earnedIds.size / ALL_ACHIEVEMENTS.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {ALL_ACHIEVEMENTS.map((def, i) => {
              const isEarned = earnedIds.has(def.id);
              const earnedData = earned.find((a) => a.achievementId === def.id);
              return (
                <motion.div
                  key={def.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className={`shadow-sm transition-all ${isEarned ? "border-accent/40 bg-accent/5" : "opacity-60 grayscale"}`}>
                    <CardContent className="p-5 space-y-2">
                      <div className="text-4xl">{isEarned ? def.icon : <Lock size={32} className="text-muted-foreground" />}</div>
                      <h3 className="font-serif font-bold text-foreground">{def.title}</h3>
                      <p className="text-xs text-muted-foreground">{def.description}</p>
                      {isEarned && earnedData && (
                        <Badge variant="outline" className="text-xs border-accent text-accent">
                          {new Date(earnedData.earnedAt).toLocaleDateString()}
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
