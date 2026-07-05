import { useState, useCallback, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import { Sidebar } from "@/components/Sidebar";
import StoryLibrary from "@/pages/StoryLibrary";
import StoryDetail from "@/pages/StoryDetail";
import Dashboard from "@/pages/Dashboard";
import PracticeStudio from "@/pages/PracticeStudio";
import MudraLibrary from "@/pages/MudraLibrary";
import MudraDetail from "@/pages/MudraDetail";
import SopanamLibrary from "@/pages/SopanamLibrary";
import AshtapadiAcademy from "@/pages/AshtapadiAcademy";
import AshtapadiDetail from "@/pages/AshtapadiDetail";
import BasicsKathakali from "@/pages/BasicsKathakali";
import TeacherChat from "@/pages/TeacherChat";
import Achievements from "@/pages/Achievements";
import Profile from "@/pages/Profile";
import { useAuth } from "@workspace/replit-auth-web";
import { Menu, X, Lock } from "lucide-react";

/* ─── AuthGuard: redirects unauthenticated users to login ────── */
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, login } = useAuth();
  const [location] = useLocation();

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-sm mx-auto text-center p-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Lock size={24} className="text-primary" />
          </div>
          <h3 className="font-serif font-bold text-lg">Login Required</h3>
          <p className="text-sm text-muted-foreground">
            Please sign in to access this feature. Your learning progress will be saved.
          </p>
          <Button onClick={() => login(location)} className="w-full">
            Sign In
          </Button>
          <p className="text-xs text-muted-foreground">
            After signing in, you will return to this page.
          </p>
        </Card>
      </div>
    );
  }
  return <>{children}</>;
}

/* ─── Redirect root to basics ──────────────────────────────── */
function RedirectToBasics() {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate("/basics");
  }, [navigate]);
  return null;
}

function Router() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setMobileSidebarOpen(false), []);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar — always visible on md+, drawer on mobile */}
      <div
        className={`
          fixed inset-y-0 left-0 z-40 md:static md:z-auto md:block
          transform transition-transform duration-200
          ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <Sidebar onNavigate={closeSidebar} />
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border bg-card flex-shrink-0">
          <button
            onClick={() => setMobileSidebarOpen((v) => !v)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors"
            aria-label="Open menu"
          >
            {mobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg">🎭</span>
            <span className="font-serif font-bold text-foreground">Kathakali Learning</span>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <Switch>
            <Route path="/" component={RedirectToBasics} />
            <Route path="/stories/:id" component={StoryDetail} />
            <Route path="/dashboard">
              {() => <AuthGuard><Dashboard /></AuthGuard>}
            </Route>
            <Route path="/practice">
              {() => <AuthGuard><PracticeStudio /></AuthGuard>}
            </Route>
            <Route path="/library" component={MudraLibrary} />
            <Route path="/mudra/:id" component={MudraDetail} />
            <Route path="/sopanam" component={SopanamLibrary} />
            <Route path="/ashtapadi" component={AshtapadiAcademy} />
            <Route path="/ashtapadi/:id" component={AshtapadiDetail} />
            <Route path="/basics" component={BasicsKathakali} />
            <Route path="/teacher">
              {() => <AuthGuard><TeacherChat /></AuthGuard>}
            </Route>
            <Route path="/achievements">
              {() => <AuthGuard><Achievements /></AuthGuard>}
            </Route>
            <Route path="/profile">
              {() => <AuthGuard><Profile /></AuthGuard>}
            </Route>
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
