let currentUtterance: SpeechSynthesisUtterance | null = null;

export function speak(text: string, options?: { rate?: number; pitch?: number }) {
  if (!("speechSynthesis" in window)) return;
  stop();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options?.rate ?? 0.9;
  utterance.pitch = options?.pitch ?? 1.0;
  utterance.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(
    (v) =>
      v.lang.startsWith("en") &&
      (v.name.includes("Female") || v.name.includes("Samantha") || v.name.includes("Google"))
  );
  if (preferred) utterance.voice = preferred;
  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

export function stop() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;
}

export function isSpeaking(): boolean {
  return "speechSynthesis" in window && window.speechSynthesis.speaking;
}

export function isSupported(): boolean {
  return "speechSynthesis" in window;
}

export const mudraVoiceIntros: Record<string, string> = {
  pataka: "Pataka mudra. Extend all four fingers straight and press the thumb across the palm. This gesture represents a flag, blessing, and authority.",
  tripataka: "Tripataka mudra. Bend the ring finger downward while keeping the other fingers extended. This gesture represents a tree, crown, or offering.",
  ardhapataka: "Ardhapataka. The half-flag gesture. Keep the index and middle fingers together and extended, ring and little fingers bent, thumb crossing the palm.",
  kartarimukha: "Kartarimukha. The scissors-face. Separate the index and middle fingers like scissors. This represents opposition and conflict.",
  mayura: "Mayura. The peacock gesture. Bring all five fingertips together. Spread them as a peacock spreads its feathers to attract.",
  ardhachandra: "Ardhachandra. The half-moon. Extend all fingers together and curve them gently inward, forming the crescent of the moon.",
  default: "Focus on your breath. Let your hands become still. Each mudra is a meditation in motion.",
};
