import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User } from "lucide-react";
import { teacherResponses } from "@/lib/data";

interface Message {
  id: string;
  role: "teacher" | "student";
  text: string;
  timestamp: Date;
}

let _msgCounter = 0;
function nextId() {
  return `msg-${++_msgCounter}`;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: nextId(),
    role: "teacher",
    text: "Namaste. I am Guru Ananda, your guide in the world of classical mudras and Kathakali. I am here to help you understand the deeper meanings behind each gesture, guide your practice, and answer your questions about Indian classical arts.",
    timestamp: new Date(),
  },
  {
    id: nextId(),
    role: "teacher",
    text: "Remember — in Kathakali, the hands are the voice. Each mudra carries centuries of tradition. What would you like to learn today?",
    timestamp: new Date(),
  },
];

const KEYWORD_RESPONSES: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ["pataka", "flag", "blessings"],
    response: "Pataka is one of the most fundamental mudras in Kathakali. It represents a flag, blessings, and the authority of a king. Keep all four fingers straight and pressed firmly together, with the thumb slightly bent. Hold this form for 30 breaths and let it become natural in your hand.",
  },
  {
    keywords: ["tripataka", "trident", "crown"],
    response: "Tripataka — the trident mudra — is formed by bending only the ring finger inward while keeping the other three extended. This gesture symbolizes the divine trident of Lord Shiva, a crown, and the sacred number three. Practice the transition from Pataka to Tripataka smoothly.",
  },
  {
    keywords: ["breath", "breathe", "breathing", "pranayama"],
    response: "Breath is the foundation of all practice. In Kathakali, we say: where the breath goes, the life force follows. Before forming any mudra, take three slow, complete breaths — inhale from the belly, hold briefly, exhale fully. This prepares your nervous system to hold the mudra with steadiness.",
  },
  {
    keywords: ["drishti", "eyes", "gaze", "look"],
    response: "Drishti — the controlled gaze — is essential in Kathakali. Your eyes must follow the movement of your hands. The classical texts describe nine types of gaze, each conveying a different emotion. For beginners, practice keeping the gaze soft and steady, fixed at a point in the middle distance.",
  },
  {
    keywords: ["beginner", "start", "new", "learn", "basics"],
    response: "For a beginner, I recommend starting with Asamyuta Hastas — the single-hand gestures. Begin with Pataka, master it fully, then move to Tripataka, and then Ardhapataka. Spend at least one week on each gesture before moving forward. Mastery of the basics is the foundation of all advanced practice.",
  },
  {
    keywords: ["practice", "daily", "routine", "schedule"],
    response: "Consistency is the secret to mastery. Practice for 20-30 minutes every day rather than two hours once a week. Begin with warm-up exercises for the fingers and wrists, then hold each mudra for 10-15 breaths, focusing on alignment and breath simultaneously.",
  },
  {
    keywords: ["rasa", "emotion", "feeling", "expression"],
    response: "The nine rasas — or emotions — are the heart of Kathakali. Shringara (love), Hasya (humor), Karuna (compassion), Raudra (fury), Veera (heroism), Bhayanaka (terror), Bibhatsa (disgust), Adbhuta (wonder), and Shanta (peace). Each mudra takes on a different character depending on which rasa you are expressing.",
  },
  {
    keywords: ["history", "origin", "kathakali", "kerala", "ancient"],
    response: "Kathakali originated in Kerala, India, in the 17th century, drawing from earlier traditions like Krishnanattam and Koodiyattam. The mudra system codified in the Hastalakshanadeepika text describes 24 fundamental hand gestures. These gestures encode an entire symbolic language that has been preserved across generations of artists.",
  },
  {
    keywords: ["ashtapadi", "ashtapati", "gita govinda", "jayadeva", "lalita", "chandana", "nindati", "viharati", "mugdhe", "yahi", "pasyati", "haririha"],
    response: "Ashtapadis are the 24 lyrical verses from Jayadeva's Gita Govinda (12th century). In Kathakali, selected verses are sung as Kritis during key emotional scenes. Each Ashtapadi carries a specific rasa (emotion) and is matched to a particular raga and tala. For example, 'Lalita Lavanga Lata' is sung in Surutti raga for Nala's introduction, while 'Chandana Charchita' in Kalyani raga captures the joy of divine love. Ask me about any specific Ashtapadi and I will explain its meaning, scene context, and mudra connections.",
  },
  {
    keywords: ["sopanam", "sopanam music", "padam", "kerala music", "temple music"],
    response: "Sopanam is the traditional temple music of Kerala, sung in the sanctum sanctorum (sopanam = steps leading to the shrine). In Kathakali, Sopanam songs (also called Padams) set the emotional tone for each scene. They are typically sung in classical ragas like Bhairavi, Kalyani, and Todi. The interplay between the vocalist (Ponnani) and percussionists creates the rhythmic foundation that guides the performer's mudras and movements.",
  },
  {
    keywords: ["raga", "tala", "melody", "rhythm", "scale"],
    response: "In Kathakali music, raga is the melodic framework and tala is the rhythmic cycle. Each scene uses a specific raga to match its emotional mood — Bhairavi for devotion, Kalyani for joy, Todi for sorrow. The tala (like Adi, Roopaka, or Misra Chapu) provides the rhythmic structure that the percussion follows. Understanding raga-tala relationships deepens your appreciation of how music drives the narrative and emotional arc.",
  },
  {
    keywords: ["costume", "vesha", "makeup", "chutti", "pacha", "kathi", "thaadi", "kari", "minukku"],
    response: "Kathakali costumes (vesha) and makeup (chutti) are elaborate and symbolic. Pacha (green face) signifies noble heroes. Kathi (red and black knife patterns) represents anti-heroes. Thaadi (bearded) includes red, black, and white beard types for warriors and demons. Kari (black) is for female demons. Minukku (polished, natural tones) is for female characters and sages. The rice-paste chutti frame takes 2-3 hours to apply and helps the audience instantly identify each character.",
  },
  {
    keywords: ["nalacharitham", "nala", "damayanthi", "nalacharitham day"],
    response: "Nalacharitham by Unnayi Warrier is the greatest literary masterpiece in Kathakali — a four-day performance covering the love story of Nala and Damayanthi from the Mahabharata. Day 1 introduces Nala's love, Day 2 their divine meeting, Day 3 the separation through Kali's curse, and Day 4 the reunion. It uses Ashtapadis like 'Lalita Lavanga Lata' (Surutti) and 'Chandana Charchita' (Kalyani) to express the emotional depth of each scene.",
  },
  {
    keywords: ["finger", "alignment", "position", "placement"],
    response: "Finger alignment is everything. Each joint of each finger must be consciously placed. Do not let any finger collapse or drift. I recommend practicing in front of a mirror first — see exactly where your fingers fall. Then close your eyes and feel the alignment through sensation alone. That is when true understanding begins.",
  },
  {
    keywords: ["wrist", "arm", "elbow", "shoulder"],
    response: "The energy of a mudra does not begin at the fingers — it originates in the shoulder and flows down through the elbow, wrist, and finally the fingertips. Keep your shoulder relaxed, elbow slightly soft, and allow the energy to travel freely. A stiff shoulder blocks the expression even if the fingers are perfect.",
  },
  {
    keywords: ["meditate", "meditation", "mindful", "focus", "concentrate"],
    response: "Mudra practice is itself a form of meditation. When you hold a gesture with full awareness — of the form, the breath, the gaze, and the meaning — you enter a meditative state. The Natya Shastra speaks of this as 'abhyasa yoga' — the yoga of dedicated practice. Begin each session with a moment of stillness before forming your first gesture.",
  },
];

