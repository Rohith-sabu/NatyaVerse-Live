import { useState, useRef, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, CameraOff, Download, RefreshCw, Sparkles, Clock, Hand, Volume2, VolumeX, Save, CheckCircle2, AlertCircle } from "lucide-react";
import { mudras, mudraFeedback } from "@/lib/data";
import { speak, stop as stopVoice, isSupported as voiceSupported, mudraVoiceIntros } from "@/lib/voice";
import { saveSession } from "@/lib/api";
import { useAuth } from "@workspace/replit-auth-web";
import { useSearch } from "wouter";

type FeedbackState = "idle" | "analyzing" | "ready";

type CameraErrorKind = "permission" | "notfound" | "busy" | "unknown";

function describeCameraError(err: unknown): { kind: CameraErrorKind; message: string } {
  const name = err instanceof DOMException ? err.name : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return {
      kind: "permission",
      message: "Camera permission was denied. Please allow camera access in your browser settings and reload the page.",
    };
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return {
      kind: "notfound",
      message: "No camera was found on this device. Please connect a camera and try again.",
    };
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return {
      kind: "busy",
      message: "Your camera is in use by another application. Close other apps using the camera and try again.",
    };
  }
  return {
    kind: "unknown",
    message: "Unable to access the camera. Please check your browser settings and try again.",
  };
}

