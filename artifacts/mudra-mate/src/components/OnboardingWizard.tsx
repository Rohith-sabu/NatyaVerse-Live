import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  GraduationCap, Hand, Music, Sparkles, BookOpen,
  ChevronRight, ChevronLeft, Compass, Boxes, Star, CheckCircle
} from "lucide-react";
import { Link } from "wouter";

interface OnboardingWizardProps {
  onComplete: () => void;
}

const STEPS = [
  {
    id: "welcome",
    title: "Welcome to NatyaVerse",
    description: "Your personal digital academy for learning Kathakali — the classical dance-drama of Kerala, India.",
    icon: <Star size={32} className="text-amber-500" />,
    color: "bg-amber-50 border-amber-200",
  },
  {
    id: "basics",
    title: "Learn the Basics",
    description: "Start with the fundamentals — history, stage, costumes, the nine emotions (Navarasas), and the six traditional instruments of the Kathakali orchestra.",
    icon: <GraduationCap size={32} className="text-primary" />,
    color: "bg-primary/5 border-primary/20",
    action: { label: "Go to Basics", href: "/basics" },
  },
  {
    id: "mudras",
    title: "Master the Mudras",
    description: "Kathakali has 24 fundamental hand gestures, each with specific meanings. Practice them with AI-powered feedback and voice guidance.",
    icon: <Hand size={32} className="text-red-500" />,
    color: "bg-red-50 border-red-200",
    action: { label: "Explore Mudras", href: "/library" },
  },
  {
    id: "music",
    title: "Discover the Music",
    description: "Explore Sopanam temple music and Jayadeva's Gita Govinda Ashtapadis. Each song includes word-by-word meanings, pronunciation guides, and raga-tala details.",
    icon: <Music size={32} className="text-violet-500" />,
    color: "bg-violet-50 border-violet-200",
    action: { label: "Explore Music", href: "/sopanam" },
  },
  {
    id: "stories",
    title: "Explore 150+ Stories",
    description: "Dive into the vast world of Aattakathas — from Nalacharitham to Kuchelavritham. Each story includes characters, scenes, mudras used, and related songs.",
    icon: <BookOpen size={32} className="text-emerald-500" />,
    color: "bg-emerald-50 border-emerald-200",
    action: { label: "Story Library", href: "/story-library" },
  },
  {
    id: "gurukulam",
    title: "Visit the 3D Gurukulam",
    description: "Experience a virtual Kathakali academy in 3D. Explore the Natya Mandapam, Mudra Shala, Sangeetha Kuteeram, and more — all in an immersive world.",
    icon: <Boxes size={32} className="text-blue-500" />,
    color: "bg-blue-50 border-blue-200",
    action: { label: "Enter Gurukulam", href: "/gurukulam" },
  },
  {
    id: "guru",
    title: "Meet Your AI Guru",
    description: "Ask your AI Kathakali Guru anything — about mudras, stories, music, or practice. Get personalized guidance and answers in your preferred language.",
    icon: <Sparkles size={32} className="text-pink-500" />,
    color: "bg-pink-50 border-pink-200",
    action: { label: "Chat with Guru", href: "/teacher" },
  },
  {
    id: "ready",
    title: "You're All Set!",
    description: "Your NatyaVerse journey begins now. Practice daily, explore stories, and let the AI Guru guide you. Your progress is saved automatically.",
    icon: <CheckCircle size={32} className="text-green-500" />,
    color: "bg-green-50 border-green-200",
  },
];

export default function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isFirst = step === 0;
  const isLast = step === STEPS.length - 1;

  const next = useCallback(() => {
    if (isLast) {
      onComplete();
    } else {
      setStep((s) => s + 1);
    }
  }, [isLast, onComplete]);

  const back = useCallback(() => {
    setStep((s) => Math.max(0, s - 1));
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <Card className={`border-2 ${current.color}`}>
            <CardContent className="p-6 space-y-5">
              {/* Progress dots */}
              <div className="flex items-center justify-center gap-1.5">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === step ? "bg-primary" : i < step ? "bg-primary/40" : "bg-muted"
                    }`}
                  />
                ))}
              </div>

              {/* Icon */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center"
                >
                  {current.icon}
                </motion.div>
              </div>

              {/* Title & description */}
              <div className="text-center space-y-2">
                <h2 className="font-serif font-bold text-xl">{current.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Action button */}
              {current.action && (
                <Link href={current.action.href}>
                  <Button variant="outline" size="sm" className="w-full gap-1" onClick={onComplete}>
                    <Compass size={14} />
                    {current.action.label}
                  </Button>
                </Link>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={back}
                  disabled={isFirst}
                  className={isFirst ? "invisible" : ""}
                >
                  <ChevronLeft size={14} className="mr-1" /> Back
                </Button>

                <Button size="sm" onClick={next} className="gap-1">
                  {isLast ? "Start Learning" : "Next"}
                  <ChevronRight size={14} />
                </Button>
              </div>

              {/* Skip option (not on last step) */}
              {!isLast && (
                <button
                  onClick={onComplete}
                  className="block mx-auto text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Skip onboarding
                </button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
