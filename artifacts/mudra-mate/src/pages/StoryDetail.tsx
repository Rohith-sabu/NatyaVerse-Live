import { useState } from "react";
import { useParams, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Users, Music, BookOpen, Layers, Star, ChevronRight,
  Play, Video, BookMarked, Zap, ListOrdered, GraduationCap,
  ChevronDown, ChevronUp, ExternalLink, Eye, Hand, Mic2,
  Trophy, Award, CheckCircle, XCircle, Sparkles,
} from "lucide-react";
import { getStoryById } from "@/lib/stories";
import { mudras } from "@/lib/data";
import { ashtapadiSongs } from "@/lib/ashtapadi";

/* ─── colour helpers ─────────────────────────────────────────── */
const categoryColor: Record<string, string> = {
  Epic:       "bg-primary/10 text-primary border-primary/30",
  Puranic:    "bg-amber-100 text-amber-800 border-amber-300",
  Devotional: "bg-rose-100 text-rose-700 border-rose-300",
  Heroic:     "bg-emerald-100 text-emerald-700 border-emerald-300",
};

/* ─── Movement guide per character type ─────────────────────── */
const movementGuides: Record<string, { posture: string; eyes: string; hands: string; walk: string }> = {
  "hero":    { posture: "Upright, chest forward, weight centred", eyes: "Alert, wide — Samam drishti", hands: "Pataka or Tripataka at rest", walk: "Measured, dignified — heel-toe with slight sway" },
  "divine":  { posture: "Open, elevated — crown of head leading", eyes: "Soft, half-closed — Alolita", hands: "Katakamukha in blessing", walk: "Slow, floating — minimal heel-contact" },
  "villain": { posture: "Chest puffed, chin raised — dominance", eyes: "Rolling, threatening — Bhramara", hands: "Mushti or Kartarimukha", walk: "Heavy, deliberate — each step a statement" },
  "female":  { posture: "Gentle S-curve, weight on one hip", eyes: "Expressive, large circles — Kamala drishti", hands: "Hamsasya or Arala at rest", walk: "Small steps — grace over ground-coverage" },
  "devotee": { posture: "Slightly bent — humility before the divine", eyes: "Looking upward — longing", hands: "Anjali or Ardhachandra raised", walk: "Gentle, reverent pacing" },
};

function getMovementGuide(role: string) {
  const r = role.toLowerCase();
  if (r.includes("heroine") || r.includes("wife") || r.includes("mother") || r.includes("queen")) return movementGuides.female;
  if (r.includes("divine") || r.includes("god") || r.includes("avatar")) return movementGuides.divine;
  if (r.includes("villain") || r.includes("demon") || r.includes("antagonist")) return movementGuides.villain;
  if (r.includes("devotee") || r.includes("student") || r.includes("sage")) return movementGuides.devotee;
  return movementGuides.hero;
}

/* ─── TABS ───────────────────────────────────────────────────── */
type Tab = "overview" | "scenes" | "watch" | "learn" | "practice" | "quiz";
const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview",   icon: BookOpen  },
  { id: "scenes",   label: "Scenes",     icon: ListOrdered },
  { id: "watch",    label: "Watch",      icon: Video     },
  { id: "learn",    label: "Learn",      icon: GraduationCap },
  { id: "practice", label: "Practice",   icon: Zap       },
  { id: "quiz",     label: "Quiz",       icon: Trophy    },
];

