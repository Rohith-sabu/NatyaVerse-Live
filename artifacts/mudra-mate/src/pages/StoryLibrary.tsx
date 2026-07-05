import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, BookOpen, ChevronRight, Users, Music2,
  Music, Layers, BookMarked, ChevronDown, ChevronUp,
  Sparkles,
} from "lucide-react";
import { stories, storyCategories, type KathakaliStory } from "@/lib/stories";
import { ashtapadiSongs, type Ashtapadi } from "@/lib/ashtapadi";
import { Link } from "wouter";

/* ─── colour maps ─────────────────────────────────────────────── */
const catColor: Record<string, string> = {
  Epic:       "bg-primary/10 text-primary border-primary/30",
  Puranic:    "bg-amber-100 text-amber-800 border-amber-300",
  Devotional: "bg-rose-100 text-rose-700 border-rose-300",
  Heroic:     "bg-emerald-100 text-emerald-700 border-emerald-300",
};
const catDot: Record<string, string> = {
  Epic:       "bg-primary",
  Puranic:    "bg-amber-500",
  Devotional: "bg-rose-500",
  Heroic:     "bg-emerald-500",
};

/* ─── flattened song list ─────────────────────────────────────── */
interface FlatSong {
  storyId:   string;
  storyTitle: string;
  storyCategory: string;
  title:  string;
  scene:  string;
  meaning: string;
}

const allSongs: FlatSong[] = stories.flatMap((s) =>
  s.sopanamSongs.map((song) => ({
    storyId:       s.id,
    storyTitle:    s.title,
    storyCategory: s.category,
    title:   song.title,
    scene:   song.scene,
    meaning: song.meaning,
  }))
);

/* ─── Story card ─────────────────────────────────────────────── */
function StoryCard({ story, index }: { story: KathakaliStory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.035 }}
    >
      <Link href={`/stories/${story.id}`}>
        <Card className="h-full hover:shadow-md transition-all duration-200 border-border group cursor-pointer hover:border-primary/30">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${catDot[story.category] ?? "bg-muted-foreground"}`} />
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{story.malayalam}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
            </div>

            <Badge variant="outline" className={`text-xs font-medium ${catColor[story.category] ?? ""}`}>
              {story.category}
            </Badge>

            <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
              {story.summary}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Users size={11} />{story.mainCharacters.length} chars</span>
              <span className="flex items-center gap-1"><Music2 size={11} />{story.sopanamSongs.length} songs</span>
              <span className="flex items-center gap-1"><BookOpen size={11} />{story.mudrasUsed.length} mudras</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

/* ─── Song card ──────────────────────────────────────────────── */
function SongCard({ song, index }: { song: FlatSong; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const dot = catDot[song.storyCategory] ?? "bg-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.025 }}
    >
      <Card className="border-border hover:border-primary/30 transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${dot}`} />
              <div className="min-w-0 flex-1 space-y-1.5">
                <h4 className="font-medium text-sm text-foreground leading-snug">{song.title}</h4>

                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/stories/${song.storyId}`}>
                    <Badge
                      variant="outline"
                      className={`text-xs cursor-pointer hover:opacity-80 transition-opacity ${catColor[song.storyCategory] ?? ""}`}
                    >
                      {song.storyTitle}
                    </Badge>
                  </Link>
                  <Badge variant="outline" className="text-xs text-muted-foreground">
                    {song.scene}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed italic">
                  "{song.meaning}"
                </p>
              </div>
            </div>

            <button
              onClick={() => setExpanded((v) => !v)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors flex-shrink-0 mt-0.5 text-muted-foreground hover:text-foreground"
              aria-label="Toggle learning details"
            >
              {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wide">Context</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      This song is sung during <span className="font-medium text-foreground">{song.scene}</span> of{" "}
                      <span className="font-medium text-foreground">{song.storyTitle}</span>.{" "}
                      It is part of the Sopanam tradition — classical devotional music of Kerala performed alongside Kathakali.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wide">Learning Note</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Sopanam songs follow a specific raga (melodic framework) suited to the emotional mood of the scene.
                      Listen for the interplay between the vocalist and the <em>chenda</em> and <em>maddalam</em> drums.
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <Link href={`/stories/${song.storyId}`}>
                      <button className="text-xs text-primary hover:underline flex items-center gap-1">
                        <BookMarked size={12} />
                        View full story — {song.storyTitle}
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ─── STORIES TAB ────────────────────────────────────────────── */
function StoriesTab() {
  const [search, setSearch]         = useState("");
  const [activeCat, setActiveCat]   = useState("All");

  const filtered = useMemo(() =>
    stories.filter((s) => {
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.malayalam.includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.tags.some((t) => t.includes(q)) ||
        s.mainCharacters.some((c) => c.name.toLowerCase().includes(q));
      return matchQ && (activeCat === "All" || s.category === activeCat);
    }),
  [search, activeCat]);

  const counts = useMemo(() =>
    Object.fromEntries(
      storyCategories.slice(1).map((c) => [c, stories.filter((s) => s.category === c).length])
    ), []);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Stories",   value: stories.length, color: "text-primary" },
          { label: "Characters", value: "100+",          color: "text-amber-600" },
          { label: "Songs",     value: allSongs.length,  color: "text-rose-600" },
          { label: "Ashtapadis", value: 8,               color: "text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3 text-center">
            <p className={`text-xl font-bold font-serif ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + category filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search stories, characters, or themes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {storyCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                activeCat === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
              {cat !== "All" && <span className="ml-1.5 opacity-60 text-xs">{counts[cat]}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <BookOpen size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg">No stories found for "{search}"</p>
          <button onClick={() => { setSearch(""); setActiveCat("All"); }} className="mt-3 text-primary text-sm hover:underline">
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((story, i) => <StoryCard key={story.id} story={story} index={i} />)}
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground pt-2">
        Showing {filtered.length} of {stories.length} works · Kathakali tradition of Kerala, India
      </p>
    </div>
  );
}

