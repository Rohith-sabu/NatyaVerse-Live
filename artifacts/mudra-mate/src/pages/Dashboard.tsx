import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { mudras } from "@/lib/data";
import { motion } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import { fetchStats, fetchSessions, type UserStats, type PracticeSession } from "@/lib/api";
import { Flame, Clock, Target, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { isAuthenticated } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const recommendedMudra = mudras[Math.floor(new Date().getDate() % mudras.length)];

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchStats().then((s) => setStats(s));
    fetchSessions().then((s) => setSessions(s.slice(0, 3)));
  }, [isAuthenticated]);

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-4xl font-serif font-bold text-primary">Kathakali Learning</h1>
        <p className="text-muted-foreground text-lg">Classical Kathakali Hand Gesture Practice</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2"
        >
          <Card className="h-full bg-primary text-primary-foreground border-primary shadow-md">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Today's Mudra</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-3xl font-bold font-serif mb-1">{recommendedMudra.name}</h3>
                <p className="text-primary-foreground/80">{recommendedMudra.sanskrit} • {recommendedMudra.meaning}</p>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{recommendedMudra.description}</p>
              <div className="pt-2">
                <Link href="/practice">
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-sm font-medium">
                    Practice Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary">Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {isAuthenticated && stats ? (
                <>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Mudras Practiced</span>
                      <span className="text-accent font-bold">{stats.mudrasMastered} / 28</span>
                    </div>
                    <Progress value={(stats.mudrasMastered / 28) * 100} className="h-2 bg-muted [&>div]:bg-accent" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {[
                      { icon: Flame, label: "Streak", value: `${stats.currentStreak}d`, color: "text-orange-500" },
                      { icon: Clock, label: "Minutes", value: stats.totalMinutes.toString(), color: "text-blue-500" },
                      { icon: Target, label: "Sessions", value: stats.totalSessions.toString(), color: "text-green-500" },
                      { icon: TrendingUp, label: "Accuracy", value: `${stats.averageAccuracy}%`, color: "text-accent" },
                    ].map((s) => (
                      <div key={s.label} className="flex flex-col items-center justify-center p-2 rounded-lg bg-muted/40">
                        <s.icon size={14} className={s.color} />
                        <p className="text-sm font-bold text-foreground mt-0.5">{s.value}</p>
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : isAuthenticated ? (
                <p className="text-sm text-muted-foreground">Loading stats...</p>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Log in to track your progress and see real stats.</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Mudras Mastered</span>
                      <span className="text-accent font-bold">0 / 28</span>
                    </div>
                    <Progress value={0} className="h-2 bg-muted [&>div]:bg-accent" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-serif text-xl text-primary">Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {isAuthenticated && sessions.length > 0 ? (
              <div className="space-y-3">
                {sessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card/50">
                    <div>
                      <h4 className="font-medium text-foreground">{s.mudraName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(s.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-accent">{s.accuracyScore}%</p>
                      <p className="text-xs text-muted-foreground">{Math.round(s.durationSeconds / 60)} min</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : isAuthenticated ? (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm">No sessions yet. Start practicing!</p>
                <Link href="/practice">
                  <Button variant="outline" className="mt-4">Go to Practice Studio</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card/50 opacity-50">
                    <div>
                      <h4 className="font-medium text-foreground">Morning Practice</h4>
                      <p className="text-sm text-muted-foreground">Log in to see your sessions</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-accent">—</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mudras.slice(0, 4).map((mudra, i) => (
            <motion.div key={mudra.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.05 }}>
              <Link href={`/library`}>
                <Card className="shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-2">🙏</div>
                    <h4 className="font-serif font-bold text-sm text-foreground group-hover:text-primary transition-colors">{mudra.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{mudra.meaning}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
