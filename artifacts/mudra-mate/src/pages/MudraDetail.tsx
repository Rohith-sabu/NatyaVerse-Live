import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mudras, mudraFeedback, allRasas } from "@/lib/data";
import {
  ArrowLeft, Hand, Sparkles, BookOpen, Eye, Music,
  GraduationCap, Camera, Play, CheckCircle, Star, Info
} from "lucide-react";

export default function MudraDetail() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("formation");
  const mudra = mudras.find((m) => m.id === id);

  if (!mudra) {
    return (
      <div className="p-6 max-w-4xl mx-auto text-center pt-20">
        <h1 className="text-2xl font-serif font-bold mb-4">Mudra Not Found</h1>
        <p className="text-muted-foreground mb-6">The mudra you are looking for does not exist in our library.</p>
        <Link href="/library">
          <Button variant="outline"><ArrowLeft size={16} className="mr-2" />Back to Mudra Library</Button>
        </Link>
      </div>
    );
  }

  const relatedRasasData = allRasas.filter((r) => mudra.relatedRasas.includes(r.name));
  const difficultyColor = {
    Beginner: "bg-emerald-100 text-emerald-700 border-emerald-300",
    Intermediate: "bg-amber-100 text-amber-700 border-amber-300",
    Advanced: "bg-rose-100 text-rose-700 border-rose-300",
  }[mudra.difficulty];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/library" className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft size={14} /> Mudra Library
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{mudra.name}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-6">
          {/* Mudra Visual Card */}
          <Card className="w-full md:w-80 shrink-0 bg-gradient-to-br from-primary/5 to-secondary/10 border-primary/20">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-4xl">
                <Hand size={40} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold">{mudra.name}</h1>
                <p className="text-lg text-muted-foreground mt-1">{mudra.sanskrit}</p>
                <p className="text-sm text-muted-foreground">{mudra.malayalam}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className={difficultyColor}>
                  {mudra.difficulty}
                </Badge>
                <Badge variant="outline" className="bg-secondary/15 text-secondary-foreground">
                  {mudra.category}
                </Badge>
              </div>
              <Link href={`/practice?mudra=${mudra.id}`}>
                <Button className="w-full mt-2">
                  <Camera size={16} className="mr-2" />
                  Practice This Mudra
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <InfoCard icon={<BookOpen size={16} />} label="Meaning" value={mudra.meaning} />
              <InfoCard icon={<Eye size={16} />} label="Words" value={`${mudra.wordsRepresented.length} terms`} />
              <InfoCard icon={<Music size={16} />} label="Rasas" value={`${mudra.relatedRasas.length} emotions`} />
            </div>

            <Card className="border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{mudra.symbolism}</p>
              </CardContent>
            </Card>

            {/* Related Rasas */}
            <div className="flex flex-wrap gap-2">
              {relatedRasasData.map((rasa) => (
                <Badge key={rasa.id} variant="outline" className={rasa.color}>
                  {rasa.name} — {rasa.meaning}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Detailed Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full">
          <TabsTrigger value="formation">
            <Hand size={14} className="mr-1.5" /> Formation
          </TabsTrigger>
          <TabsTrigger value="learning">
            <GraduationCap size={14} className="mr-1.5" /> Learning
          </TabsTrigger>
          <TabsTrigger value="meaning">
            <BookOpen size={14} className="mr-1.5" /> Meaning
          </TabsTrigger>
          <TabsTrigger value="practice">
            <Camera size={14} className="mr-1.5" /> Practice
          </TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <TabsContent value="formation" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-border">
                <CardContent className="p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h3 className="font-serif font-bold text-lg flex items-center gap-2">
                        <Hand size={18} className="text-primary" />
                        Hand Position
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{mudra.handPosition}</p>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-serif font-bold text-lg flex items-center gap-2">
                        <Sparkles size={18} className="text-primary" />
                        Finger Placement
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{mudra.fingerPlacement}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-muted/40 rounded-lg">
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <Info size={14} className="text-primary" />
                      Guru Guidance
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {mudraFeedback[mudra.id] || mudraFeedback.default}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Example Usage</h4>
                    <ul className="space-y-1.5">
                      {mudra.exampleSentences.map((ex, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle size={14} className="text-primary mt-0.5 shrink-0" />
                          {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="learning" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-border">
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-lg">5-Step Learning Path</h3>
                    <div className="space-y-3">
                      {[
                        { step: 1, title: "Understand", desc: "Read the meaning and symbolism of this mudra. Understand what it represents emotionally and narratively." },
                        { step: 2, title: "Observe", desc: "Study the finger placement and hand position carefully. Notice every detail about which fingers are extended, bent, or touching." },
                        { step: 3, title: "Form", desc: "Practice forming the mudra slowly. Do not rush. Hold each position for 10 seconds, then release and repeat." },
                        { step: 4, title: "Hold", desc: "Once you can form the mudra correctly, practice holding it for 30 seconds while maintaining steady breath and gaze." },
                        { step: 5, title: "Express", desc: "Combine the mudra with facial expressions and body movement. The mudra should tell a story, not just be a hand position." },
                      ].map(({ step, title, desc }) => (
                        <div key={step} className="flex gap-4 p-3 bg-muted/30 rounded-lg">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-bold text-sm text-primary">
                            {step}
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{title}</h4>
                            <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <h4 className="font-medium text-sm text-amber-800 mb-2 flex items-center gap-2">
                      <Star size={14} />
                      Pro Tip from the Guru
                    </h4>
                    <p className="text-sm text-amber-700 leading-relaxed">
                      Practice this mudra in front of a mirror. Watch not just your hands but your wrists, elbows, and shoulders.
                      The mudra extends from your center, not just from your fingers.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="meaning" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-border">
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-lg">Words Represented</h3>
                    <div className="flex flex-wrap gap-2">
                      {mudra.wordsRepresented.map((word) => (
                        <Badge key={word} variant="outline" className="bg-secondary/10 text-secondary-foreground">
                          {word}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-lg">Related Rasas (Emotions)</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relatedRasasData.map((rasa) => (
                        <div key={rasa.id} className={`p-3 rounded-lg ${rasa.color} bg-opacity-20`}>
                          <h4 className="font-medium text-sm">{rasa.name}</h4>
                          <p className="text-xs opacity-80">{rasa.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-lg">Cultural Significance</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{mudra.symbolism}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      In the <em>Hasthalakshanadeepika</em>, the classical text of Kathakali mudras,
                      this gesture is described with precise instructions for finger placement and movement.
                      Each mudra carries not just visual meaning but energetic significance in the classical tradition.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="practice" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="border-border">
                <CardContent className="p-6 space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                      <Camera size={32} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl">AI Practice Mode</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Use your webcam to practice {mudra.name} with real-time guidance
                      </p>
                    </div>
                    <Link href={`/practice?mudra=${mudra.id}`}>
                      <Button size="lg" className="w-full sm:w-auto">
                        <Play size={18} className="mr-2" />
                        Start Practice Session
                      </Button>
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/40 rounded-lg space-y-2">
                      <h4 className="font-medium text-sm">Beginner Lesson</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckCircle size={12} className="text-emerald-500 mt-1 shrink-0" />
                          Learn the basic shape
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={12} className="text-emerald-500 mt-1 shrink-0" />
                          Hold for 10 seconds
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={12} className="text-emerald-500 mt-1 shrink-0" />
                          Repeat 5 times
                        </li>
                      </ul>
                    </div>
                    <div className="p-4 bg-muted/40 rounded-lg space-y-2">
                      <h4 className="font-medium text-sm">Advanced Lesson</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <Star size={12} className="text-amber-500 mt-1 shrink-0" />
                          Combine with eye movements
                        </li>
                        <li className="flex items-start gap-2">
                          <Star size={12} className="text-amber-500 mt-1 shrink-0" />
                          Add facial expressions
                        </li>
                        <li className="flex items-start gap-2">
                          <Star size={12} className="text-amber-500 mt-1 shrink-0" />
                          Perform in sequence
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-3 bg-card border border-border rounded-lg">
      <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}