/* ─── SOPANAM MUSIC TAB ──────────────────────────────────────── */
function SopanamTab() {
  const [search, setSearch]       = useState("");
  const [activeStory, setActive]  = useState("All");

  const storyTitles = useMemo(() => ["All", ...stories.map((s) => s.title)], []);

  const filtered = useMemo(() =>
    allSongs.filter((song) => {
      const q = search.toLowerCase();
      const matchQ = !q ||
        song.title.toLowerCase().includes(q) ||
        song.storyTitle.toLowerCase().includes(q) ||
        song.meaning.toLowerCase().includes(q) ||
        song.scene.toLowerCase().includes(q);
      const matchS = activeStory === "All" || song.storyTitle === activeStory;
      return matchQ && matchS;
    }),
  [search, activeStory]);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Songs",   value: allSongs.length,                                       color: "text-primary" },
          { label: "Stories",       value: stories.length,                                        color: "text-amber-600" },
          { label: "Opening Songs", value: allSongs.filter((s) => s.scene.includes("1") || s.scene.toLowerCase().includes("opening")).length, color: "text-rose-600" },
          { label: "Genres",        value: 4,                                                     color: "text-emerald-600" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3 text-center">
            <p className={`text-xl font-bold font-serif ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Intro card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Music size={18} className="text-primary" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-semibold text-foreground">About Sopanam Music</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sopanam is the classical temple music of Kerala, integrally linked to Kathakali performance.
                Sung in Sanskrit and Malayalam, these compositions follow ancient ragas and talas.
                Each song is matched to a specific emotional register (<em>navarasas</em>) — from heroic courage
                (<em>veera</em>) to devotional surrender (<em>shanta</em>).
                Click any song card to expand its learning context.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search + story filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search songs by title, story, or meaning…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>
        <div className="w-full sm:w-64">
          <select
            value={activeStory}
            onChange={(e) => setActive(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            {storyTitles.map((t) => (
              <option key={t} value={t}>{t === "All" ? "All Stories" : t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Song list */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <Music size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg">No songs found</p>
          <button onClick={() => { setSearch(""); setActive("All"); }} className="mt-3 text-primary text-sm hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((song, i) => <SongCard key={`${song.storyId}-${song.title}`} song={song} index={i} />)}
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground pt-2">
        Showing {filtered.length} of {allSongs.length} songs · Click any card to expand learning details
      </p>
    </div>
  );
}

/* ─── ASHTAPATI MUSIC TAB ───────────────────────────────────── */
function AshtapatiTab() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    if (!search) return ashtapadiSongs;
    const s = search.toLowerCase();
    return ashtapadiSongs.filter(
      (song) =>
        song.title.toLowerCase().includes(s) ||
        song.openingLine.toLowerCase().includes(s) ||
        song.aattakatha.toLowerCase().includes(s) ||
        song.raga.toLowerCase().includes(s) ||
        song.tala.toLowerCase().includes(s) ||
        song.character.toLowerCase().includes(s) ||
        song.composer.toLowerCase().includes(s) ||
        song.difficulty.toLowerCase().includes(s) ||
        song.meaning.toLowerCase().includes(s) ||
        song.sanskrit.includes(search)
    );
  }, [search]);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Ashtapadis", value: ashtapadiSongs.length, color: "text-primary" },
          { label: "Aattakathas", value: new Set(ashtapadiSongs.map(s => s.aattakatha)).size, color: "text-amber-600" },
          { label: "Ragas", value: new Set(ashtapadiSongs.map(s => s.raga)).size, color: "text-rose-600" },
          { label: "Characters", value: new Set(ashtapadiSongs.map(s => s.character)).size, color: "text-emerald-600" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3 text-center">
            <p className={`text-xl font-bold font-serif ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Intro */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles size={18} className="text-primary" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-semibold text-foreground">About Ashtapati Music</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ashtapadis are the 24 lyrical verses from Jayadeva’s Gita Govinda (12th century).
                In Kathakali, selected verses are sung as Kritis during key emotional scenes.
                Each Ashtapadi carries a specific rasa (emotion) and is matched to a particular raga and tala.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by title, first line, story, raga, tala, character, composer, or difficulty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-card"
        />
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <Sparkles size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg">No Ashtapadis found</p>
          <button onClick={() => setSearch("")} className="mt-3 text-primary text-sm hover:underline">Clear search</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((song, i) => (
            <Link key={song.id} href={`/ashtapadi/${song.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group"
              >
                <Card className="border-border hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer h-full">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-sm group-hover:text-primary transition-colors">{song.title}</h3>
                        <p className="text-xs text-muted-foreground">{song.sanskrit}</p>
                      </div>
                      <Badge variant="outline" className="text-xs shrink-0">
                        {song.difficulty}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="outline" className="text-xs bg-pink-100 text-pink-700">Ashtapadi</Badge>
                      <Badge variant="outline" className="text-xs">{song.aattakatha}</Badge>
                      <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">{song.raga}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{song.meaning}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      )}

      <p className="text-center text-xs text-muted-foreground pt-2">
        Showing {filtered.length} of {ashtapadiSongs.length} Ashtapadis
      </p>
    </div>
  );
}

/* ─── MAIN LIBRARY PAGE ──────────────────────────────────────── */
export default function StoryLibrary() {
  const [activeTab, setActiveTab] = useState<"stories" | "sopanam" | "ashtapati">("stories");

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xl">🎭</div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">Library</h1>
            <p className="text-muted-foreground text-sm">
              Classical Kathakali works and Sopanam music of Kerala
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tab selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex gap-1 p-1 bg-muted rounded-xl w-fit"
      >
        <button
          onClick={() => setActiveTab("stories")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === "stories"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Layers size={16} />
          Kathakali Stories
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === "stories" ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"}`}>
            {stories.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("sopanam")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === "sopanam"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Music size={16} />
          Sopanam Music
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === "sopanam" ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"}`}>
            {allSongs.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("ashtapati")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === "ashtapati"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sparkles size={16} />
          Ashtapati Music
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${activeTab === "ashtapati" ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"}`}>
            8
          </span>
        </button>
      </motion.div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "stories" ? <StoriesTab /> : activeTab === "sopanam" ? <SopanamTab /> : <AshtapatiTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
