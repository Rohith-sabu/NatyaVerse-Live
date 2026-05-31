let currentUtterance: SpeechSynthesisUtterance | null = null;

function getBestVoice(): SpeechSynthesisVoice | null {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Female") ||
          v.name.includes("Samantha") ||
          v.name.includes("Google US") ||
          v.name.includes("Karen") ||
          v.name.includes("Moira"))
    ) ??
    voices.find((v) => v.lang.startsWith("en")) ??
    voices[0]
  );
}

export function speak(text: string, options?: { rate?: number; pitch?: number }) {
  if (!("speechSynthesis" in window)) return;
  stop();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options?.rate ?? 0.88;
  utterance.pitch = options?.pitch ?? 1.0;
  utterance.volume = 1;

  const doSpeak = () => {
    const voice = getBestVoice();
    if (voice) utterance.voice = voice;
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // Voices may not be loaded yet on first call — wait for them
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    doSpeak();
  } else {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.onvoiceschanged = null;
      doSpeak();
    };
  }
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
  pataka:
    "Pataka mudra. Extend all four fingers straight and press them firmly together. Bend the thumb gently across the palm. This gesture represents a flag, blessing, and royal authority.",
  tripataka:
    "Tripataka mudra. From Pataka, bend only the ring finger inward. The other three remain fully extended. This represents a crown, a trident, and the sacred number three.",
  ardhapataka:
    "Ardhapataka. The half-flag. Keep the index and middle fingers together and extended. Fold the ring and little fingers firmly to the palm. The thumb crosses flat.",
  kartarimukha:
    "Kartarimukha. The scissors face. Spread the index and middle fingers apart cleanly. The other fingers curl to the palm. This represents opposition and duality.",
  mayura:
    "Mayura. The peacock. Bring all five fingertips to meet at a single precise point. Let the wrist curve gracefully downward like a swan's neck.",
  ardhachandra:
    "Ardhachandra. The half moon. Open the palm with all fingers together. Let the thumb extend outward, creating the crescent shape of the moon.",
  arala:
    "Arala. Grace and wind. Curve the index finger gently inward while the other fingers remain extended. This mudra evokes lightness and the breeze.",
  shukatunda:
    "Shukatunda. The parrot's beak. Extend the index finger forward and curl all others to the palm. Precise and pointed, like the tip of an arrow.",
  mushti:
    "Mushti. The fist. Curl all fingers tightly into the palm with the thumb locked over them. This expresses determination, strength, and containment.",
  shikhara:
    "Shikhara. The mountain peak. From a closed fist, raise the thumb straight upward. This represents a tower, a pillar, and steadfast resolve.",
  kapittha:
    "Kapittha. Press the thumb between the index and middle fingers. The other fingers curl naturally. This gesture is used for holding sacred objects and invoking Lakshmi.",
  katakamukha:
    "Katakamukha. Form a perfect circle with the thumb and index finger. The other fingers curve gracefully outward. This is the gesture of a link, a hook, and wearing a necklace.",
  default:
    "Focus on your breath. Let your hands become still. Each mudra is a meditation in motion — form the gesture with full awareness.",
};
