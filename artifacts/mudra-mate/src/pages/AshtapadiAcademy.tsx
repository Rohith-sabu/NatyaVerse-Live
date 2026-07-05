import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, BookOpen, Filter, CheckCircle, ChevronDown, ChevronUp,
  Sparkles, Star, User, Clock, Music, GraduationCap, ArrowRight,
  Bookmark, X
} from "lucide-react";
import {
  ashtapadiSongs, aattakathaList, ragaList, talaList, characterList,
} from "@/lib/ashtapadi";
import type { Ashtapadi } from "@/lib/ashtapadi";
import { Link } from "wouter";

export default function AshtapadiAcademy() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{
    aattakatha: string | null;
    raga: string | null;
    tala: string | null;
    character: string | null;
    difficulty: string | null;
  }>({
    aattakatha: null, raga: null, tala: null, character: null, difficulty: null,
  });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return ashtapadiSongs.filter((song) => {
      const s = search.toLowerCase();
      const matchesSearch =
        !search ||
        song.title.toLowerCase().includes(s) ||
        song.openingLine.toLowerCase().includes(s) ||
        song.aattakatha.toLowerCase().includes(s) ||
        song.character.toLowerCase().includes(s) ||
        song.raga.toLowerCase().includes(s) ||
        song.tala.toLowerCase().includes(s) ||
        song.composer.toLowerCase().includes(s) ||
        song.difficulty.toLowerCase().includes(s) ||
        song.meaning.toLowerCase().includes(s) ||
        song.sanskrit.includes(search);
      const matchesA = !filters.aattakatha || song.aattakatha === filters.aattakatha;
      const matchesR = !filters.raga || song.raga === filters.raga;
      const matchesT = !filters.tala || song.tala === filters.tala;
      const matchesC = !filters.character || song.character === filters.character;
      const matchesD = !filters.difficulty || song.difficulty === filters.difficulty;
      return matchesSearch && matchesA && matchesR && matchesT && matchesC && matchesD;
    });
  }, [search, filters]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;
  const clearFilters = () => setFilters({ aattakatha: null, raga: null, tala: null, character: null, difficulty: null });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div className="flex items-center gap-2">
          <Sparkles size={24} className="text-primary" />
          <h1 className="text-3xl font-serif font-bold text-primary">Ashtapadi Music Academy</h1>
        </div>
        <p className="text-muted-foreground">
          Authentic Gita Govinda Ashtapadis in Kathakali repertoire — word-by-word learning with AI Guru
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        <StatCard value={ashtapadiSongs.length} label="Ashtapadis" icon={<Music size={16} />} />
        <StatCard value={aattakathaList.length} label="Aattakathas" icon={<BookOpen size={16} />} />
        <StatCard value={ragaList.length} label="Ragas" icon={<Star size={16} />} />
        <StatCard value={characterList.length} label="Characters" icon={<User size={16} />} />
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-3"
      >
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by title, first line, story, character, raga, tala, composer, or difficulty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="shrink-0"
          >
            <Filter size={16} className="mr-1.5" />
            Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-1.5">{activeFilterCount}</Badge>
            )}
          </Button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Card className="border-border">
                <CardContent className="p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <FilterDropdown label="Aattakatha" value={filters.aattakatha} options={aattakathaList} onChange={(v) => setFilters((f) => ({ ...f, aattakatha: v }))} />
                    <FilterDropdown label="Raga" value={filters.raga} options={ragaList} onChange={(v) => setFilters((f) => ({ ...f, raga: v }))} />
                    <FilterDropdown label="Tala" value={filters.tala} options={talaList} onChange={(v) => setFilters((f) => ({ ...f, tala: v }))} />
                    <FilterDropdown label="Character" value={filters.character} options={characterList} onChange={(v) => setFilters((f) => ({ ...f, character: v }))} />
                    <FilterDropdown label="Difficulty" value={filters.difficulty} options={["Beginner", "Intermediate", "Advanced"]} onChange={(v) => setFilters((f) => ({ ...f, difficulty: v }))} />
                  </div>
                  {activeFilterCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                      <X size={14} className="mr-1" /> Clear all filters
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Active filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) =>
            value ? (
              <Badge key={key} variant="secondary" className="flex items-center gap-1">
                {value}
                <button onClick={() => setFilters((f) => ({ ...f, [key]: null }))}><X size={12} /></button>
              </Badge>
            ) : null
          )}
        </div>
      )}

      {/* Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filtered.length} of {ashtapadiSongs.length} verified Ashtapadis
          </p>
          {search && <Button variant="ghost" size="sm" onClick={() => setSearch("")}>Clear search</Button>}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Music size={40} className="mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground text-lg">No Ashtapadis match your criteria</p>
            <Button variant="ghost" className="mt-3" onClick={() => { setSearch(""); clearFilters(); }}>
              Reset all filters
            </Button>
          </div>
        )}

        {filtered.map((song, i) => (
          <AshtapadiCard
            key={song.id}
            song={song}
            index={i}
            expanded={expandedId === song.id}
            onToggle={() => setExpandedId(expandedId === song.id ? null : song.id)}
          />
        ))}
      </div>
    </div>
  );
}

function StatCard({ value, label, icon }: { value: number; label: string; icon: React.ReactNode }) {
  return (
    <Card className="border-border">
      <CardContent className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">{icon}</div>
        <div>
          <p className="text-xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function FilterDropdown({ label, value, options, onChange }: { label: string; value: string | null; options: string[]; onChange: (v: string | null) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full h-9 px-3 text-sm rounded-md border border-input bg-card"
      >
        <option value="">All {label}s</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function AshtapadiCard({ song, index, expanded, onToggle }: { song: Ashtapadi; index: number; expanded: boolean; onToggle: () => void }) {
  const difficultyColor = {
    Beginner: "bg-emerald-100 text-emerald-700 border-emerald-300",
    Intermediate: "bg-amber-100 text-amber-700 border-amber-300",
    Advanced: "bg-rose-100 text-rose-700 border-rose-300",
  }[song.difficulty];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <Card className="border-border hover:shadow-md transition-shadow">
        <CardContent className="p-0">
          <button onClick={onToggle} className="w-full p-4 flex items-start gap-4 text-left">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles size={18} className="text-amber-700" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base truncate">{song.title}</h3>
                  <p className="text-sm text-muted-foreground">{song.sanskrit}</p>
                </div>
                <div className="shrink-0 flex items-center gap-1.5">
                  <Badge variant="outline" className={`text-xs ${difficultyColor}`}>{song.difficulty}</Badge>
                  {expanded ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <Badge variant="outline" className="text-xs bg-pink-100 text-pink-700">Ashtapadi</Badge>
                <Badge variant="outline" className="text-xs bg-secondary/10">{song.aattakatha}</Badge>
                <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">{song.raga}</Badge>
                <Badge variant="outline" className="text-xs">{song.tala}</Badge>
                <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">{song.character}</Badge>
                {song.verified && (
                  <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700 flex items-center gap-0.5">
                    <CheckCircle size={10} /> Verified
                  </Badge>
                )}
              </div>
            </div>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-border space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                    <Detail label="Opening Line" value={song.openingLine} />
                    <Detail label="Scene" value={song.scene} />
                    <Detail label="Character" value={song.character} />
                    <Detail label="Composer" value={song.composer} />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{song.meaning}</p>
                  <div className="flex flex-wrap gap-2">
                    {song.relatedRasas.map((r) => (
                      <Badge key={r} variant="outline" className="text-xs bg-rose-50 text-rose-700">{r}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/ashtapadi/${song.id}`} className="flex-1">
                      <Button className="w-full gap-2">
                        <GraduationCap size={16} /> Learn with AI Guru
                      </Button>
                    </Link>
                    <Button variant="outline" size="icon">
                      <Bookmark size={16} />
                    </Button>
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

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}