/* ─── Scene card ─────────────────────────────────────────────── */
function SceneCard({ scene, index }: { scene: string; index: number }) {
  const [open, setOpen] = useState(false);
  const labels = ["Introduction", "Rising Action", "Complication", "Climax Build", "Climax", "Resolution"];
  const label = labels[index] ?? `Scene ${index + 1}`;
  return (
    <Card className="border-border">
      <CardContent className="p-0">
        <button
          onClick={() => setOpen(v => !v)}
          className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/30 transition-colors rounded-md"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
            {index + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide">{label}</p>
            <p className="text-sm text-foreground leading-snug mt-0.5">{scene}</p>
          </div>
          {open ? <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 pt-0 grid grid-cols-1 sm:grid-cols-3 gap-3 ml-11">
                {[
                  { icon: Hand,  label: "Mudra focus",  text: "Watch the performer's hand gestures — each transition signals an emotional shift" },
                  { icon: Eye,   label: "Eye movements", text: "Eyes lead each scene — the rasas (emotions) are first visible in the gaze" },
                  { icon: Mic2,  label: "Song to listen for", text: "The Sopanam singer shifts raga as the scene changes — notice the drum pattern" },
                ].map(({ icon: Icon, label, text }) => (
                  <div key={label} className="bg-muted/40 rounded-md p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-primary">
                      <Icon size={13} />
                      <p className="text-xs font-semibold uppercase tracking-wide">{label}</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────── */
export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();
  const story = getStoryById(id ?? "");
  const [tab, setTab] = useState<Tab>("overview");

  if (!story) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center">
        <p className="text-muted-foreground text-lg">Story not found.</p>
        <Link href="/"><Button className="mt-4" variant="outline"><ArrowLeft size={16} className="mr-2" />Back to Library</Button></Link>
      </div>
    );
  }

  const relatedMudras = mudras.filter((m) => story.mudrasUsed.includes(m.id));
  const ytQuery = encodeURIComponent(`Kathakali ${story.title} full performance`);
  const ytUrl = `https://www.youtube.com/results?search_query=${ytQuery}`;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-5 pb-20">
      {/* Back */}
      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
        <Link href="/">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <ArrowLeft size={16} /> Library
          </button>
        </Link>
      </motion.div>

      {/* Hero card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="bg-primary text-primary-foreground border-primary shadow-md">
          <CardContent className="pt-5 pb-5">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs">{story.category}</Badge>
                  <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs">{story.source}</Badge>
                  <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs">{story.era}</Badge>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold">{story.title}</h1>
                  <p className="text-primary-foreground/70 text-base mt-0.5">{story.malayalam}</p>
                </div>
                <p className="text-primary-foreground/80 leading-relaxed text-sm">{story.summary}</p>

                {/* Watch Performance button */}
                <a href={ytUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium gap-2">
                    <Play size={14} />
                    Watch Full Performance
                    <ExternalLink size={12} />
                  </Button>
                </a>
              </div>

              <div className="flex sm:flex-col gap-3 sm:gap-2 flex-shrink-0 flex-wrap">
                {[
                  { icon: Users, label: `${story.mainCharacters.length} chars` },
                  { icon: Music, label: `${story.sopanamSongs.length} songs` },
                  { icon: BookOpen, label: `${story.mudrasUsed.length} mudras` },
                  { icon: Layers, label: `${story.importantScenes.length} scenes` },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 text-primary-foreground/80 text-xs">
                    <Icon size={13} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tab nav */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
        <div className="flex gap-1 p-1 bg-muted rounded-xl overflow-x-auto">
          {TABS.map(({ id: tid, label, icon: Icon }) => (
            <button
              key={tid}
              onClick={() => setTab(tid)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                tab === tid ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
        >
          {/* ── OVERVIEW ── */}
          {tab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-5">
                <Card>
                  <CardHeader className="pb-3"><CardTitle className="font-serif text-lg text-primary">Historical Background</CardTitle></CardHeader>
                  <CardContent><p className="text-sm text-muted-foreground leading-relaxed">{story.background}</p></CardContent>
                </Card>
                {/* Songs Used in This Topic */}
                <SongsInTopic story={story} />
              </div>

              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="font-serif text-lg text-primary flex items-center gap-2"><Users size={17} /> Characters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {story.mainCharacters.map((char, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-medium text-sm text-foreground">{char.name}</h4>
                          <Badge variant="outline" className={`text-xs ${categoryColor[story.category] ?? ""}`}>{char.role}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{char.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3"><CardTitle className="font-serif text-sm text-primary">Tags</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {story.tags.map(t => (
                        <Badge key={t} variant="outline" className="text-xs capitalize text-muted-foreground">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* ── SCENES ── */}
          {tab === "scenes" && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Click each scene to expand learning notes — mudra focus, eye movements, and what to listen for in the music.</p>
              {story.importantScenes.map((scene, i) => (
                <SceneCard key={i} scene={scene} index={i} />
              ))}
            </div>
          )}

          {/* ── WATCH ── */}
          {tab === "watch" && (
            <div className="space-y-5">
              {/* Full performance */}
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="pt-6 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Play size={28} className="text-primary" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="font-serif font-bold text-xl text-foreground">Watch Full Performance</h3>
                      <p className="text-sm text-muted-foreground">
                        Search YouTube for complete Kathakali performances of <strong>{story.title}</strong>.
                        Traditional performances run 4–8 hours. Look for recordings from Kerala Kalamandalam and major Kathakali festivals.
                      </p>
                      <a href={ytUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 mt-1">
                          <Play size={15} /> Search on YouTube <ExternalLink size={13} />
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Scene-by-scene watch guide */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                    <ListOrdered size={17} /> Scene-by-Scene Watch Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {story.importantScenes.map((scene, i) => (
                    <div key={i} className="flex gap-3 items-start p-3 bg-muted/30 rounded-md">
                      <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-foreground">{scene}</p>
                        <p className="text-xs text-muted-foreground">
                          Watch for: <span className="text-foreground font-medium">{story.mudrasUsed[i % story.mudrasUsed.length] ?? "pataka"}</span> mudra •
                          Song: <span className="text-foreground font-medium">{story.sopanamSongs[Math.min(i, story.sopanamSongs.length - 1)]?.title ?? "Opening"}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* What to look for */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-base text-primary">What to Look For While Watching</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { icon: Hand,  title: "Mudra Transitions", desc: "Each shift in hand position signals a new phrase, emotion or character. Count the mudras — each story uses a distinct vocabulary." },
                      { icon: Eye,   title: "Nine Rasas (Emotions)", desc: "Shringara (love) · Hasya (joy) · Karuna (sorrow) · Raudra (rage) · Veera (courage) · Bhayanaka (fear) · Bibhatsa (disgust) · Adbhuta (wonder) · Shanta (peace)" },
                      { icon: Mic2,  title: "Sopanam Songs", desc: `This story has ${story.sopanamSongs.length} associated songs. Each raga shift signals a scene change. Listen for when the drum pattern slows — that is the reflective moment.` },
                      { icon: Users, title: "Costume & Makeup Codes", desc: "Green face (Pacha) = heroic · Red & black (Kathi) = villain · White beard (Minukku) = noble sage · Orange (Thaadi) = demon · Feminine (Minukku female) = female characters" },
                    ].map(({ icon: Icon, title, desc }) => (
                      <div key={title} className="space-y-1.5">
                        <div className="flex items-center gap-2 text-primary">
                          <Icon size={15} />
                          <p className="text-sm font-semibold">{title}</p>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* ── LEARN ── */}
          {tab === "learn" && (
            <div className="space-y-5">
              {/* Characters with makeup guide */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                    <Users size={17} /> Character & Costume Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  {story.mainCharacters.map((char, i) => {
                    const mv = getMovementGuide(char.role);
                    return (
                      <div key={i} className="border border-border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif font-bold text-base text-foreground">{char.name}</h4>
                            <Badge variant="outline" className={`text-xs mt-1 ${categoryColor[story.category] ?? ""}`}>{char.role}</Badge>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{char.description}</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                          {[
                            { label: "Posture", value: mv.posture },
                            { label: "Eyes", value: mv.eyes },
                            { label: "Hands", value: mv.hands },
                            { label: "Walk", value: mv.walk },
                          ].map(({ label, value }) => (
                            <div key={label} className="bg-muted/40 rounded p-2 space-y-0.5">
                              <p className="text-xs font-semibold text-primary uppercase tracking-wide">{label}</p>
                              <p className="text-xs text-muted-foreground leading-snug">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Storytelling modes */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-base text-primary flex items-center gap-2">
                    <BookMarked size={16} /> Storytelling Learning Modes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { level: "Beginner", color: "border-emerald-200 bg-emerald-50", text: "Focus on the story's main arc: beginning → complication → resolution. Read the summary and follow the scene order without worrying about technique." },
                      { level: "Intermediate", color: "border-amber-200 bg-amber-50", text: "Identify each character by their makeup and costume type. Watch how the performer switches between characters in the same scene." },
                      { level: "Advanced", color: "border-rose-200 bg-rose-50",      text: "Study the sopanam song cycles, mudra sequences, and emotional transitions. Map each scene to its corresponding raga and navarasas." },
                    ].map(({ level, color, text }) => (
                      <div key={level} className={`border rounded-lg p-4 space-y-2 ${color}`}>
                        <p className="text-sm font-bold text-foreground">{level}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Song learning */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-base text-primary flex items-center gap-2">
                    <Music size={16} /> Sopanam Song Learning
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {story.sopanamSongs.map((song, i) => (
                    <div key={i} className="border border-border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-medium text-sm text-foreground">{song.title}</h4>
                        <Badge variant="outline" className="text-xs">{song.scene}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground italic leading-relaxed">"{song.meaning}"</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {["Context", "Pronunciation", "Slow Mode", "Repeat Mode"].map(mode => (
                          <div key={mode} className="text-center p-2 bg-muted/40 rounded text-xs text-muted-foreground border border-border">
                            {mode}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">Learning note:</span> This song is sung in the{" "}
                        {["Bhairavi", "Kalyani", "Todi", "Kambhoji", "Shankarabharanam"][i % 5]} raga.
                        The emotional mood is{" "}
                        {["devotional and tender", "heroic and urgent", "sorrowful and introspective", "joyful and celebratory", "dramatic and intense"][i % 5]}.
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* ── PRACTICE ── */}
          {tab === "practice" && (
            <div className="space-y-5">
              {/* Mudras used */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                    <Hand size={17} /> Mudras in This Story
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedMudras.length > 0 ? (
                    relatedMudras.map((mudra) => (
                      <Link key={mudra.id} href={`/practice?mudra=${mudra.id}`}>
                        <div className="flex items-center justify-between p-3 rounded-md border border-border hover:border-primary/40 hover:bg-muted/30 transition-colors group cursor-pointer">
                          <div>
                            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{mudra.name}</p>
                            <p className="text-xs text-muted-foreground">{mudra.meaning}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground hidden sm:block">Practice</span>
                            <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary" />
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">The mudras in this story (
                      {story.mudrasUsed.join(", ")}
                    ) are available in the Mudra Library.</p>
                  )}
                  <Link href="/library">
                    <Button variant="outline" size="sm" className="w-full mt-1 text-primary border-primary/30 hover:bg-primary hover:text-primary-foreground">
                      View Full Mudra Library
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Learning path */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-base text-primary flex items-center gap-2">
                    <GraduationCap size={16} /> Your Learning Path for {story.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { step: 1, label: "Read the story", desc: "Understand the narrative arc and major characters", done: true },
                      { step: 2, label: "Watch a performance", desc: "Search YouTube for a full Kathakali performance", done: false },
                      { step: 3, label: `Learn ${story.mudrasUsed.length} mudras`, desc: "Practice each hand gesture in the Practice Studio", done: false },
                      { step: 4, label: "Study the sopanam songs", desc: `Learn the ${story.sopanamSongs.length} associated songs in the Learn tab`, done: false },
                      { step: 5, label: "Ask Guru Ananda", desc: "Use the Guru Chat to ask questions about any part of the story", done: false },
                    ].map(({ step, label, desc, done }) => (
                      <div key={step} className={`flex gap-3 items-start p-3 rounded-md border ${done ? "border-emerald-200 bg-emerald-50/50" : "border-border"}`}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5 ${done ? "bg-emerald-500 text-white" : "bg-primary/10 text-primary"}`}>
                          {done ? "✓" : step}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{label}</p>
                          <p className="text-xs text-muted-foreground">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link href="/practice">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                    <Zap size={15} /> Go to Practice Studio
                  </Button>
                </Link>
                <Link href="/teacher">
                  <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground gap-2">
                    <BookMarked size={15} /> Ask Guru Ananda
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* ── QUIZ ── */}
          {tab === "quiz" && (
            <QuizPanel story={story} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── QUIZ PANEL ───────────────────────────────────────────────────── */
interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

function generateQuiz(story: import("@/lib/stories").KathakaliStory): QuizQuestion[] {
  const q: QuizQuestion[] = [];

  q.push({
    question: `What is the source text of "${story.title}"?`,
    options: [
      story.source,
      "Natya Shastra",
      "Rigveda",
      "A random folktale",
    ],
    correct: 0,
    explanation: `This story is drawn from the ${story.source}, a classical Sanskrit text.`,
  });

  q.push({
    question: `Which category does "${story.title}" belong to?`,
    options: ["Epic", "Puranic", "Devotional", "Heroic"].map((c) => c === story.category ? `${c} (correct)` : c),
    correct: ["Epic", "Puranic", "Devotional", "Heroic"].indexOf(story.category),
    explanation: `It is classified as ${story.category} because of its narrative source and thematic tradition.`,
  });

  if (story.mainCharacters.length >= 2) {
    q.push({
      question: `Who is ${story.mainCharacters[0].name} in this story?`,
      options: [
        story.mainCharacters[0].description,
        story.mainCharacters[1]?.description || "A minor supporting character",
        "The villain of the story",
        "A comic relief character",
      ],
      correct: 0,
      explanation: `${story.mainCharacters[0].name} plays the role of ${story.mainCharacters[0].role}.`,
    });
  }

  if (story.mudrasUsed.length > 0) {
    q.push({
      question: `Which mudra is commonly used in "${story.title}"?`,
      options: [
        story.mudrasUsed[0].charAt(0).toUpperCase() + story.mudrasUsed[0].slice(1),
        "Mayura",
        "Shikhara",
        "Anjali",
      ],
      correct: 0,
      explanation: `The ${story.mudrasUsed[0]} mudra features prominently in this Aattakatha.`,
    });
  }

  if (story.importantScenes.length >= 2) {
    q.push({
      question: `Which of these is a key scene in "${story.title}"?`,
      options: [
        story.importantScenes[0],
        "A random cooking scene",
        "Characters discussing the weather",
        "A modern dance performance",
      ],
      correct: 0,
      explanation: `This scene carries the emotional and narrative weight of the story.`,
    });
  }

  if (story.sopanamSongs.length > 0) {
    q.push({
      question: `Which Sopanam song is associated with "${story.title}"?`,
      options: [
        story.sopanamSongs[0].title,
        "Bollywood Hit Song",
        "Pop Music Track",
        "Western Classical Symphony",
      ],
      correct: 0,
      explanation: `"${story.sopanamSongs[0].title}" is a traditional Padam used in this Aattakatha.`,
    });
  }

  return q;
}

function QuizPanel({ story }: { story: import("@/lib/stories").KathakaliStory }) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = generateQuiz(story);
  const score = answers.reduce((acc, a, i) => acc + (a === questions[i]?.correct ? 1 : 0), 0);
  const percent = Math.round((score / questions.length) * 100);
  const passed = percent >= 70;

  if (!started) {
    return (
      <div className="space-y-5">
        <Card className="border-border">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl">{story.title} Quiz</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Test your knowledge of this Aattakatha
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-muted/40 rounded-lg">
                <p className="text-lg font-bold">{questions.length}</p>
                <p className="text-xs text-muted-foreground">Questions</p>
              </div>
              <div className="p-3 bg-muted/40 rounded-lg">
                <p className="text-lg font-bold">70%</p>
                <p className="text-xs text-muted-foreground">To Pass</p>
              </div>
              <div className="p-3 bg-muted/40 rounded-lg">
                <p className="text-lg font-bold">Characters</p>
                <p className="text-xs text-muted-foreground">Tested</p>
              </div>
              <div className="p-3 bg-muted/40 rounded-lg">
                <p className="text-lg font-bold">Mudras</p>
                <p className="text-xs text-muted-foreground">Tested</p>
              </div>
            </div>
            <Button size="lg" onClick={() => setStarted(true)} className="w-full sm:w-auto">
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="space-y-5">
        <Card className={passed ? "border-emerald-300 bg-emerald-50/30" : "border-amber-300 bg-amber-50/30"}>
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-card flex items-center justify-center border-2">
              {passed ? <Award size={32} className="text-emerald-600" /> : <Trophy size={32} className="text-amber-600" />}
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl">
                {passed ? "Congratulations!" : "Keep Learning"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                You scored {score} out of {questions.length} ({percent}%)
              </p>
            </div>
            {passed && (
              <div className="p-4 bg-white rounded-lg border border-emerald-200 space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Award size={20} className="text-emerald-600" />
                  <h4 className="font-serif font-bold text-lg text-emerald-800">Completion Certificate</h4>
                </div>
                <p className="text-sm text-emerald-700">{story.title} — Aattakatha Scholar</p>
                <p className="text-xs text-muted-foreground">Completed on {new Date().toLocaleDateString()}</p>
              </div>
            )}
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => { setStarted(false); setCurrent(0); setAnswers([]); setShowResults(false); }}>
                Retake Quiz
              </Button>
              <Link href="/achievements">
                <Button>View Achievements</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Question review */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-base">Review</h4>
          {questions.map((q, i) => {
            const correct = answers[i] === q.correct;
            return (
              <Card key={i} className={correct ? "border-emerald-200" : "border-rose-200"}>
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    {correct ? <CheckCircle size={16} className="text-emerald-500 mt-0.5" /> : <XCircle size={16} className="text-rose-500 mt-0.5" />}
                    <p className="text-sm font-medium">{q.question}</p>
                  </div>
                  <p className="text-xs text-muted-foreground ml-6">{q.explanation}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Question {current + 1} of {questions.length}</p>
        <div className="w-32 bg-border rounded-full h-2">
          <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>
      </div>

      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-medium text-base">{q.question}</h3>
          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => {
                  const next = [...answers];
                  next[current] = i;
                  setAnswers(next);
                }}
                className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                  answers[current] === i
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/40 hover:bg-muted/30"
                }`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            {current > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setCurrent((c) => c - 1)}>
                Previous
              </Button>
            )}
            <div className="flex-1" />
            {answers[current] !== undefined && (
              <Button
                size="sm"
                onClick={() => {
                  if (current < questions.length - 1) setCurrent((c) => c + 1);
                  else setShowResults(true);
                }}
              >
                {current < questions.length - 1 ? "Next" : "Finish"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ─── SONGS USED IN THIS TOPIC ─────────────────────────────────────────────────── */
function SongsInTopic({ story }: { story: import("@/lib/stories").KathakaliStory }) {
  const [expandedSong, setExpandedSong] = useState<string | null>(null);

  // Find ashtapadis associated with this Aattakatha (fuzzy match on story title)
  const relatedAshtapadis = ashtapadiSongs.filter((a) => {
    const storyTitle = story.title.toLowerCase();
    const aatta = a.aattakatha.toLowerCase();
    return aatta.includes(storyTitle) || storyTitle.includes(aatta.split(" (")[0] ?? "");
  });

  const hasSopanam = story.sopanamSongs.length > 0;
  const hasAshtapadi = relatedAshtapadis.length > 0;
  const totalSongs = story.sopanamSongs.length + relatedAshtapadis.length;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
          <Music size={17} /> Songs Used in This Topic
          <Badge variant="outline" className="text-xs ml-1">{totalSongs} songs</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Sopanam songs */}
        {hasSopanam && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Sopanam & Padams</h4>
            {story.sopanamSongs.map((song, i) => (
              <div key={`sop-${i}`} className="border-l-2 border-accent pl-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-medium text-sm text-foreground">{song.title}</h4>
                  <Badge variant="outline" className="text-xs flex-shrink-0">{song.scene}</Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed italic">"{song.meaning}"</p>
              </div>
            ))}
          </div>
        )}

        {/* Ashtapadis */}
        {hasAshtapadi && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Ashtapadis (Gita Govinda)</h4>
            {relatedAshtapadis.map((song) => (
              <div key={song.id} className="border-l-2 border-amber-400 pl-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-amber-600" />
                    <h4 className="font-medium text-sm text-foreground">{song.title}</h4>
                  </div>
                  <div className="flex gap-1">
                    <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">{song.raga}</Badge>
                    <Badge variant="outline" className="text-xs">{song.scene}</Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{song.meaning}</p>
                <Link href={`/ashtapadi/${song.id}`}>
                  <button className="text-xs text-primary hover:underline flex items-center gap-1">
                    <BookOpen size={12} /> Learn this Ashtapadi
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}

        {!hasSopanam && !hasAshtapadi && (
          <div className="text-center py-4">
            <Music size={24} className="mx-auto text-muted-foreground/30 mb-2" />
            <p className="text-sm text-muted-foreground">
              No verified songs are currently documented for this Aattakatha.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Song associations vary by performance tradition and school.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
