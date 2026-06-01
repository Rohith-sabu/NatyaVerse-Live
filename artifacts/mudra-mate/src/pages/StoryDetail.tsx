import { useParams, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Users, Music, BookOpen, Layers, Star, ChevronRight } from "lucide-react";
import { getStoryById } from "@/lib/stories";
import { mudras } from "@/lib/data";

const categoryColor: Record<string, string> = {
  Epic: "bg-primary/10 text-primary border-primary/30",
  Puranic: "bg-amber-100 text-amber-800 border-amber-300",
  Devotional: "bg-rose-100 text-rose-700 border-rose-300",
  Heroic: "bg-emerald-100 text-emerald-700 border-emerald-300",
};

export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();
  const story = getStoryById(id ?? "");

  if (!story) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center">
        <p className="text-muted-foreground text-lg">Story not found.</p>
        <Link href="/">
          <Button className="mt-4" variant="outline">
            <ArrowLeft size={16} className="mr-2" />
            Back to Library
          </Button>
        </Link>
      </div>
    );
  }

  const relatedMudras = mudras.filter((m) => story.mudrasUsed.includes(m.id));

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6 pb-20">
      {/* Back button */}
      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
        <Link href="/">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <ArrowLeft size={16} />
            Story Library
          </button>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="bg-primary text-primary-foreground border-primary shadow-md">
          <CardContent className="pt-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs">
                    {story.category}
                  </Badge>
                  <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs">
                    {story.source}
                  </Badge>
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold">{story.title}</h1>
                  <p className="text-primary-foreground/70 text-lg mt-1">{story.malayalam}</p>
                </div>
                <p className="text-primary-foreground/80 leading-relaxed text-sm sm:text-base">{story.summary}</p>
              </div>
              <div className="flex sm:flex-col gap-3 sm:gap-2 flex-shrink-0">
                {[
                  { icon: Users, label: `${story.mainCharacters.length} chars` },
                  { icon: Music, label: `${story.sopanamSongs.length} songs` },
                  { icon: BookOpen, label: `${story.mudrasUsed.length} mudras` },
                  { icon: Layers, label: `${story.importantScenes.length} scenes` },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5 text-primary-foreground/80 text-sm">
                    <Icon size={14} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Background */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-primary">Historical Background</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{story.background}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Important Scenes */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                  <Star size={18} />
                  Important Scenes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {story.importantScenes.map((scene, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{scene}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sopanam Songs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                  <Music size={18} />
                  Sopanam Songs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {story.sopanamSongs.map((song, i) => (
                    <div key={i} className="border-l-2 border-accent pl-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-medium text-sm text-foreground">{song.title}</h4>
                        <Badge variant="outline" className="text-xs flex-shrink-0">{song.scene}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed italic">"{song.meaning}"</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Main Characters */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                  <Users size={18} />
                  Characters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {story.mainCharacters.map((char, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm text-foreground">{char.name}</h4>
                      <Badge
                        variant="outline"
                        className={`text-xs ${categoryColor[story.category] ?? ""}`}
                      >
                        {char.role}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{char.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Mudras Used */}
          {relatedMudras.length > 0 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
              <Card className="shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                    <BookOpen size={18} />
                    Mudras in This Story
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedMudras.map((mudra) => (
                    <Link key={mudra.id} href={`/practice?mudra=${mudra.id}`}>
                      <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors group cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{mudra.name}</p>
                          <p className="text-xs text-muted-foreground">{mudra.meaning}</p>
                        </div>
                        <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                  <Link href="/library">
                    <Button variant="outline" size="sm" className="w-full mt-2 text-primary border-primary/30 hover:bg-primary hover:text-primary-foreground">
                      View All Mudras
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Tags */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="font-serif text-base text-primary">Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {story.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs capitalize text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Practice CTA */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
            <Card className="shadow-sm bg-primary/5 border-primary/20">
              <CardContent className="pt-5 pb-5 text-center space-y-3">
                <p className="text-sm font-medium text-foreground">Practice the mudras from this story</p>
                <Link href="/practice">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Go to Practice Studio
                  </Button>
                </Link>
                <Link href="/teacher">
                  <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
                    Ask Guru Ananda
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
