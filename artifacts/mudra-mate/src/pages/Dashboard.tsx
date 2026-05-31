import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { mudras } from "@/lib/data";
import { motion } from "framer-motion";

export default function Dashboard() {
  const recommendedMudra = mudras[0];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-4xl font-serif font-bold text-primary">Mudra Mate</h1>
        <p className="text-muted-foreground text-lg">AI Classical Arts Assistant</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2"
        >
          <Card className="h-full bg-primary text-primary-foreground border-primary-border shadow-md">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Today's Recommendation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-3xl font-bold font-serif mb-1">{recommendedMudra.name}</h3>
                <p className="text-primary-foreground/80">{recommendedMudra.sanskrit} • {recommendedMudra.meaning}</p>
              </div>
              <div className="pt-4">
                <Link href="/practice" data-testid="button-practice-now">
                  <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 cursor-pointer shadow-sm">
                    Practice Now
                  </div>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary">Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>Mudras Mastered</span>
                  <span className="text-accent font-bold">3 / 28</span>
                </div>
                <Progress value={(3/28)*100} className="h-2 bg-muted [&>div]:bg-accent" />
              </div>
              
              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Asamyuta</span>
                    <span>15%</span>
                  </div>
                  <Progress value={15} className="h-1 bg-muted [&>div]:bg-secondary" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Samyuta</span>
                    <span>5%</span>
                  </div>
                  <Progress value={5} className="h-1 bg-muted [&>div]:bg-primary" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Nritta</span>
                    <span>0%</span>
                  </div>
                  <Progress value={0} className="h-1 bg-muted [&>div]:bg-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-serif text-xl text-primary">Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card/50">
                  <div>
                    <h4 className="font-medium text-foreground">Morning Practice</h4>
                    <p className="text-sm text-muted-foreground">Focused on Asamyuta Hastas</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-accent">15 mins</p>
                    <p className="text-xs text-muted-foreground">Yesterday</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}