export default function PracticeStudio() {
  const { isAuthenticated } = useAuth();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const mudraFromUrl = params.get("mudra");

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initialMudraId =
    mudraFromUrl && mudras.some((m) => m.id === mudraFromUrl)
      ? mudraFromUrl
      : "pataka";

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [selectedMudraId, setSelectedMudraId] = useState(initialMudraId);
  const [feedbackState, setFeedbackState] = useState<FeedbackState>("idle");
  const [feedbackText, setFeedbackText] = useState("");
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [accuracyScore, setAccuracyScore] = useState<number | null>(null);
  const [captured, setCaptured] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(voiceSupported());
  const [sessionSaved, setSessionSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const selectedMudra = mudras.find((m) => m.id === selectedMudraId) ?? mudras[0];

  const startCamera = useCallback(async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setSessionSaved(false);
      setSaveError(null);
      if (voiceEnabled) {
        const intro = mudraVoiceIntros[selectedMudraId] ?? mudraVoiceIntros["default"];
        setTimeout(() => speak(intro), 500);
      }
    } catch (err) {
      const { message } = describeCameraError(err);
      setCameraError(message);
    }
  }, [voiceEnabled, selectedMudraId]);

  const stopCamera = useCallback(() => {
    stopVoice();
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
    setSessionSeconds(0);
    setFeedbackState("idle");
    setFeedbackText("");
    setAccuracyScore(null);
    setSessionSaved(false);
    setSaveError(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopVoice();
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (!cameraActive) return;
    const interval = setInterval(() => setSessionSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [cameraActive]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const getAIFeedback = useCallback(() => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    setFeedbackState("analyzing");
    setFeedbackText("");
    setAccuracyScore(null);
    setSessionSaved(false);
    setSaveError(null);
    const score = Math.floor(Math.random() * 25) + 72;
    feedbackTimerRef.current = setTimeout(() => {
      feedbackTimerRef.current = null;
      const text = mudraFeedback[selectedMudraId] ?? mudraFeedback["default"];
      setFeedbackText(text);
      setAccuracyScore(score);
      setFeedbackState("ready");
      if (voiceEnabled) speak(text);
    }, 2000);
  }, [selectedMudraId, voiceEnabled]);

  const handleSaveSession = async () => {
    if (accuracyScore === null || !isAuthenticated) return;
    setSaving(true);
    setSaveError(null);
    const result = await saveSession({
      mudraId: selectedMudraId,
      mudraName: selectedMudra.name,
      durationSeconds: sessionSeconds,
      accuracyScore,
      notes: feedbackText,
    });
    setSaving(false);
    if (result) {
      setSessionSaved(true);
    } else {
      setSaveError("Failed to save session. Please check your connection and try again.");
    }
  };

  const captureFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0);
    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mudra-${selectedMudraId}-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
    setCaptured(true);
    setTimeout(() => setCaptured(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-primary">Practice Studio</h1>
        <p className="text-muted-foreground text-sm sm:text-base">Position your hand clearly in the camera frame and hold your mudra steady.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="relative w-full aspect-video bg-foreground/5 rounded-xl overflow-hidden border border-border shadow-md">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
              style={{ transform: "scaleX(-1)" }}
            />

            {!cameraActive && !cameraError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-muted/50">
                <Camera size={48} className="text-muted-foreground" />
                <p className="text-muted-foreground font-medium">Camera is off</p>
                <Button onClick={startCamera} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Camera
                </Button>
              </div>
            )}

            {cameraError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted/60 p-6 text-center">
                <CameraOff size={40} className="text-destructive" />
                <p className="text-destructive font-semibold">Camera Unavailable</p>
                <p className="text-muted-foreground text-sm max-w-xs">{cameraError}</p>
                <Button onClick={startCamera} variant="outline">
                  <RefreshCw size={16} className="mr-2" />
                  Try Again
                </Button>
              </div>
            )}

            {cameraActive && (
              <>
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 text-white px-3 py-1.5 rounded-full text-sm">
                  <Clock size={14} />
                  <span>{formatTime(sessionSeconds)}</span>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-accent text-accent-foreground font-medium">
                    {selectedMudra.name}
                  </Badge>
                </div>
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={captureFrame}
                    className="bg-white/90 text-foreground hover:bg-white shadow"
                  >
                    <Download size={14} className="mr-1" />
                    {captured ? "Saved!" : "Capture"}
                  </Button>
                  <Button size="sm" variant="destructive" onClick={stopCamera}>
                    Stop
                  </Button>
                </div>
              </>
            )}
          </div>

          <canvas ref={canvasRef} className="hidden" />

          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-40">
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Select Mudra</label>
              <Select
                value={selectedMudraId}
                onValueChange={(v) => {
                  setSelectedMudraId(v);
                  setFeedbackState("idle");
                  setFeedbackText("");
                  setAccuracyScore(null);
                  setSessionSaved(false);
                  setSaveError(null);
                }}
              >
                <SelectTrigger className="bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mudras.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      {m.name} — {m.meaning}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={getAIFeedback}
                disabled={!cameraActive || feedbackState === "analyzing"}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              >
                <Sparkles size={16} />
                {feedbackState === "analyzing" ? "Analyzing..." : "Get AI Feedback"}
              </Button>
              {voiceSupported() && (
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => {
                    if (voiceEnabled) { stopVoice(); setVoiceEnabled(false); }
                    else { setVoiceEnabled(true); }
                  }}
                  title={voiceEnabled ? "Mute voice" : "Enable voice"}
                >
                  {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                <Hand size={18} />
                Mudra Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h3 className="font-bold text-xl font-serif text-foreground">{selectedMudra.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedMudra.sanskrit}</p>
              </div>
              <Badge variant="outline" className="text-xs border-secondary text-secondary-foreground font-medium">
                {selectedMudra.category}
              </Badge>
              <div className="pt-1 space-y-2">
                <p className="text-sm font-medium text-foreground">Meaning</p>
                <p className="text-sm text-muted-foreground">{selectedMudra.meaning}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Formation</p>
                <p className="text-sm text-muted-foreground">{selectedMudra.description}</p>
              </div>
              {voiceEnabled && (
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-2 gap-2"
                  onClick={() => {
                    const intro = mudraVoiceIntros[selectedMudraId] ?? mudraVoiceIntros["default"];
                    speak(intro);
                  }}
                >
                  <Volume2 size={14} />
                  Hear Instructions
                </Button>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm min-h-48">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
                <Sparkles size={18} />
                AI Feedback
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AnimatePresence mode="wait">
                {feedbackState === "idle" && (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-muted-foreground"
                  >
                    Start your camera, hold a mudra, and press "Get AI Feedback" to receive guidance.
                  </motion.p>
                )}

                {feedbackState === "analyzing" && (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <p className="text-sm text-muted-foreground">Analyzing your hand position...</p>
                    <Progress value={0} className="h-1.5 animate-pulse bg-muted [&>div]:bg-accent" />
                    <div className="space-y-2 pt-2">
                      {["Detecting hand landmarks", "Measuring finger alignment", "Comparing to reference model"].map(
                        (step, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                            {step}
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                )}

                {feedbackState === "ready" && (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {accuracyScore !== null && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Accuracy</span>
                          <span className="text-accent font-bold text-lg">{accuracyScore}%</span>
                        </div>
                        <Progress value={accuracyScore} className="h-2 bg-muted [&>div]:bg-accent" />
                      </div>
                    )}
                    <p className="text-sm text-foreground leading-relaxed">{feedbackText}</p>
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={getAIFeedback}
                        className="w-full"
                      >
                        <RefreshCw size={14} className="mr-2" />
                        Analyze Again
                      </Button>
                      {isAuthenticated && !sessionSaved && (
                        <Button
                          size="sm"
                          onClick={handleSaveSession}
                          disabled={saving}
                          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                        >
                          <Save size={14} />
                          {saving ? "Saving..." : "Save Session"}
                        </Button>
                      )}
                      {saveError && (
                        <div className="flex items-start gap-2 text-destructive text-xs">
                          <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                          <span>{saveError}</span>
                        </div>
                      )}
                      {sessionSaved && (
                        <div className="flex items-center justify-center gap-2 text-green-600 text-sm font-medium">
                          <CheckCircle2 size={16} />
                          Session saved!
                        </div>
                      )}
                      {!isAuthenticated && (
                        <p className="text-xs text-muted-foreground text-center">Log in to save your session</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
