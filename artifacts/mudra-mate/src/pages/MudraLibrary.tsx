import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import { mudras } from "@/lib/data";
import { Link } from "wouter";

const CATEGORIES = ["All", "Asamyuta Hasta", "Samyuta Hasta"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

const categoryColor: Record<string, string> = {
  "Asamyuta Hasta": "bg-secondary/15 text-secondary-foreground border-secondary/40",
  "Samyuta Hasta": "bg-primary/10 text-primary border-primary/30",
};

const categoryDot: Record<string, string> = {
  "Asamyuta Hasta": "bg-secondary",
  "Samyuta Hasta": "bg-primary",
};

const difficultyColor: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-700 border-emerald-300",
  Intermediate: "bg-amber-100 text-amber-700 border-amber-300",
  Advanced: "bg-rose-100 text-rose-700 border-rose-300",
};

export default function MudraLibrary() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeDifficulty, setActiveDifficulty] = useState("All");

  const filtered = mudras.filter((m) => {
    const matchesSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.meaning.toLowerCase().includes(search.toLowerCase()) ||
      m.sanskrit.includes(search) ||
      m.malayalam.includes(search);
    const matchesCategory = activeCategory === "All" || m.category === activeCategory;
    const matchesDifficulty = activeDifficulty === "All" || m.difficulty === activeDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const counts = CATEGORIES.slice(1).reduce<Record<string, number>>((acc, cat) => {
    acc[cat] = mudras.filter((m) => m.category === cat).length;
    return acc;
  }, {});

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <h1 className="text-3xl font-serif font-bold text-primary">Mudra Library</h1>
        <p className="text-muted-foreground">Explore the classical hand gestures of Kathakali and Indian dance traditions.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              data-testid="input-search-mudra"
              placeholder="Search by name, meaning, Sanskrit, or Malayalam..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground self-center mr-1">Category:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-${cat.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 opacity-60">{counts[cat] ?? 0}</span>
              )}
            </button>
          ))}
          <span className="text-xs text-muted-foreground self-center mr-1 ml-3">Level:</span>
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              onClick={() => setActiveDifficulty(diff)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                activeDifficulty === diff
                  ? "bg-secondary text-secondary-foreground border-secondary"
                  : "bg-card text-muted-foreground border-border hover:border-secondary/40 hover:text-foreground"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <p className="text-muted-foreground text-lg">No mudras found for "{search}"</p>
            <Button variant="ghost" className="mt-3 text-primary" onClick={() => setSearch("")}>
              Clear Search
            </Button>
          </div>
        )}

        {filtered.map((mudra, i) => (
          <motion.div
            key={mudra.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            data-testid={`card-mudra-${mudra.id}`}
          >
            <Card className="h-full hover:shadow-md transition-shadow duration-200 border-border group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${categoryDot[mudra.category] ?? "bg-muted-foreground"}`} />
                      <h3 className="font-serif font-bold text-xl text-foreground truncate">{mudra.name}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{mudra.sanskrit} · {mudra.malayalam}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="outline"
                    className={`text-xs font-medium ${categoryColor[mudra.category] ?? "bg-muted text-muted-foreground"}`}
                  >
                    {mudra.category}
                  </Badge>
                  <Badge variant="outline" className={`text-xs ${difficultyColor[mudra.difficulty]}`}>
                    {mudra.difficulty}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Meaning</p>
                  <p className="text-sm text-foreground font-medium">{mudra.meaning}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Formation</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mudra.description}</p>
                </div>

                <div className="pt-2 flex gap-2">
                  <Link href={`/mudra/${mudra.id}`} className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors group-hover:border-primary"
                    >
                      Learn Details
                      <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </Link>
                  <Link href={`/practice?mudra=${mudra.id}`} className="flex-1">
                    <Button
                      data-testid={`button-practice-${mudra.id}`}
                      variant="outline"
                      size="sm"
                      className="w-full border-secondary/30 text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                    >
                      Practice
                      <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="pt-4 text-center space-y-2"
      >
        <p className="text-muted-foreground text-sm">
          Showing {filtered.length} of {mudras.length} mudras — drawn from the Hasta Lakshanadeepika
        </p>
        <p className="text-xs text-muted-foreground/60">
          22 Asamyuta (single hand) + 2 Samyuta (both hands) — the complete 24 basic mudras of Kathakali
        </p>
      </motion.div>
    </div>
  );
}
