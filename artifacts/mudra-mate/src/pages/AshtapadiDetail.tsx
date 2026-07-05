import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft, Sparkles, BookOpen, GraduationCap, Mic,
  Play, CheckCircle, Star, Bookmark, BookmarkCheck,
  Trophy, Award, XCircle, Clock, Volume2, VolumeX,
  Music, User, Layers, ChevronRight, RotateCcw,
} from "lucide-react";
import { getAshtapadiById } from "@/lib/ashtapadi";
import type { Ashtapadi } from "@/lib/ashtapadi";

export default function AshtapadiDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  const song = getAshtapadiById(id ?? "");

  if (!song) {
    return (
      <div className="p-6 max-w-4xl mx-auto text-center pt-20">
        <h1 className="text-2xl font-serif font-bold mb-4">Ashtapadi Not Found</h1>
        <p className="text-muted-foreground mb-6">This Ashtapadi is not in our verified database.</p>
        <Link href="/ashtapadi">
          <Button variant="outline"><ArrowLeft size={16} className="mr-2" />Back to Academy</Button>
        </Link>
      </div>
    );
  }

  const difficultyColor = {
    Beginner: "bg-emerald-100 text-emerald-700 border-emerald-300",
    Intermediate: "bg-amber-100 text-amber-700 border-amber-300",
    Advanced: "bg-rose-100 text-rose-700 border-rose-300",
  }[song.difficulty];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/ashtapadi" className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft size={14} /> Ashtapadi Academy
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{song.title}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-6">
          {/* Song Visual Card */}
          <Card className="w-full md:w-80 shrink-0 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-4xl">
                <Sparkles size={40} className="text-amber-700" />
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold">{song.title}</h1>
                <p className="text-lg text-muted-foreground mt-1">{song.sanskrit}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className={difficultyColor}>{song.difficulty}</Badge>
                <Badge variant="outline" className="bg-pink-100 text-pink-700">Ashtapadi</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-1">
                  <Bookmark size={14} /> Save
                </Button>
                <Button size="sm" className="flex-1 gap-1">
                  <Play size={14} /> Listen
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <InfoCard icon={<BookOpen size={16} />} label="Aattakatha" value={song.aattakatha} />
              <InfoCard icon={<Music size={16} />} label="Raga" value={song.raga} />
              <InfoCard icon={<Clock size={16} />} label="Tala" value={song.tala} />
            </div>

            <Card className="border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{song.meaning}</p>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-2">
              {song.relatedRasas.map((r) => (
                <Badge key={r} variant="outline" className="bg-rose-50 text-rose-700 border-rose-200">{r}</Badge>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {song.relatedMudras.map((m) => (
                <Badge key={m} variant="outline" className="bg-primary/10 text-primary border-primary/20">{m}</Badge>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-2 sm:grid-cols-5 w-full">
          <TabsTrigger value="overview"><BookOpen size={14} className="mr-1.5" /> Overview</TabsTrigger>
          <TabsTrigger value="learn"><GraduationCap size={14} className="mr-1.5" /> AI Guru</TabsTrigger>
          <TabsTrigger value="practice"><Mic size={14} className="mr-1.5" /> Practice</TabsTrigger>
          <TabsTrigger value="quiz"><Trophy size={14} className="mr-1.5" /> Quiz</TabsTrigger>
          <TabsTrigger value="revision"><RotateCcw size={14} className="mr-1.5" /> Revision</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <TabsContent value="overview" className="space-y-4">
            <OverviewTab song={song} />
          </TabsContent>
          <TabsContent value="learn" className="space-y-4">
            <LearnTab song={song} />
          </TabsContent>
          <TabsContent value="practice" className="space-y-4">
            <PracticeTab song={song} />
          </TabsContent>
          <TabsContent value="quiz" className="space-y-4">
            <QuizTab song={song} />
          </TabsContent>
          <TabsContent value="revision" className="space-y-4">
            <RevisionTab song={song} />
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="border-border">
      <CardContent className="p-3 space-y-1">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {icon}
          <span className="text-xs">{label}</span>
        </div>
        <p className="text-sm font-medium">{value}</p>
      </CardContent>
    </Card>
  );
}

/* ─── OVERVIEW TAB ───────────────────────────────────────────────────── */
function OverviewTab({ song }: { song: Ashtapadi }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      {/* Word-by-word breakdown */}
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <BookOpen size={18} className="text-primary" />
            Word-by-Word Meaning
          </h3>
          <div className="space-y-3">
            {song.wordByWord.map((w, i) => (
              <div key={i} className="flex items-start gap-4 p-3 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base">{w.word}</span>
                    <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700">{w.pronunciation}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{w.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pronunciation Guide */}
      <Card className="border-border">
        <CardContent className="p-6 space-y-3">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Volume2 size={18} className="text-primary" />
            Pronunciation Guide
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{song.pronunciationGuide}</p>
        </CardContent>
      </Card>

      {/* AI Explanation */}
      <Card className="border-border">
        <CardContent className="p-6 space-y-3">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Sparkles size={18} className="text-primary" />
            AI Scholar Explanation
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{song.aiExplanation}</p>
        </CardContent>
      </Card>

      {/* Metadata */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetaCard label="Composer" value={song.composer} />
        <MetaCard label="Era" value={song.era} />
        <MetaCard label="Scene" value={song.scene} />
        <MetaCard label="Character" value={song.character} />
      </div>
    </motion.div>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="border-border">
      <CardContent className="p-3 space-y-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </CardContent>
    </Card>
  );
}

/* ─── AI GURU LEARN TAB ──────────────────────────────────────────────────── */
function LearnTab({ song }: { song: Ashtapadi }) {
  const [step, setStep] = useState(0);
  const [speaking, setSpeaking] = useState<number | null>(null);

  const steps = [
    { title: "Introduction", content: `Welcome to "${song.title}" from ${song.aattakatha}. This Ashtapadi by ${song.composer} is sung in ${song.raga} raga and ${song.tala} tala. It is performed by the character ${song.character} in the scene: ${song.scene}.`, icon: BookOpen },
    { title: "Meaning", content: song.meaning, icon: Sparkles },
    { title: "Pronunciation", content: song.pronunciationGuide, icon: Volume2 },
    { title: "Dramatic Context", content: song.aiExplanation, icon: User },
    { title: "Expression Guide", content: `Use these mudras: ${song.relatedMudras.join(", ")}. Express these rasas: ${song.relatedRasas.join(", ")}. Focus on the ${song.character}'s emotional state during this scene.`, icon: Layers },
  ];

  const speak = (text: string, index: number) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.85;
      u.pitch = 1.0;
      u.onend = () => setSpeaking(null);
      setSpeaking(index);
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg flex items-center gap-2">
              <GraduationCap size={18} className="text-primary" />
              AI Guru — Step {step + 1} of {steps.length}
            </h3>
            <div className="w-32 bg-border rounded-full h-2">
              <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-200 space-y-3">
            <div className="flex items-center gap-2">
              {(() => {
                const Icon = steps[step].icon;
                return <Icon size={20} className="text-amber-700" />;
              })()}
              <h4 className="font-bold text-amber-800">{steps[step].title}</h4>
            </div>
            <p className="text-sm text-amber-900 leading-relaxed">{steps[step].content}</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => speak(steps[step].content, step)}
              >
                {speaking === step ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {speaking === step ? "Speaking..." : "Listen"}
              </Button>
              {step > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>Previous</Button>
              )}
              {step < steps.length - 1 ? (
                <Button size="sm" onClick={() => setStep((s) => s + 1)} className="gap-1">
                  Next <ChevronRight size={14} />
                </Button>
              ) : (
                <Button size="sm" onClick={() => setStep(0)} className="gap-1">
                  <RotateCcw size={14} /> Restart
                </Button>
              )}
            </div>
          </div>

          {/* Word practice */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Practice Each Word</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {song.wordByWord.map((w, i) => (
                <button
                  key={i}
                  onClick={() => speak(`${w.word}. ${w.meaning}`, 100 + i)}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-muted/30 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{w.word}</p>
                    <p className="text-xs text-muted-foreground">{w.meaning}</p>
                  </div>
                  <Volume2 size={14} className="text-muted-foreground shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ─── PRACTICE TAB ───────────────────────────────────────────────────── */
function PracticeTab({ song }: { song: Ashtapadi }) {
  const [recordingWord, setRecordingWord] = useState<number | null>(null);
  const [recordings, setRecordings] = useState<Record<number, boolean>>({});
  const [feedback, setFeedback] = useState<Record<number, string>>({});

  const simulateRecord = (index: number) => {
    setRecordingWord(index);
    setTimeout(() => {
      setRecordingWord(null);
      setRecordings((r) => ({ ...r, [index]: true }));
      const fb = generateFeedback(song.wordByWord[index]);
      setFeedback((f) => ({ ...f, [index]: fb }));
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2">
            <Mic size={18} className="text-primary" />
            Line-by-Line Practice
          </h3>
          <p className="text-sm text-muted-foreground">
            Practice each word with pronunciation feedback. Record yourself, compare with the reference, and receive AI feedback on rhythm and expression.
          </p>

          <div className="space-y-3">
            {song.wordByWord.map((w, i) => (
              <Card key={i} className="border-border">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-bold text-base">{w.word}</p>
                        <p className="text-sm text-muted-foreground">{w.meaning}</p>
                        <Badge variant="outline" className="text-xs mt-1 bg-amber-50 text-amber-700">{w.pronunciation}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant={recordings[i] ? "outline" : "default"}
                        size="sm"
                        onClick={() => simulateRecord(i)}
                        disabled={recordingWord === i}
                        className="gap-1"
                      >
                        {recordingWord === i ? <Clock size={14} /> : recordings[i] ? <RotateCcw size={14} /> : <Mic size={14} />}
                        {recordingWord === i ? "Recording..." : recordings[i] ? "Re-record" : "Record"}
                      </Button>
                    </div>
                  </div>

                  {recordings[i] && feedback[i] && (
                    <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="flex items-center gap-2">
                        <CheckCircle size={14} className="text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-800">AI Feedback</span>
                      </div>
                      <p className="text-sm text-emerald-700 mt-1">{feedback[i]}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Full song practice */}
          <div className="p-4 bg-muted/30 rounded-lg space-y-3">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <Play size={14} /> Full Ashtapadi Practice Mode
            </h4>
            <p className="text-xs text-muted-foreground">
              Sing the complete opening line: <strong>{song.openingLine}</strong>
            </p>
            <div className="flex gap-2">
              <Button className="gap-2">
                <Mic size={16} /> Start Full Practice
              </Button>
              <Button variant="outline" className="gap-2">
                <Play size={16} /> Play Reference
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function generateFeedback(word: { word: string; meaning: string; pronunciation: string }): string {
  const feedbacks = [
    `Excellent pronunciation of "${word.word}"! The syllables flow naturally. Focus on the ${word.pronunciation.includes("r") ? "rolled 'r'" : "long vowel"} for authenticity.`,
    `Good attempt! The word "${word.word}" requires a slightly softer ${word.pronunciation.split("-")[0]?.toLowerCase() ?? "opening"} sound. Try again with more breath support.`,
    `Very close! The meaning "${word.meaning}" should reflect in your tone. Add gentle emotion to connect sound and sense.`,
    `Strong performance! Your "${word.word}" carries the right weight. Next, connect it smoothly with the following word.`,
  ];
  return feedbacks[Math.floor(Math.random() * feedbacks.length)];
}

/* ─── QUIZ TAB ───────────────────────────────────────────────────── */
interface QuizQ {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

function generateQuiz(song: Ashtapadi): QuizQ[] {
  const q: QuizQ[] = [];
  q.push({
    question: `What is the raga of "${song.title}"?`,
    options: [song.raga, "Saveri", "Kalyani", "Bhairavi"],
    correct: 0,
    explanation: `This Ashtapadi is composed in ${song.raga} raga, which gives it its characteristic mood.`,
  });
  q.push({
    question: `Which character sings "${song.title}" in ${song.aattakatha}?`,
    options: [song.character, "Krishna", "Arjuna", "Brahmin"],
    correct: 0,
    explanation: `${song.character} performs this Ashtapadi in the scene "${song.scene}".`,
  });
  q.push({
    question: `Who composed the Ashtapadis?`,
    options: ["Jayadeva", "Unnayi Variyar", "Kottarakkara Thampuran", "Irayimman Thampi"],
    correct: 0,
    explanation: "All Ashtapadis are from Jayadeva's 12th-century Gita Govinda.",
  });
  if (song.wordByWord.length > 0) {
    q.push({
      question: `What does "${song.wordByWord[0].word}" mean?`,
      options: [song.wordByWord[0].meaning, "Dance", "Flower", "Victory"],
      correct: 0,
      explanation: `"${song.wordByWord[0].word}" means "${song.wordByWord[0].meaning}" in Sanskrit.`,
    });
  }
  q.push({
    question: `What is the tala of "${song.title}"?`,
    options: [song.tala, "Adi", "Misra Chapu", "Rupaka"],
    correct: 0,
    explanation: `This Ashtapadi follows the ${song.tala} rhythmic cycle.`,
  });
  return q;
}

function QuizTab({ song }: { song: Ashtapadi }) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = generateQuiz(song);
  const score = answers.reduce((acc, a, i) => acc + (a === questions[i]?.correct ? 1 : 0), 0);
  const percent = Math.round((score / questions.length) * 100);
  const passed = percent >= 70;

  if (!started) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-border">
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl">{song.title} Quiz</h3>
              <p className="text-sm text-muted-foreground mt-1">Test your mastery of this Ashtapadi</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-muted/40 rounded-lg"><p className="text-lg font-bold">{questions.length}</p><p className="text-xs text-muted-foreground">Questions</p></div>
              <div className="p-3 bg-muted/40 rounded-lg"><p className="text-lg font-bold">70%</p><p className="text-xs text-muted-foreground">To Pass</p></div>
              <div className="p-3 bg-muted/40 rounded-lg"><p className="text-lg font-bold">Words</p><p className="text-xs text-muted-foreground">Tested</p></div>
              <div className="p-3 bg-muted/40 rounded-lg"><p className="text-lg font-bold">Raga</p><p className="text-xs text-muted-foreground">Tested</p></div>
            </div>
            <Button size="lg" onClick={() => setStarted(true)}>Start Quiz</Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (showResults) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <Card className={passed ? "border-emerald-300 bg-emerald-50/30" : "border-amber-300 bg-amber-50/30"}>
          <CardContent className="p-6 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-card flex items-center justify-center border-2">
              {passed ? <Award size={32} className="text-emerald-600" /> : <Trophy size={32} className="text-amber-600" />}
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl">{passed ? "Ashtapadi Scholar!" : "Keep Practicing"}</h3>
              <p className="text-sm text-muted-foreground mt-1">{score} of {questions.length} correct ({percent}%)</p>
            </div>
            {passed && (
              <div className="p-4 bg-white rounded-lg border border-emerald-200 space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Award size={20} className="text-emerald-600" />
                  <h4 className="font-serif font-bold text-lg text-emerald-800">Certificate of Mastery</h4>
                </div>
                <p className="text-sm text-emerald-700">{song.title} — Gita Govinda Scholar</p>
                <p className="text-xs text-muted-foreground">Completed {new Date().toLocaleDateString()}</p>
              </div>
            )}
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => { setStarted(false); setCurrent(0); setAnswers([]); setShowResults(false); }}>Retake</Button>
              <Link href="/achievements"><Button>View Achievements</Button></Link>
            </div>
          </CardContent>
        </Card>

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
      </motion.div>
    );
  }

  const q = questions[current];
  return (
    <div className="space-y-4">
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
                onClick={() => { const next = [...answers]; next[current] = i; setAnswers(next); }}
                className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                  answers[current] === i ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/40 hover:bg-muted/30"
                }`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            {current > 0 && <Button variant="ghost" size="sm" onClick={() => setCurrent((c) => c - 1)}>Previous</Button>}
            <div className="flex-1" />
            {answers[current] !== undefined && (
              <Button size="sm" onClick={() => { if (current < questions.length - 1) setCurrent((c) => c + 1); else setShowResults(true); }}>
                {current < questions.length - 1 ? "Next" : "Finish"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ─── REVISION TAB ───────────────────────────────────────────────────── */
function RevisionTab({ song }: { song: Ashtapadi }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [marked, setMarked] = useState<Record<number, "know" | "review" | null>>({});

  const toggleReveal = (i: number) => setRevealed((r) => ({ ...r, [i]: !r[i] }));
  const mark = (i: number, status: "know" | "review") => setMarked((m) => ({ ...m, [i]: status }));

  const knowCount = Object.values(marked).filter((v) => v === "know").length;
  const reviewCount = Object.values(marked).filter((v) => v === "review").length;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <Card className="border-border">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg flex items-center gap-2">
              <RotateCcw size={18} className="text-primary" />
              Spaced Revision
            </h3>
            <div className="flex gap-3 text-sm">
              <span className="text-emerald-600">{knowCount} Known</span>
              <span className="text-amber-600">{reviewCount} Review</span>
              <span className="text-muted-foreground">{song.wordByWord.length - knowCount - reviewCount} New</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Flip each card to test yourself. Mark words as "Know" or "Needs Review" to track your learning.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {song.wordByWord.map((w, i) => (
              <Card key={i} className="border-border overflow-hidden">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleReveal(i)}
                    className="w-full p-4 text-left space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-lg">{w.word}</p>
                      <Badge variant="outline" className="text-xs">{w.pronunciation}</Badge>
                    </div>
                    <AnimatePresence>
                      {revealed[i] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <p className="text-sm text-muted-foreground pt-2 border-t border-border">{w.meaning}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <p className="text-xs text-muted-foreground">
                      {revealed[i] ? "Click to hide" : "Click to reveal meaning"}
                    </p>
                  </button>
                  {revealed[i] && (
                    <div className="px-4 pb-3 flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1 text-emerald-600 border-emerald-200"
                        onClick={() => mark(i, "know")}
                      >
                        <CheckCircle size={14} /> I Know This
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-1 text-amber-600 border-amber-200"
                        onClick={() => mark(i, "review")}
                      >
                        <Clock size={14} /> Needs Review
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
