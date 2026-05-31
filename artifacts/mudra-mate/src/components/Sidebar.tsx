import { Link, useLocation } from "wouter";
import { Home, Camera, Library, MessageCircle, Activity } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/practice", label: "Practice Studio", icon: Camera },
    { href: "/library", label: "Mudra Library", icon: Library },
    { href: "/teacher", label: "Guru Chat", icon: MessageCircle },
  ];

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col shadow-sm">
      <div className="p-6 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
          <Activity size={18} />
        </div>
        <h1 className="font-serif font-bold text-xl text-foreground">Mudra Mate</h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href}>
              <div 
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors cursor-pointer ${
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                <link.icon size={18} />
                <span className="font-medium">{link.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Practice Streak</span>
          <span className="text-sm font-bold text-accent">7 Days</span>
        </div>
        <div className="w-full bg-border rounded-full h-2">
          <div className="bg-accent h-2 rounded-full" style={{ width: '70%' }}></div>
        </div>
      </div>
    </div>
  );
}