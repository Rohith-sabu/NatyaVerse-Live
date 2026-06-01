import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, BookOpen, ChevronRight, Users, Music } from "lucide-react";
import { stories, storyCategories, type KathakaliStory } from "@/lib/stories";
import { Link } from "wouter";

const categoryColor: Record<string, string> = {
  Epic: "bg-primary/10 text-primary border-primary/30",
  Puranic: "bg-amber-100 text-amber-800 border-amber-300",
  Devotional: "bg-rose-100 text-rose-700 border-rose-300",
  Heroic: "bg-emerald-100 text-emerald-700 border-emerald-300",
};

const categoryDot: Record<string, string> = {
  Epic: "bg-primary",
  Puranic: "bg-amber-500",
  Devotional: "bg-rose-500",
  Heroic: "bg-emerald-500",
};

function StoryCard({ story, index }: { story: KathakaliStory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <Link href={`/stories/${story.id}`}>
        <Card className="h-full hover:shadow-md transition-all duration-200 border-border group cursor-pointer hover:border-primary/30">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${categoryDot[story.category] ?? "bg-muted-foreground"}`} />
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{story.malayalam}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
            </div>

            <Badge
              variant="outline"
              className={`text-xs font-medium ${categoryColor[story.category] ?? "bg-muted"}`}
            >
              {story.category}
            </Badge>

            <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
              {story.summary}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users size={11} />
                {story.mainCharacters.length} characters
              </span>
              <span className="flex items-center gap-1">
                <Music size={11} />
                {story.sopanamSongs.length} songs
              </span>
              <span className="flex items-center gap-1">
                <BookOpen size={11} />
                {story.mudrasUsed.length} mudras
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function StoryLibrary() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = stories.filter((s) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.malayalam.includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.tags.some((t) => t.includes(q)) ||
      s.mainCharacters.some((c) => c.name.toLowerCase().includes(q));
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    return matchSearch && matchCat;
  });

  const counts = Object.fromEntries(
    storyCategories.slice(1).map((cat) => [cat, stories.filter((s) => s.category === cat).length])
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xl">🎭</div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">Story Library</h1>
            <p className="text-muted-foreground text-sm">
              {stories.length} classical Kathakali works — drawn from the Mahabharata, Ramayana, and Puranas
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          { label: "Stories", value: stories.length, color: "text-primary" },
          { label: "Characters", value: "100+", color: "text-amber-600" },
          { label: "Sopanam Songs", value: stories.reduce((a, s) => a + s.sopanamSongs.length, 0), color: "text-rose-600" },
          { label: "Mudras", value: 12, color: "text-emerald-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-3 text-center">
            <p className={`text-xl font-bold font-serif ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Search + filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search stories, characters, or themes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {storyCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 opacity-60 text-xs">{counts[cat] ?? 0}</span>
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Story grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <BookOpen size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg">No stories found for "{search}"</p>
          <button onClick={() => { setSearch(""); setActiveCategory("All"); }} className="mt-3 text-primary text-sm hover:underline">
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((story, i) => (
            <StoryCard key={story.id} story={story} index={i} />
          ))}
        </div>
      )}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-xs text-muted-foreground pt-2"
      >
        Showing {filtered.length} of {stories.length} works • Kathakali tradition of Kerala, India
      </motion.p>
    </div>
  );
}
