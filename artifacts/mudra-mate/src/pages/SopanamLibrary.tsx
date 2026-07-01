import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Music, Filter, BookOpen, User, Clock,
  CheckCircle, ChevronDown, ChevronUp, Play, Star, X
} from "lucide-react";
import {
  sopanamSongs, allAattakathas, allRagas, allTalas,
  allCharacters, allTypes, allDifficulties,
} from "@/lib/sopanam";
import type { SopanamSong } from "@/lib/sopanam";

export default function SopanamLibrary() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{
    aattakatha: string | null;
    raga: string | null;
    tala: string | null;
    character: string | null;
    type: string | null;
    difficulty: string | null;
  }>({
    aattakatha: null, raga: null, tala: null,
    character: null, type: null, difficulty: null,
  });
  const [expandedSong, setExpandedSong] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return sopanamSongs.filter((song) => {
      const matchesSearch =
        !search ||
        song.title.toLowerCase().includes(search.toLowerCase()) ||
        song.openingLine.toLowerCase().includes(search.toLowerCase()) ||
        song.aattakatha.toLowerCase().includes(search.toLowerCase()) ||
        song.character.toLowerCase().includes(search.toLowerCase()) ||
        song.raga.toLowerCase().includes(search.toLowerCase()) ||
        song.meaning.toLowerCase().includes(search.toLowerCase());
      const matchesAattakatha = !filters.aattakatha || song.aattakatha === filters.aattakatha;
      const matchesRaga = !filters.raga || song.raga === filters.raga;
      const matchesTala = !filters.tala || song.tala === filters.tala;
      const matchesCharacter = !filters.character || song.character === filters.character;
      const matchesType = !filters.type || song.type === filters.type;
      const matchesDifficulty = !filters.difficulty || song.difficulty === filters.difficulty;
      return matchesSearch && matchesAattakatha && matchesRaga && matchesTala &&
        matchesCharacter && matchesType && matchesDifficulty;
    });
  }, [search, filters]);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const clearFilters = () => setFilters({
    aattakatha: null, raga: null, tala: null,
    character: null, type: null, difficulty: null,
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div className="flex items-center gap-2">
          <Music size={24} className="text-primary" />
          <h1 className="text-3xl font-serif font-bold text-primary">Sopanam Music Library</h1>
        </div>
        <p className="text-muted-foreground">
          Authentic Kathakali Padams, Slokams, and Ashtapadis — verified from classical sources
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        <StatCard value={sopanamSongs.length} label="Songs" icon={<Music size={16} />} />
        <StatCard value={allAattakathas.length} label="Aattakathas" icon={<BookOpen size={16} />} />
        <StatCard value={allRagas.length} label="Ragas" icon={<Star size={16} />} />
        <StatCard value={allCharacters.length} label="Characters" icon={<User size={16} />} />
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
              placeholder="Search by song, opening line, character, raga, or story..."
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
                    <FilterDropdown
                      label="Aattakatha"
                      value={filters.aattakatha}
                      options={allAattakathas}
                      onChange={(v) => setFilters((f) => ({ ...f, aattakatha: v }))}
                    />
                    <FilterDropdown
                      label="Raga"
                      value={filters.raga}
                      options={allRagas}
                      onChange={(v) => setFilters((f) => ({ ...f, raga: v }))}
                    />
                    <FilterDropdown
                      label="Tala"
                      value={filters.tala}
                      options={allTalas}
                      onChange={(v) => setFilters((f) => ({ ...f, tala: v }))}
                    />
                    <FilterDropdown
                      label="Character"
                      value={filters.character}
                      options={allCharacters}
                      onChange={(v) => setFilters((f) => ({ ...f, character: v }))}
                    />
                    <FilterDropdown
                      label="Type"
                      value={filters.type}
                      options={allTypes}
                      onChange={(v) => setFilters((f) => ({ ...f, type: v }))}
                    />
                    <FilterDropdown
                      label="Difficulty"
                      value={filters.difficulty}
                      options={[...allDifficulties]}
                      onChange={(v) => setFilters((f) => ({ ...f, difficulty: v }))}
                    />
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

      {/* Active filters display */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) =>
            value ? (
              <Badge key={key} variant="secondary" className="flex items-center gap-1">
                {value}
                <button onClick={() => setFilters((f) => ({ ...f, [key]: null }))}>
                  <X size={12} />
                </button>
              </Badge>
            ) : null
          )}
        </div>
      )}

      {/* Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filtered.length} of {sopanamSongs.length} verified songs
          </p>
          {search && (
            <Button variant="ghost" size="sm" onClick={() => setSearch("")}>
              Clear search
            </Button>
          )}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Music size={40} className="mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground text-lg">No songs match your criteria</p>
            <Button variant="ghost" className="mt-3" onClick={() => { setSearch(""); clearFilters(); }}>
              Reset all filters
            </Button>
          </div>
        )}

        {filtered.map((song, i) => (
          <SongCard
            key={song.id}
            song={song}
            index={i}
            expanded={expandedSong === song.id}
            onToggle={() => setExpandedSong(expandedSong === song.id ? null : song.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SongCard({
  song, index, expanded, onToggle,
}: {
  song: SopanamSong;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const difficultyColor = {
    Beginner: "bg-emerald-100 text-emerald-700 border-emerald-300",
    Intermediate: "bg-amber-100 text-amber-700 border-amber-300",
    Advanced: "bg-rose-100 text-rose-700 border-rose-300",
  }[song.difficulty];

  const typeColor = {
    Padam: "bg-blue-100 text-blue-700",
    Slokam: "bg-purple-100 text-purple-700",
    Ashtapadi: "bg-pink-100 text-pink-700",
    Chollukettu: "bg-orange-100 text-orange-700",
    Kannal: "bg-teal-100 text-teal-700",
    Keli: "bg-cyan-100 text-cyan-700",
  }[song.type] || "bg-gray-100 text-gray-700";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <Card className="border-border hover:shadow-md transition-shadow">
        <CardContent className="p-0">
          <button
            onClick={onToggle}
            className="w-full p-4 flex items-start gap-4 text-left"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
              <Music size={18} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base truncate">{song.title}</h3>
                  <p className="text-sm text-muted-foreground">{song.malayalam}</p>
                </div>
                <div className="shrink-0 flex items-center gap-1.5">
                  <Badge variant="outline" className={`text-xs ${difficultyColor}`}>
                    {song.difficulty}
                  </Badge>
                  {expanded ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <Badge variant="outline" className={`text-xs ${typeColor}`}>{song.type}</Badge>
                <Badge variant="outline" className="text-xs bg-secondary/10">{song.aattakatha}</Badge>
                <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">{song.raga}</Badge>
                <Badge variant="outline" className="text-xs">{song.tala}</Badge>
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
                  {/* Details grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
                    <DetailItem label="Scene" value={song.scene} />
                    <DetailItem label="Character" value={song.character} />
                    <DetailItem label="Raga" value={song.raga} />
                    <DetailItem label="Tala" value={song.tala} />
                    <DetailItem label="Composer" value={song.composer || "Traditional"} />
                    <DetailItem label="Era" value={song.era || "Classical"} />
                  </div>

                  {/* Meaning */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium flex items-center gap-1.5">
                      <BookOpen size={14} className="text-primary" />
                      Meaning
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{song.meaning}</p>
                  </div>

                  {/* Lyrics (if available) */}
                  {song.lyrics && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium flex items-center gap-1.5">
                        <Music size={14} className="text-primary" />
                        Lyrics (Opening)
                      </h4>
                      <div className="p-3 bg-muted/30 rounded-lg">
                        <p className="text-sm font-medium whitespace-pre-line">{song.lyrics}</p>
                      </div>
                    </div>
                  )}

                  {/* Notes */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium flex items-center gap-1.5">
                      <Star size={14} className="text-primary" />
                      Scholar Notes
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{song.notes}</p>
                  </div>

                  {/* Related */}
                  <div className="flex flex-wrap gap-2">
                    {song.relatedMudras.map((m) => (
                      <Badge key={m} variant="outline" className="text-xs bg-primary/5">Mudra: {m}</Badge>
                    ))}
                    {song.relatedRasas.map((r) => (
                      <Badge key={r} variant="outline" className="text-xs bg-secondary/5">Rasa: {r}</Badge>
                    ))}
                  </div>

                  {/* Practice button */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Play size={14} className="mr-1.5" />
                      Practice Mode
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Clock size={14} className="mr-1.5" />
                      Add to Playlist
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

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}

function StatCard({ value, label, icon }: { value: number; label: string; icon: React.ReactNode }) {
  return (
    <Card className="border-border">
      <CardContent className="p-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <p className="text-xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function FilterDropdown({
  label, value, options, onChange,
}: {
  label: string;
  value: string | null;
  options: string[];
  onChange: (v: string | null) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm"
      >
        <option value="">All {label}s</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
