import { useState, useCallback, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Sidebar } from "@/components/Sidebar";
import LoginModal from "@/components/LoginModal";
import OnboardingWizard from "@/components/OnboardingWizard";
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
import Gurukulam3D from "@/pages/Gurukulam3D";
import TeacherChat from "@/pages/TeacherChat";
import Achievements from "@/pages/Achievements";
import Profile from "@/pages/Profile";
import { Button } from "@/components/ui/button";
import { useAuth } from "@workspace/replit-auth-web";
import { Menu, X, User } from "lucide-react";

/* ─── AuthGuard: shows login modal for unauthenticated users ─── */
function AuthGuard({ children, onLoginClick }: { children: React.ReactNode; onLoginClick: () => void }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="max-w-sm mx-auto text-center p-6 space-y-4 bg-card border rounded-lg shadow-sm">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <User size={24} className="text-primary" />
          </div>
          <h3 className="font-serif font-bold text-lg">Login Required</h3>
          <p className="text-sm text-muted-foreground">
            Please sign in to access this feature. Your learning progress will be saved.
          </p>
          <Button onClick={onLoginClick} className="w-full">
            Sign In
          </Button>
          <p className="text-xs text-muted-foreground">
            After signing in, you will return to this page.
          </p>
        </div>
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
  const [loginOpen, setLoginOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    if (typeof window === "undefined") return false;
    return !localStorage.getItem("natyaverse-onboarding-done");
  });
  const closeSidebar = useCallback(() => setMobileSidebarOpen(false), []);
  const openLogin = useCallback(() => setLoginOpen(true), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const handleLoginSuccess = useCallback(() => {
    window.location.reload();
  }, []);
  const completeOnboarding = useCallback(() => {
    localStorage.setItem("natyaverse-onboarding-done", "true");
    setShowOnboarding(false);
  }, []);

  return (
    <>
      {showOnboarding && <OnboardingWizard onComplete={completeOnboarding} />}
      <LoginModal open={loginOpen} onClose={closeLogin} onSuccess={handleLoginSuccess} />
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
          <Sidebar onNavigate={closeSidebar} onLoginClick={openLogin} />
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
              <span className="font-serif font-bold text-foreground">NatyaVerse</span>
            </div>
          </div>

          <main className="flex-1 overflow-y-auto">
            <Switch>
              <Route path="/" component={RedirectToBasics} />
              <Route path="/story-library" component={StoryLibrary} />
              <Route path="/stories/:id" component={StoryDetail} />
              <Route path="/dashboard">
                {() => <AuthGuard onLoginClick={openLogin}><Dashboard /></AuthGuard>}
              </Route>
              <Route path="/practice">
                {() => <AuthGuard onLoginClick={openLogin}><PracticeStudio /></AuthGuard>}
              </Route>
              <Route path="/library" component={MudraLibrary} />
              <Route path="/mudra/:id" component={MudraDetail} />
              <Route path="/sopanam" component={SopanamLibrary} />
              <Route path="/ashtapadi" component={AshtapadiAcademy} />
              <Route path="/ashtapadi/:id" component={AshtapadiDetail} />
              <Route path="/basics" component={BasicsKathakali} />
              <Route path="/gurukulam" component={Gurukulam3D} />
              <Route path="/teacher">
                {() => <AuthGuard onLoginClick={openLogin}><TeacherChat /></AuthGuard>}
              </Route>
              <Route path="/achievements">
                {() => <AuthGuard onLoginClick={openLogin}><Achievements /></AuthGuard>}
              </Route>
              <Route path="/profile">
                {() => <AuthGuard onLoginClick={openLogin}><Profile onLoginClick={openLogin} /></AuthGuard>}
              </Route>
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </>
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
