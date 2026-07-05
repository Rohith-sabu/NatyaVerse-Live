import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { User, Flame, Clock, Target, TrendingUp, LogOut } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { fetchStats, fetchSessions, type UserStats, type PracticeSession } from "@/lib/api";

interface ProfileProps {
  onLoginClick?: () => void;
}

export default function Profile({ onLoginClick }: ProfileProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { setLoading(false); return; }
    Promise.all([fetchStats(), fetchSessions()]).then(([s, sess]) => {
      setStats(s);
      setSessions(sess);
      setLoading(false);
    });
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <Card className="shadow-sm text-center py-12">
          <CardContent>
            <User size={56} className="mx-auto mb-4 text-muted-foreground" />
            <h2 className="font-serif text-2xl font-bold text-primary mb-2">Your Profile</h2>
            <p className="text-muted-foreground mb-6">Sign in to track your progress and practice history.</p>
            <button
              onClick={onLoginClick}
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3 font-medium hover:bg-primary/90 transition-colors"
            >
              Log In
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? " " + user.lastName : ""}`
    : user?.email ?? "Student";

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="shadow-sm">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center gap-5">
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-accent" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-serif font-bold">
                  {displayName[0]?.toUpperCase() ?? "?"}
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-serif font-bold text-foreground">{displayName}</h2>
                {user?.email && <p className="text-sm text-muted-foreground">{user.email}</p>}
                <Badge variant="outline" className="mt-1 border-accent text-accent text-xs">Classical Dancer</Badge>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                <LogOut size={16} />
                Log Out
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading your stats...</div>
      ) : stats ? (
        <>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Flame, label: "Streak", value: `${stats.currentStreak} days`, color: "text-orange-500" },
                { icon: Clock, label: "Total Time", value: `${stats.totalMinutes} min`, color: "text-blue-500" },
                { icon: Target, label: "Sessions", value: stats.totalSessions.toString(), color: "text-green-500" },
                { icon: TrendingUp, label: "Avg Accuracy", value: `${stats.averageAccuracy}%`, color: "text-accent" },
              ].map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  <Card className="shadow-sm text-center">
                    <CardContent className="pt-5 pb-5">
                      <stat.icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
                      <p className="text-2xl font-bold font-serif text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary">Mudras Mastered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{stats.mudrasMastered} of 28 mudras practiced</span>
                  <span className="font-bold text-accent">{Math.round((stats.mudrasMastered / 28) * 100)}%</span>
                </div>
                <Progress value={(stats.mudrasMastered / 28) * 100} className="h-3 bg-muted [&>div]:bg-accent" />
              </CardContent>
            </Card>
          </motion.div>

          {sessions.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-primary">Recent Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sessions.slice(0, 8).map((s) => (
                      <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/50">
                        <div>
                          <p className="font-medium text-sm text-foreground">{s.mudraName}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(s.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-accent font-bold text-sm">{s.accuracyScore}%</p>
                          <p className="text-xs text-muted-foreground">{Math.round(s.durationSeconds / 60)} min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </>
      ) : (
        <p className="text-center text-muted-foreground">No data yet — start practicing!</p>
      )}
    </div>
  );
}
