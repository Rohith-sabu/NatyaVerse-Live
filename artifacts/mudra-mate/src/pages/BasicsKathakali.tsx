import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Music, Sparkles, ChevronRight, GraduationCap,
  Volume2, Globe, Hand, Star, Clock, Award, Play, Drum,
} from "lucide-react";
import { Link } from "wouter";

export default function BasicsKathakali() {
  const [activeSection, setActiveSection] = useState<"kathakali" | "sopanam" | "ashtapati" | "instruments">("kathakali");

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xl">
            <GraduationCap size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">Basics of Kathakali</h1>
            <p className="text-muted-foreground text-sm">
              Begin your Kathakali journey with the fundamentals
            </p>
          </div>
        </div>
      </motion.div>

      {/* Section selector cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        <SectionCard
          id="kathakali"
          active={activeSection}
          onClick={setActiveSection}
          icon={<BookOpen size={20} />}
          title="Basics of Kathakali"
          subtitle="History, stage, costumes, and more"
          color="bg-primary/10 text-primary"
        />
        <SectionCard
          id="sopanam"
          active={activeSection}
          onClick={setActiveSection}
          icon={<Music size={20} />}
          title="Basics of Sopanam Music"
          subtitle="Temple music tradition of Kerala"
          color="bg-amber-100 text-amber-700"
        />
        <SectionCard
          id="ashtapati"
          active={activeSection}
          onClick={setActiveSection}
          icon={<Sparkles size={20} />}
          title="Basics of Ashtapati Music"
          subtitle="Gita Govinda verses in Kathakali"
          color="bg-pink-100 text-pink-700"
        />
        <SectionCard
          id="instruments"
          active={activeSection}
          onClick={setActiveSection}
          icon={<Drum size={20} />}
          title="Kathakali Instruments"
          subtitle="Chenda, Maddalam, Cymbals & more"
          color="bg-emerald-100 text-emerald-700"
        />
      </motion.div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {activeSection === "kathakali" && <KathakaliBasics />}
          {activeSection === "sopanam" && <SopanamBasics />}
          {activeSection === "ashtapati" && <AshtapatiBasics />}
          {activeSection === "instruments" && <InstrumentsBasics />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function SectionCard({
  id, active, onClick, icon, title, subtitle, color,
}: {
  id: string; active: string; onClick: (id: "kathakali" | "sopanam" | "ashtapati" | "instruments") => void;
  icon: React.ReactNode; title: string; subtitle: string; color: string;
}) {
  const isActive = active === id;
  return (
    <button
      onClick={() => onClick(id as "kathakali" | "sopanam" | "ashtapati")}
      className={`text-left p-4 rounded-xl border transition-all ${
        isActive
          ? "border-primary bg-card shadow-md ring-1 ring-primary/20"
          : "border-border hover:border-primary/40 hover:bg-muted/30"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="font-serif font-bold text-sm">{title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        </div>
      </div>
    </button>
  );
}

/* ─── KATHAKALI BASICS ──────────────────────────────────────────────────── */
function KathakaliBasics() {
  const topics = [
    {
      title: "What is Kathakali?",
      icon: <BookOpen size={16} />,
      content: "Kathakali (literally 'Story-Play') is a classical dance-drama form from Kerala, South India. It originated in the 17th century and combines dance, music, acting, and ritual into a powerful theatrical experience. Performances traditionally last through the night, telling epic stories from the Ramayana, Mahabharata, and Puranas.",
    },
    {
      title: "History & Origin",
      icon: <Clock size={16} />,
      content: "Kathakali emerged in the court of the Raja of Kottarakkara in the mid-17th century, inspired by older temple art forms like Krishnanattam and Ramanattam. Over centuries, it absorbed techniques from martial arts (Kalaripayattu), Sanskrit drama (Kutiyattam), and folk traditions. Today it is recognized by UNESCO as a masterpiece of oral and intangible heritage.",
    },
    {
      title: "The Stage (Kalamandalam)",
      icon: <Star size={16} />,
      content: "Traditional Kathakali is performed on a simple rectangular stage with a large brass lamp (nilavilakku) at the center. Performers enter from behind a curtain (tirasseela) held by two stagehands. The orchestra sits at the back, with singers in the center and percussionists on either side.",
    },
    {
      title: "Characters (Veshas)",
      icon: <Award size={16} />,
      content: "Kathakali characters are categorized by their makeup and costume type: Pacha (noble green-faced heroes), Kathi (anti-heroes with knife-like patterns), Chuvanna Thadi (red-bearded warriors), Vella Thadi (white-bearded sages), Karutha Thadi (black-bearded demons), Kari (black-faced female demons), and Minukku (polished, refined female characters).",
    },
    {
      title: "Musical Instruments",
      icon: <Volume2 size={16} />,
      content: "The Kathakali orchestra features Chenda (cylindrical drum), Maddalam (barrel drum), Chengila (gong), Ilathalam (cymbals), and two vocalists — the main singer (Ponnani) and the supporting singer (Singidi). The Chenda provides the powerful rhythm that drives the dramatic combat scenes.",
    },
    {
      title: "Navarasas — Nine Emotions",
      icon: <Sparkles size={16} />,
      content: "Kathakali expresses nine fundamental emotions: Sringara (love), Hasya (humour), Karuna (compassion), Raudra (anger), Veera (heroism), Bhayanaka (fear), Bibhatsa (disgust), Adbhuta (wonder), and Shanta (peace). Every mudra, facial expression, and body movement serves to communicate these rasas to the audience.",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {topics.map((t, i) => (
          <Card key={i} className="border-border">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center gap-2 text-primary">
                {t.icon}
                <h3 className="font-serif font-bold text-sm">{t.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-5 space-y-3">
          <h3 className="font-serif font-bold text-base flex items-center gap-2">
            <GraduationCap size={18} className="text-primary" />
            Ready to Begin?
          </h3>
          <p className="text-sm text-muted-foreground">
            Start with the 24 basic Mudras, then explore Sopanam Music and Ashtapati songs. The AI Guru will guide you every step of the way.
          </p>
          <div className="flex gap-2 flex-wrap">
            <Link href="/library">
              <Button size="sm"><Hand size={14} className="mr-1.5" /> Learn Mudras</Button>
            </Link>
            <Link href="/practice">
              <Button variant="outline" size="sm"><Play size={14} className="mr-1.5" /> Practice Studio</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ─── SOPANAM BASICS ──────────────────────────────────────────────────── */
function SopanamBasics() {
  return (
    <div className="space-y-4">
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Music size={18} className="text-amber-600" />
            Introduction to Sopanam Music
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sopanam is the classical temple music of Kerala, integrally linked to Kathakali performance tradition. Sung in Sanskrit and Malayalam, these compositions follow ancient ragas and talas. The term "Sopanam" refers to the sacred steps (sopana) of temples, where this music was traditionally performed.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <h4 className="font-medium text-sm text-amber-800 mb-1">History</h4>
              <p className="text-xs text-amber-700 leading-relaxed">
                Originating in Kerala temples, Sopanam music was adapted for Kathakali in the 17th century. Composers like Unnayi Variyar, Kottarakkara Thampuran, and Irayimman Thampi created the classical repertoire of padams, slokams, and ashtapadis.
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <h4 className="font-medium text-sm text-amber-800 mb-1">Importance in Kathakali</h4>
              <p className="text-xs text-amber-700 leading-relaxed">
                The vocalist (Ponnani) leads the orchestra and narrates the story through song. Every emotion, every character entry, every dramatic moment is guided by the music. Without Sopanam, there is no Kathakali.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Types of Sopanam Compositions</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {["Padam", "Slokam", "Ashtapadi", "Chollukettu", "Kannal", "Keli"].map((type) => (
                <Badge key={type} variant="outline" className="text-xs bg-amber-50 text-amber-700 py-1.5 justify-center">
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Card className="border-border">
          <CardContent className="p-4 space-y-2">
            <h4 className="font-serif font-bold text-sm">Basic Rhythm (Tala)</h4>
            <p className="text-xs text-muted-foreground">Adi (8 beats) and Misra Chapu (7 beats) are the most common rhythmic cycles. The Chenda and Maddalam keep the tala while the singer performs.</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 space-y-2">
            <h4 className="font-serif font-bold text-sm">Basic Singing Style</h4>
            <p className="text-xs text-muted-foreground">Sopanam singing uses a nasal, resonant tone with elaborate ornamentation (gamakas). The singer must convey the rasa (emotion) through voice alone.</p>
          </CardContent>
        </Card>
      </div>

      <Link href="/sopanam">
        <Button className="w-full gap-2"><ChevronRight size={16} /> Explore Sopanam Music Library</Button>
      </Link>
    </div>
  );
}

/* ─── ASHTAPATI BASICS ──────────────────────────────────────────────────── */
function AshtapatiBasics() {
  return (
    <div className="space-y-4">
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Sparkles size={18} className="text-pink-600" />
            Introduction to Ashtapati Music
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Ashtapati refers to the 24 lyrical verses from Jayadeva's Gita Govinda (12th century), one of the most celebrated works of Sanskrit literature. In Kathakali, selected Ashtapadis are sung during performances, adapted to the emotional context of the scene. They are typically rendered in slow, meditative ragas with deep emotional expression.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-pink-50 rounded-lg border border-pink-200">
              <h4 className="font-medium text-sm text-pink-800 mb-1">What is an Ashtapati?</h4>
              <p className="text-xs text-pink-700 leading-relaxed">
                "Ashta" means eight and "padi" means steps/verses. Each Ashtapati consists of eight stanzas that describe the divine love of Radha and Krishna. In Kathakali, these are adapted to suit the narrative of various Aattakathas.
              </p>
            </div>
            <div className="p-3 bg-pink-50 rounded-lg border border-pink-200">
              <h4 className="font-medium text-sm text-pink-800 mb-1">Importance in Kathakali</h4>
              <p className="text-xs text-pink-700 leading-relaxed">
                Ashtapadis bring a lyrical, poetic quality to Kathakali. They are used in scenes of love, separation, longing, and divine revelation. The slow tempo allows for elaborate abhinaya (expression) by the dancer.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Structure of an Ashtapati</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "Opening", desc: "Invocation verse" },
                { label: "Charanas", desc: "Eight main stanzas" },
                { label: "Pallavi", desc: "Refrain line" },
                { label: "Mukhari", desc: "Concluding verse" },
              ].map((s, i) => (
                <div key={i} className="p-2 bg-muted/30 rounded-lg text-center">
                  <p className="text-xs font-medium">{s.label}</p>
                  <p className="text-[10px] text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Pronunciation Guide</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Sanskrit in Ashtapadis uses classical pronunciation: "v" is pronounced as a soft "w", "r" is rolled, "sh" is retroflex, and long vowels (ā, ī, ū) must be held for their full duration. The emotional weight of each word is as important as its literal meaning.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Card className="border-border">
          <CardContent className="p-4 space-y-2">
            <h4 className="font-serif font-bold text-sm">Common Ragas</h4>
            <p className="text-xs text-muted-foreground">Surutti, Saveri, Kalyani, Bhairavi, Kamboji, Kedaragowla, and Arabhi are the most commonly used ragas for Ashtapadis in Kathakali.</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 space-y-2">
            <h4 className="font-serif font-bold text-sm">Learning Sequence</h4>
            <p className="text-xs text-muted-foreground">Begin with simpler Ashtapadis like "Haririha Mugdha" (Beginner), progress to "Chandana Charchita" (Intermediate), and finally master "Yahi Madhava" (Advanced).</p>
          </CardContent>
        </Card>
      </div>

      <Link href="/ashtapadi">
        <Button className="w-full gap-2"><ChevronRight size={16} /> Explore Ashtapati Music Academy</Button>
      </Link>
    </div>
  );
}

/* ─── INSTRUMENTS BASICS ──────────────────────────────────────────────────────────────────── */
function InstrumentsBasics() {
  const instruments = [
    {
      name: "Chenda",
      malayalam: "ചെണ്ട",
      type: "Percussion",
      description: "A cylindrical drum with a single head, played with two sticks. The Chenda is the dominant percussion instrument in Kathakali, providing powerful beats for combat and dramatic scenes. It commands the rhythm and drives the intensity of the performance.",
      playingStyle: "The Chenda player (Chenda Vadyakar) uses two sticks to strike the drum head. The right hand plays fast rhythmic patterns while the left hand provides the bass thump. Different strokes produce distinct sounds: the deep 'thud' (thudi) for gravity, the sharp 'pop' (para) for excitement.",
      sceneUsage: "Combat scenes, heroic entries, dramatic confrontations, and high-energy sequences.",
      difficulty: "Very Advanced — requires years of training",
    },
    {
      name: "Maddalam",
      malayalam: "മട്ടലം",
      type: "Percussion",
      description: "A barrel-shaped double-headed drum played with hands. The Maddalam provides a fuller, richer tone than the Chenda and is essential for softer, lyrical scenes. It complements the Chenda and adds depth to the musical texture.",
      playingStyle: "Played with both hands on the two drum heads. The fingers and palms produce a range of tones from deep resonant bass to sharp high notes. The player must synchronize complex rhythms with the Chenda while supporting the vocalists.",
      sceneUsage: "Love scenes, devotional sequences, soft emotional moments, and transitional passages.",
      difficulty: "Advanced — complex hand coordination required",
    },
    {
      name: "Idakka (Ilathalam)",
      malayalam: "ഇഡക്ക / ഇലതാളം",
      type: "Percussion",
      description: "Small bronze cymbals that provide the high-frequency metallic shimmer in the Kathakali orchestra. The Idakka player marks the tala (rhythmic cycle) and adds brilliance to climactic moments.",
      playingStyle: "Held in each hand and struck together. The player must maintain precise timing with the Chenda and Maddalam while marking the structural beats of the tala. Subtle variations in striking technique change the tone.",
      sceneUsage: "Tala marking, climactic emphasis, transition signals, and all standard rhythmic cycles.",
      difficulty: "Intermediate — requires excellent timing",
    },
    {
      name: "Chengila",
      malayalam: "ചെങ്ങില",
      type: "Percussion",
      description: "A large gong struck with a wooden mallet. The Chengila marks major structural transitions in the performance and signals important character entries. Its deep, resonant sound commands attention.",
      playingStyle: "Struck with a padded mallet at specific moments: character entries, scene transitions, and climactic beats. The player must anticipate the flow of the performance and strike precisely at the right instant.",
      sceneUsage: "Character entries, scene openings, climactic moments, and structural transitions.",
      difficulty: "Intermediate — requires deep knowledge of performance structure",
    },
    {
      name: "Vocals (Ponnani)",
      malayalam: "പാടകർ / പൊന്നാണി",
      type: "Voice",
      description: "The lead singer (Ponnani) narrates the story through Sanskrit and Malayalam songs (padams). The second singer (Singidi) supports with harmony and fills. Together they guide the entire emotional arc of the performance.",
      playingStyle: "Sopanam singing uses a nasal, resonant tone with elaborate ornamentation (gamakas). The singer must convey the rasa (emotion) through voice alone, modulating between softness and power as the scene demands.",
      sceneUsage: "Every scene — the vocalist is the primary storyteller throughout.",
      difficulty: "Very Advanced — mastery of ragas, talas, and dramatic expression",
    },
    {
      name: "Kuzhithalam",
      malayalam: "കുഴിതാളം",
      type: "Percussion",
      description: "A pair of small cymbals used in the Keli (preliminary orchestra) section before the main performance. They provide a lighter, more playful accompaniment during the opening invocation.",
      playingStyle: "Played with delicate finger strikes. The Kuzhithalam provides a crisp, bright accompaniment that sets the devotional mood for the Keli.",
      sceneUsage: "Keli (preliminary music), opening invocations, and light devotional passages.",
      difficulty: "Beginner — relatively accessible for new students",
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="border-emerald-200 bg-emerald-50">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Drum size={18} className="text-emerald-600" />
            Kathakali Orchestra (Melam)
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Kathakali orchestra, known as the <strong>Melam</strong>, is a compact ensemble that creates the entire sonic landscape of a performance. Typically consisting of two vocalists, two Chenda players, two Maddalam players, and one Idakka/Chengila player, the Melam can number 5–8 musicians. Every instrument serves a specific dramatic purpose, and together they create music that is both ancient and immediate.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {instruments.map((inst, i) => (
          <Card key={i} className="border-border">
            <CardContent className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="font-serif font-bold text-sm">{inst.name}</h4>
                <Badge variant="outline" className="text-[10px]">{inst.type}</Badge>
              </div>
              <p className="text-xs text-emerald-700 font-medium">{inst.malayalam}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{inst.description}</p>
              <div className="pt-1 space-y-1">
                <p className="text-[11px] text-muted-foreground"><strong className="text-foreground">Playing:</strong> {inst.playingStyle}</p>
                <p className="text-[11px] text-muted-foreground"><strong className="text-foreground">Scenes:</strong> {inst.sceneUsage}</p>
              </div>
              <Badge variant="secondary" className="text-[10px] mt-1">{inst.difficulty}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-5 space-y-3">
          <h3 className="font-serif font-bold text-base flex items-center gap-2">
            <GraduationCap size={18} className="text-primary" />
            Becoming a Melam Musician
          </h3>
          <p className="text-sm text-muted-foreground">
            Training in Kathakali music traditionally begins at the Kalamandalam (arts academy) or under a guru (teacher). Students spend years mastering their instrument before joining a performance ensemble. The Chenda and Maddalam require the most training (8–12 years), while Idakka and Chengila can be learned in 3–5 years.
          </p>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline">Kalamandalam, Thrissur</Badge>
            <Badge variant="outline">Margi, Thiruvananthapuram</Badge>
            <Badge variant="outline">Unnayi Varrier Smaraka Kalanilayam</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