function getResponse(userText: string): string {
  const lower = userText.toLowerCase();
  for (const { keywords, response } of KEYWORD_RESPONSES) {
    if (keywords.some((k) => lower.includes(k))) {
      return response;
    }
  }
  return teacherResponses[Math.floor(Math.random() * teacherResponses.length)];
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function TeacherChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text || isTyping) return;

    const studentMsg: Message = {
      id: nextId(),
      role: "student",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, studentMsg]);
    setInput("");
    setIsTyping(true);

    const delay = 1000 + Math.random() * 600;
    setTimeout(() => {
      const responseText = getResponse(text);
      const teacherMsg: Message = {
        id: nextId(),
        role: "teacher",
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, teacherMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    // Use h-full so it fills the scrollable main container without creating a second viewport
    <div className="flex flex-col h-full">
      <div className="p-4 sm:p-6 pb-4 flex-shrink-0 border-b border-border">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">Guru Ananda</h1>
          <p className="text-muted-foreground text-sm">Your AI classical arts teacher — ask about mudras, technique, history, or practice guidance.</p>
        </motion.div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 ${msg.role === "student" ? "flex-row-reverse" : "flex-row"}`}
              data-testid={`message-${msg.role}-${msg.id}`}
            >
              <div className="flex-shrink-0 mt-1">
                {msg.role === "teacher" ? (
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-sm shadow-sm">
                    GA
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center text-secondary-foreground">
                    <User size={16} />
                  </div>
                )}
              </div>

              <div className={`max-w-[75%] space-y-1 ${msg.role === "student" ? "items-end" : "items-start"} flex flex-col`}>
                <div className="flex items-center gap-2">
                  {msg.role === "teacher" && (
                    <span className="text-xs font-semibold text-primary">Guru Ananda</span>
                  )}
                  <span className="text-xs text-muted-foreground">{formatTime(msg.timestamp)}</span>
                  {msg.role === "teacher" && (
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-secondary/40 text-secondary-foreground">
                      AI Teacher
                    </Badge>
                  )}
                </div>
                <Card
                  className={`shadow-sm border-0 ${
                    msg.role === "teacher"
                      ? "bg-card"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  <CardContent className="p-3 text-sm leading-relaxed">
                    {msg.text}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex gap-3"
            data-testid="typing-indicator"
          >
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-sm shadow-sm">
              GA
            </div>
            <div className="flex items-center">
              <Card className="shadow-sm border-0 bg-card">
                <CardContent className="p-3 flex gap-1.5 items-center">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="px-4 sm:px-6 py-4 flex-shrink-0 border-t border-border bg-background">
        <div className="flex gap-3 items-end max-w-3xl mx-auto">
          <Textarea
            data-testid="input-message"
            placeholder="Ask about a mudra, your technique, Kathakali history..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            className="resize-none bg-card flex-1"
            disabled={isTyping}
          />
          <Button
            data-testid="button-send-message"
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 w-10 p-0 flex-shrink-0"
          >
            <Send size={16} />
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Press Enter to send, Shift+Enter for a new line
        </p>
      </div>
    </div>
  );
}
