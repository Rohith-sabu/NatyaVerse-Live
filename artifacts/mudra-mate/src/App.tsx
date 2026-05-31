import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Sidebar } from "@/components/Sidebar";
import Dashboard from "@/pages/Dashboard";
import PracticeStudio from "@/pages/PracticeStudio";
import MudraLibrary from "@/pages/MudraLibrary";
import TeacherChat from "@/pages/TeacherChat";
import Achievements from "@/pages/Achievements";
import Profile from "@/pages/Profile";

function Router() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/practice" component={PracticeStudio} />
          <Route path="/library" component={MudraLibrary} />
          <Route path="/teacher" component={TeacherChat} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/profile" component={Profile} />
          <Route component={NotFound} />
        </Switch>
      </main>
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
