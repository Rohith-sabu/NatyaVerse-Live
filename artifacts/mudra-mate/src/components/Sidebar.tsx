import { Link, useLocation } from "wouter";
import { Camera, Library, MessageCircle, Trophy, User, Flame, BookOpen, LayoutDashboard, Music, Sparkles, GraduationCap, Boxes } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { useEffect, useState, useRef } from "react";
import { fetchStats } from "@/lib/api";

interface SidebarProps {
  onNavigate?: () => void;
  onLoginClick?: () => void;
}

export function Sidebar({ onNavigate, onLoginClick }: SidebarProps) {
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [streak, setStreak] = useState<number | null>(null);
  const fetchedForRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      setStreak(null);
      fetchedForRef.current = false;
      return;
    }
    if (fetchedForRef.current === true) return;
    fetchedForRef.current = true;
    fetchStats().then((s) => {
      if (s) setStreak(s.currentStreak);
    });
  }, [isAuthenticated]);

  const links = [
    { href: "/basics", label: "Basics of Kathakali", icon: GraduationCap },
    { href: "/story-library", label: "Library", icon: BookOpen },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/practice", label: "Practice Studio", icon: Camera },
    { href: "/library", label: "Mudra Library", icon: Library },
    { href: "/sopanam", label: "Sopanam Music", icon: Music },
    { href: "/ashtapadi", label: "Ashtapati Music", icon: Sparkles },
    { href: "/gurukulam", label: "3D Gurukulam", icon: Boxes },
    { href: "/teacher", label: "Guru Chat", icon: MessageCircle },
    { href: "/achievements", label: "Achievements", icon: Trophy },
  ];

  const displayName = user?.firstName ?? user?.email?.split("@")[0] ?? "Student";

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col shadow-sm shrink-0">
      <div className="p-5 border-b border-border flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-xl">
          🎭
        </div>
        <div>
          <h1 className="font-serif font-bold text-base text-foreground leading-tight">NatyaVerse</h1>
          <p className="text-xs text-muted-foreground">Where Tradition Meets Intelligent Learning</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const isActive = link.href === "/story-library"
            ? location === "/story-library" || location.startsWith("/stories")
            : link.href === "/library"
              ? location === "/library" || location.startsWith("/mudra")
              : link.href === "/ashtapadi"
                ? location === "/ashtapadi" || location.startsWith("/ashtapadi/")
                : link.href === "/basics"
                  ? location === "/basics"
                  : location === link.href;
          return (
            <Link key={link.href} href={link.href} onClick={onNavigate}>
              <div
                className={`flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <link.icon size={17} />
                <span className="font-medium text-sm">{link.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-3">
        {isAuthenticated ? (
          <Link href="/profile" onClick={onNavigate}>
            <div className={`flex items-center gap-3 px-4 py-2.5 rounded-md cursor-pointer transition-colors ${
              location === "/profile" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}>
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-5 h-5 rounded-full object-cover" />
              ) : (
                <User size={17} />
              )}
              <span className="font-medium text-sm truncate">{displayName}</span>
            </div>
          </Link>
        ) : (
          <button
            onClick={() => { onLoginClick?.(); onNavigate?.(); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <User size={17} />
            <span className="font-medium text-sm">Log In</span>
          </button>
        )}

        <div className="px-4 py-3 bg-muted/40 rounded-md">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <Flame size={12} className="text-orange-500" />
              Practice Streak
            </span>
            <span className="text-xs font-bold text-accent">
              {streak !== null ? `${streak} days` : isAuthenticated ? "..." : "0 days"}
            </span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5">
            <div
              className="bg-accent h-1.5 rounded-full transition-all"
              style={{ width: `${Math.min(((streak ?? 0) / 7) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
