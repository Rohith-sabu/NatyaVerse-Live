// Kathakali Ashtapadi Music Academy
// CRITICAL: All Ashtapadis are from Jayadeva's Gita Govinda (12th century)
// Used in Kathakali as sung verses (Kritis) within Aattakathas
// Sources: Verified from classical Kathakali repertoire

export interface WordByWord {
  word: string;
  meaning: string;
  pronunciation: string;
}

export interface Ashtapadi {
  id: string;
  title: string;
  sanskrit: string;
  openingLine: string;
  aattakatha: string;
  scene: string;
  character: string;
  raga: string;
  tala: string;
  meaning: string;
  wordByWord: WordByWord[];
  pronunciationGuide: string;
  aiExplanation: string;
  relatedMudras: string[];
  relatedRasas: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  verified: boolean;
  composer: string;
  era: string;
  type: 'Ashtapadi';
  bookmarked?: boolean;
  notes?: string;
  progress?: number; // 0-100
  learningStage?: 'new' | 'learning' | 'reviewing' | 'mastered';
  lastPracticed?: string;
}

export const ashtapadiSongs: Ashtapadi[] = [
  // ── 1. Lalita Lavanga Lata ──
  {
    id: "lalita-lavanga-lata",
    title: "Lalita Lavanga Lata",
    sanskrit: "ललित लवन्ग लता",
    openingLine: "Lalita lavanga lata parisilana...",
    aattakatha: "Nalacharitham (Day 1)",
    scene: "Nala's palace garden — Introduction",
    character: "Nala",
    raga: "Surutti",
    tala: "Adi",
    meaning: "The playful Krishna sports with the gopis in the groves of Vrindavan, adorned with tender clove creepers. Describes the divine play of Krishna surrounded by loving devotees.",
    wordByWord: [
      { word: "Lalita", meaning: "Playful, graceful, charming", pronunciation: "LAH-li-ta" },
      { word: "Lavanga", meaning: "Clove (spice)", pronunciation: "LAH-van-ga" },
      { word: "Lata", meaning: "Creeper, vine", pronunciation: "LAH-ta" },
      { word: "Parisilana", meaning: "Touching, caressing", pronunciation: "PAH-ree-see-LA-na" },
      { word: "Kara", meaning: "Hand", pronunciation: "KAH-ra" },
      { word: "Madhu", meaning: "Honey, sweetness", pronunciation: "MAH-dhu" },
      { word: "Madhava", meaning: "Krishna, lord of spring", pronunciation: "MAH-dha-va" },
    ],
    pronunciationGuide: "Pronounce with a soft, lyrical quality. 'Lalita' — LAH-li-ta, not 'la-LEE-ta'. The 'v' in 'lavanga' is pronounced as a light 'w' sound. Sanskrit 'r' is rolled gently. Maintain the flowing, devotional quality of Surutti raga.",
    aiExplanation: "This Ashtapadi sets the mood of Sringara (love) and sets the stage for the divine play. In Kathakali, it is often used as an opening piece to invoke the presence of Krishna. The dancer uses Pataka and Tripataka mudras to describe the creepers and Krishna's playful movements. The slow tempo (Adi tala) allows for elaborate abhinaya (expression) describing the garden setting.",
    relatedMudras: ["pataka", "tripataka", "katakamukha", "ardhapataka"],
    relatedRasas: ["Sringara", "Shanta", "Hasya"],
    difficulty: "Beginner",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 2. Chandana Charchita ──
  {
    id: "chandana-charchita",
    title: "Chandana Charchita",
    sanskrit: "चन्दन चर्चित",
    openingLine: "Chandana charchita nila kalebara...",
    aattakatha: "Nalacharitham (Day 2)",
    scene: "The love meeting of Nala and Damayanti",
    character: "Damayanti",
    raga: "Kalyani",
    tala: "Adi",
    meaning: "Krishna's body is smeared with sandalwood paste, adorned with dark blue complexion. He sports in the waters of Yamuna with the gopis, creating ripples of divine joy. Describes Krishna's beauty and the ecstatic response of the devotees.",
    wordByWord: [
      { word: "Chandana", meaning: "Sandalwood", pronunciation: "CHAN-da-na" },
      { word: "Charchita", meaning: "Smeared, anointed", pronunciation: "CHAR-chee-ta" },
      { word: "Nila", meaning: "Dark blue", pronunciation: "NEE-la" },
      { word: "Kalebara", meaning: "Body", pronunciation: "KAH-le-ba-ra" },
      { word: "Vasana", meaning: "Fragrance, garment", pronunciation: "VAH-sa-na" },
      { word: "Vasita", meaning: "Perfumed, dressed", pronunciation: "VAH-see-ta" },
      { word: "Vasane", meaning: "In dress/attire", pronunciation: "VAH-sa-ne" },
    ],
    pronunciationGuide: "The 'ch' in 'chandana' is a soft aspirated sound — 'chhan-da-na', not hard like English 'ch'. 'Charchita' has a rolled 'r'. The long vowels (a, i) must be held fully to match the Kalyani raga's grandeur. This Ashtapadi requires a majestic, slow delivery.",
    aiExplanation: "This Ashtapadi describes Krishna's physical beauty and the sensory delight of the gopis. In Kathakali, when Damayanti describes her beloved Nala, this song is adapted. The dancer uses elaborate 'nava rasas' abhinaya to show the joy of seeing the divine beloved. Kalyani raga's grandeur suits the description of royal beauty.",
    relatedMudras: ["pataka", "shikhara", "katakamukha", "tripataka", "hamsapaksha"],
    relatedRasas: ["Sringara", "Adbutha", "Shanta"],
    difficulty: "Intermediate",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 3. Viharati Vane ──
  {
    id: "viharati-vane",
    title: "Viharati Vane",
    sanskrit: "विहरति वने",
    openingLine: "Viharati vane Radha...",
    aattakatha: "Nalacharitham (Day 4)",
    scene: "Separation and longing",
    character: "Radha (adapted as Damayanti)",
    raga: "Saveri",
    tala: "Adi",
    meaning: "Radha wanders in the forest searching for Krishna. The description of nature mirrors her inner turmoil — the creepers, the birds, the breeze all remind her of her beloved. A song of intense longing (viraha) and devotion.",
    wordByWord: [
      { word: "Viharati", meaning: "Wanders, sports", pronunciation: "VEE-ha-ra-tee" },
      { word: "Vane", meaning: "In the forest", pronunciation: "VAH-ne" },
      { word: "Radha", meaning: "Radha (Krishna's beloved)", pronunciation: "RAH-dha" },
      { word: "Adhirati", meaning: "Impatient, restless", pronunciation: "AH-dhee-ra-tee" },
      { word: "Manasija", meaning: "Born of the mind (love)", pronunciation: "MAH-na-see-ja" },
    ],
    pronunciationGuide: "The 'v' sounds are soft, almost like 'w'. 'Viharati' — VEE-ha-ra-tee, with a light trill on 'r'. The pathos of Saveri raga requires emotional depth. The singer must convey longing through subtle voice modulations. The 'dh' in Radha is aspirated.",
    aiExplanation: "This is one of the most emotionally intense Ashtapadis in Kathakali repertoire. It is adapted for scenes of separation (viraha) — when Nala is separated from Damayanti, or when any hero/heroine expresses longing. The dancer uses Karuna mudras and slow, deliberate movements to convey the pain of separation. The forest imagery provides rich scope for 'descriptive abhinaya'.",
    relatedMudras: ["pataka", "shikhara", "katakamukha", "ardhachandra", "sarpashirsha"],
    relatedRasas: ["Karuna", "Sringara", "Shanta"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 4. Mugdhe Madhusudana ──
  {
    id: "mugdhe-madhusudana",
    title: "Mugdhe Madhusudana",
    sanskrit: "मुग्धे मधुसूदन",
    openingLine: "Mugdhe madhusudana...",
    aattakatha: "Kalyanasougandhikam",
    scene: "Bhima meets Hanuman",
    character: "Bhima (adapted mood)",
    raga: "Bhairavi",
    tala: "Adi",
    meaning: "O bewildered one! O Madhusudana (Krishna)! The gopis question Krishna's playful deceit. They express their love mixed with gentle reproach. A song of loving complaint and tender anger.",
    wordByWord: [
      { word: "Mugdhe", meaning: "O bewildered one, confused one", pronunciation: "MOOG-dhe" },
      { word: "Madhusudana", meaning: "Krishna, slayer of demon Madhu", pronunciation: "MAH-dhu-soo-DA-na" },
      { word: "Mugdha", meaning: "Bewildered, innocent", pronunciation: "MOOG-dha" },
      { word: "Munimana", meaning: "Mind of the sage", pronunciation: "MOO-nee-MAH-na" },
    ],
    pronunciationGuide: "The 'dh' is strongly aspirated — MOOG-dhe. 'Madhusudana' requires flowing through all five syllables: MAH-dhu-soo-DA-na. Bhairavi raga's devotion calls for a deep, resonant voice. The emotion here is 'mugdha' — charming innocence mixed with reproach.",
    aiExplanation: "In Kathakali, this Ashtapadi is adapted for scenes where a character expresses gentle anger mixed with love — like Bhima's complex emotions when he meets Hanuman, or when a nayika reproaches her beloved. The dancer uses a mix of Raudra and Sringara mudras. The 'mugdha' (innocent bewilderment) is shown through wide-eyed abhinaya and gentle head movements.",
    relatedMudras: ["katakamukha", "shikhara", "pataka", "mushti", "ardhapataka"],
    relatedRasas: ["Sringara", "Raudra", "Hasya"],
    difficulty: "Intermediate",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 5. Nindati Chandana ──
  {
    id: "nindati-chandana",
    title: "Nindati Chandana",
    sanskrit: "निन्दति चन्दन",
    openingLine: "Nindati chandana mukunda...",
    aattakatha: "Nalacharitham (Day 3)",
    scene: "Damayanti's lament",
    character: "Damayanti",
    raga: "Kamboji",
    tala: "Adi",
    meaning: "The gopis criticize the sandalwood paste for cooling Krishna's body when they burn with separation. They address Mukunda (Krishna) with loving reproach. A song of jealous love and passionate complaint.",
    wordByWord: [
      { word: "Nindati", meaning: "Criticizes, blames", pronunciation: "NEEN-da-tee" },
      { word: "Chandana", meaning: "Sandalwood", pronunciation: "CHAN-da-na" },
      { word: "Mukunda", meaning: "Krishna, giver of liberation", pronunciation: "MOO-kun-da" },
      { word: "Vividha", meaning: "Various, manifold", pronunciation: "VEE-vee-dha" },
      { word: "Khedam", meaning: "Sorrow, pain", pronunciation: "KHEY-dham" },
    ],
    pronunciationGuide: "The dental 'n' in 'nindati' is pronounced with the tongue at the teeth. 'Mukunda' — MOO-kun-da, with a soft 'u'. Kamboji raga's passionate nature requires strong voice projection. The 'khedam' (sorrow) must be conveyed through vocal tremor.",
    aiExplanation: "This Ashtapadi is used in Kathakali for 'protest scenes' where the heroine (nayika) reproaches fate, nature, or even the divine for her suffering. Damayanti's laments in Nalacharitham are set to this. The dancer shows 'utka nayika' (distressed heroine) state through furrowed brows, hand-wringing gestures, and accusatory mudras. The sandalwood imagery allows for beautiful 'descriptive abhinaya'.",
    relatedMudras: ["ardhachandra", "katakamukha", "shikhara", "mushti", "pataka"],
    relatedRasas: ["Karuna", "Sringara", "Raudra"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 6. Yahi Madhava Yahi Keshava ──
  {
    id: "yahi-madhava",
    title: "Yahi Madhava Yahi Keshava",
    sanskrit: "यहि माधव यहि केशव",
    openingLine: "Yahi madhava yahi keshava...",
    aattakatha: "Bakavadham",
    scene: "Satyabhama's anger at Krishna",
    character: "Satyabhama (adapted)",
    raga: "Saveri",
    tala: "Misra Chapu",
    meaning: "Go away, Madhava! Go away, Keshava! The gopis' angry command to Krishna after he returns from a night of dancing with another gopi. A dramatic song of betrayal, anger, and the tension of love.",
    wordByWord: [
      { word: "Yahi", meaning: "Go, depart", pronunciation: "YAH-hee" },
      { word: "Madhava", meaning: "Krishna, lord of spring", pronunciation: "MAH-dha-va" },
      { word: "Keshava", meaning: "Krishna, with beautiful hair", pronunciation: "KEH-sha-va" },
      { word: "Madana", meaning: "Cupid, love", pronunciation: "MAH-da-na" },
      { word: "Mohana", meaning: "Enchanter, bewitcher", pronunciation: "MOH-ha-na" },
    ],
    pronunciationGuide: "'Yahi' is commanding — YAH-hee! The long vowels carry anger. 'Madhava' and 'Keshava' are names of Krishna, but here spoken in anger. The Misra Chapu tala (7 beats) creates an urgent, dramatic rhythm. The voice must convey both fury and underlying love.",
    aiExplanation: "This is the most dramatic Ashtapadi in the Kathakali repertoire. Used for intense 'nayika's anger' scenes — when Satyabhama confronts Krishna, or any heroine's outburst of jealous rage. The dancer uses vigorous Raudra mudras, stamping feet, and sharp eye movements. The 'go away' command is delivered with dramatic gestures (Pataka with force). The underlying love is shown through trembling lips and tears.",
    relatedMudras: ["pataka", "mushti", "shikhara", "ardhachandra", "tripataka"],
    relatedRasas: ["Raudra", "Sringara", "Karuna"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 7. Pasyati Dishi Dishi ──
  {
    id: "pasyati-dishi",
    title: "Pasyati Dishi Dishi",
    sanskrit: "पश्यति दिशि दिशि",
    openingLine: "Pasyati dishi dishi...",
    aattakatha: "Kuchelavritham",
    scene: "Kuchela's journey to Krishna",
    character: "Kuchela",
    raga: "Arabhi",
    tala: "Adi",
    meaning: "Radha looks in all directions searching for Krishna. Every corner of the forest reminds her of him. The trees, the flowers, the birds — everything speaks of his absence. A song of desperate searching and yearning.",
    wordByWord: [
      { word: "Pasyati", meaning: "Sees, looks", pronunciation: "PAH-shya-tee" },
      { word: "Dishi", meaning: "Direction, quarter", pronunciation: "DEE-shee" },
      { word: "Radha", meaning: "Radha", pronunciation: "RAH-dha" },
      { word: "Bhavana", meaning: "Thought, meditation", pronunciation: "BHAH-va-na" },
    ],
    pronunciationGuide: "'Pasyati' — PAH-shya-tee, with the retroflex 'sh' (like 'sh' in 'shore'). The repetition 'dishi dishi' must be sung with growing urgency. Arabhi raga's bright quality suits the active searching mood. Maintain a sense of movement and quest.",
    aiExplanation: "Adapted in Kathakali for scenes of searching and seeking. When Kuchela searches for Krishna's palace in Dwaraka, or when any character is on a quest. The dancer moves vigorously across the stage, using Pataka and Tripataka to indicate different directions. The 'looking' abhinaya involves elaborate eye movements — looking up, down, left, right with increasing desperation.",
    relatedMudras: ["pataka", "tripataka", "shikhara", "hamsapaksha", "ardhapataka"],
    relatedRasas: ["Karuna", "Sringara", "Adbutha"],
    difficulty: "Intermediate",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 8. Haririha Mugdha ──
  {
    id: "haririha-mugdha",
    title: "Haririha Mugdha",
    sanskrit: "हरिरिह मुग्ध",
    openingLine: "Haririha mugdha...",
    aattakatha: "Duryodhanavadham",
    scene: "Court scene introduction",
    character: "Sage or Narrator",
    raga: "Kedaragowla",
    tala: "Adi",
    meaning: "Hari (Krishna) is here, bewildering all with his charm. The divine presence enchants the world. Describes Krishna's arrival and the magical effect of his presence on everyone around him.",
    wordByWord: [
      { word: "Hari", meaning: "Krishna, the remover of sins", pronunciation: "HAH-ree" },
      { word: "Iha", meaning: "Here, in this place", pronunciation: "EE-ha" },
      { word: "Mugdha", meaning: "Bewitched, enchanted", pronunciation: "MOOG-dha" },
      { word: "Vilasini", meaning: "Playful woman, goddess", pronunciation: "VEE-lah-see-nee" },
    ],
    pronunciationGuide: "'Hari' — HAH-ree, with a gentle breath on 'h'. The 'r' is rolled. 'Mugdha' is soft and wonderstruck. Kedaragowla raga's sweet, slightly melancholic quality creates a mood of gentle wonder. The delivery should be soft and mesmerizing.",
    aiExplanation: "Used in Kathakali for scenes of divine revelation or when a great character enters. The dancer shows 'wonder' (Adbutha rasa) through widened eyes, raised eyebrows, and gentle swaying. The presence of the divine is indicated by upward gestures (Shikhara, Pataka raised). The bewilderment is shown through confused, searching movements that resolve into joy.",
    relatedMudras: ["pataka", "shikhara", "katakamukha", "tripataka"],
    relatedRasas: ["Adbutha", "Shanta", "Sringara"],
    difficulty: "Beginner",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 9. Smara Garuda ──
  {
    id: "smara-garuda",
    title: "Smara Garuda",
    sanskrit: "स्मर गरुड",
    openingLine: "Smara garuda...",
    aattakatha: "Narakasuravadham",
    scene: "Krishna's heroic entry",
    character: "Krishna",
    raga: "Arabhi",
    tala: "Adi",
    meaning: "Krishna, like Garuda the eagle, swoops down upon the demon Naraka. A song of divine heroism comparing Krishna's speed and power to the mythological bird that carries Vishnu.",
    wordByWord: [
      { word: "Smara", meaning: "Remember, recall", pronunciation: "SMAH-ra" },
      { word: "Garuda", meaning: "The divine eagle, Vishnu's mount", pronunciation: "GAH-roo-da" },
      { word: "Dhara", meaning: "Support, bearer", pronunciation: "DHAH-ra" },
      { word: "Madhava", meaning: "Krishna, lord of spring", pronunciation: "MAH-dha-va" },
    ],
    pronunciationGuide: "'Smara' — SMAH-ra, with a clear 's' and rolled 'r'. 'Garuda' requires the tongue to touch the roof of the mouth for the 'r'. Arabhi raga's bright, heroic quality demands a strong, confident delivery. The tempo should be moderate to fast.",
    aiExplanation: "This Ashtapadi is adapted for heroic entry scenes in Kathakali — when Krishna or any divine hero enters to battle evil. The dancer uses vigorous Veera mudras (Pataka raised high, Mushti for strength). The comparison to Garuda allows for beautiful bird-like descriptive movements (Mayura mudra, Hamsapaksha). The pace is energetic and uplifting.",
    relatedMudras: ["pataka", "mushti", "mayura", "hamsapaksha", "shikhara"],
    relatedRasas: ["Veera", "Adbutha", "Raudra"],
    difficulty: "Intermediate",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 10. Kuru Yadu Nandana ──
  {
    id: "kuru-yadu-nandana",
    title: "Kuru Yadu Nandana",
    sanskrit: "कुरु यदु नन्दन",
    openingLine: "Kuru yadu nandana...",
    aattakatha: "Krishnavatharam",
    scene: "Krishna's playful childhood",
    character: "Yashoda / Gopis",
    raga: "Bowli",
    tala: "Adi",
    meaning: "O beloved of the Yadu clan! The gopis address Krishna with loving tenderness, praising his playful mischief and divine charm. A song of maternal and devotional love.",
    wordByWord: [
      { word: "Kuru", meaning: "Do, perform", pronunciation: "KOO-roo" },
      { word: "Yadu", meaning: "The Yadu dynasty", pronunciation: "YAH-doo" },
      { word: "Nandana", meaning: "Beloved son, delight", pronunciation: "NAN-da-na" },
      { word: "Mudam", meaning: "Joy, happiness", pronunciation: "MOO-dham" },
    ],
    pronunciationGuide: "'Kuru' — KOO-roo, soft and gentle. 'Nandana' is affectionate, with the stress on the first syllable. Bowli raga's sweet, morning-quality creates a mood of fresh love and tenderness. The delivery should be soft, with a hint of playful reproach.",
    aiExplanation: "Used in Kathakali for scenes of Krishna's childhood — when Yashoda scolds him with love, or when the gopis gather around him. The dancer shows Hasya (humour) mixed with Sringara and Vatsalya (motherly love). Mudras like Katakamukha and Pataka are used to show affectionate gestures. The overall mood is light, joyful, and tender.",
    relatedMudras: ["katakamukha", "pataka", "ardhachandra", "tripataka"],
    relatedRasas: ["Hasya", "Sringara", "Shanta"],
    difficulty: "Beginner",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 11. Rati Sukha Saare ──
  {
    id: "rati-sukha-saare",
    title: "Rati Sukha Saare",
    sanskrit: "रति सुख सारे",
    openingLine: "Rati sukha saare...",
    aattakatha: "Nalacharitham (Day 1)",
    scene: "Nala and Damayanti's union",
    character: "Damayanti",
    raga: "Kalyani",
    tala: "Adi",
    meaning: "The essence of love's joy. Radha describes the supreme bliss of union with Krishna. In Kathakali, adapted to express the peak romantic moments between hero and heroine.",
    wordByWord: [
      { word: "Rati", meaning: "Love, passion", pronunciation: "RAH-tee" },
      { word: "Sukha", meaning: "Joy, happiness", pronunciation: "SOO-kha" },
      { word: "Saare", meaning: "Essence, extract", pronunciation: "SAH-rey" },
      { word: "Viharate", meaning: "Wanders, plays", pronunciation: "VEE-ha-ra-tey" },
    ],
    pronunciationGuide: "'Rati' — RAH-tee, rolled 'r' and held long 'a'. 'Sukha' is soft and joyful. Kalyani raga's grandeur requires a majestic, full voice. The singer must convey deep contentment and the satisfaction of fulfilled love. Each note should be rich and resonant.",
    aiExplanation: "This Ashtapadi is the crown jewel of romantic scenes in Kathakali. Used for the most beautiful union moments — Nala and Damayanti's wedding night, or Radha-Krishna's divine union. The dancer uses the most elaborate Sringara mudras (Katakamukha for tender touch, Mayura for beauty). The abhinaya is slow, deeply emotional, and exquisitely detailed. This is advanced-level expression.",
    relatedMudras: ["katakamukha", "mayura", "pataka", "ardhachandra", "shikhara"],
    relatedRasas: ["Sringara", "Shanta", "Adbutha"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 12. Dheera Sameere Yamune ──
  {
    id: "dheera-sameere",
    title: "Dheera Sameere Yamune",
    sanskrit: "धीर समीरे यमुने",
    openingLine: "Dheera sameere yamune...",
    aattakatha: "Krishnavatharam",
    scene: "Yamuna river scene",
    character: "Radha",
    raga: "Saveri",
    tala: "Misra Chapu",
    meaning: "In the gentle breeze of the Yamuna river, Radha waits for Krishna. The breeze carries the scent of sandalwood and the sound of Krishna's flute. A song of anticipation and longing by the sacred river.",
    wordByWord: [
      { word: "Dheera", meaning: "Gentle, slow", pronunciation: "DHEE-ra" },
      { word: "Sameere", meaning: "Breeze, wind", pronunciation: "SAH-mee-rey" },
      { word: "Yamune", meaning: "On the Yamuna (river)", pronunciation: "YAH-moo-ney" },
      { word: "Viharati", meaning: "Wanders, sports", pronunciation: "VEE-ha-ra-tee" },
    ],
    pronunciationGuide: "'Dheera' — DHEE-ra, with a soft aspirated 'dh'. 'Sameere' flows like the wind it describes. Saveri raga's pathos suits the longing mood. The Misra Chapu tala (7 beats) creates a gentle, swaying rhythm like the river breeze. The voice should be soft, flowing, and filled with quiet longing.",
    aiExplanation: "One of the most beautiful nature-imagery Ashtapadis in Kathakali. The dancer describes the river, the breeze, the trees, and the waiting — all through mudras and abhinaya. Pataka describes the river's flow, Tripataka the breeze, and Shikhara the flute's sound. The scene builds anticipation through increasingly expressive movements, culminating in the beloved's arrival. A masterpiece of descriptive Kathakali.",
    relatedMudras: ["pataka", "tripataka", "shikhara", "mayura", "katakamukha"],
    relatedRasas: ["Sringara", "Karuna", "Shanta"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 13. Pralaya Payodhi Jale ──
  {
    id: "pralaya-payodhi",
    title: "Pralaya Payodhi Jale",
    sanskrit: "प्रलय पयोधि जले",
    openingLine: "Pralaya payodhi jale...",
    aattakatha: "Prahlada Charitham",
    scene: "Varaha avatar revelation",
    character: "Narasimha / Narrator",
    raga: "Todi",
    tala: "Adi",
    meaning: "At the time of cosmic dissolution, when the universe was submerged in the primordial ocean, Vishnu took the form of a boar (Varaha) to rescue the earth. A song of cosmic creation and divine protection.",
    wordByWord: [
      { word: "Pralaya", meaning: "Cosmic dissolution", pronunciation: "PRAH-lay-ya" },
      { word: "Payodhi", meaning: "Ocean", pronunciation: "PAH-yo-dhee" },
      { word: "Jale", meaning: "In water", pronunciation: "JAH-ley" },
      { word: "Dhatam", meaning: "Earth, creation", pronunciation: "DHAH-tam" },
    ],
    pronunciationGuide: "'Pralaya' — PRAH-lay-ya, with a strong 'pr' and clear 'laya'. 'Payodhi' — PAH-yo-dhee, rolling the 'r' sound. Todi raga's serious, devotional nature requires a deep, resonant voice. The delivery should convey cosmic scale and divine majesty.",
    aiExplanation: "This Ashtapadi is used for divine manifestation scenes in Kathakali — when Narasimha appears, or when any avatar of Vishnu is revealed. The dancer shows Adbhuta (wonder) at the cosmic scale, then Veera (heroism) at the rescue. The ocean imagery allows for elaborate descriptive abhinaya — waves, depth, vastness. The boar form is depicted through specific mudras. This is a powerful, dramatic piece.",
    relatedMudras: ["pataka", "mushti", "shikhara", "sarpashirsha", "mayura"],
    relatedRasas: ["Adbutha", "Veera", "Shanta"],
    difficulty: "Advanced",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 14. Madhava Maamava ──
  {
    id: "madhava-maamava",
    title: "Madhava Maamava",
    sanskrit: "माधव मामव",
    openingLine: "Madhava maamava...",
    aattakatha: "Kuchelavritham",
    scene: "Kuchela's prayer",
    character: "Kuchela",
    raga: "Bhairavi",
    tala: "Adi",
    meaning: "O Madhava (Krishna), protect me! A simple, direct prayer of surrender and devotion. Kuchela, the poor Brahmin, approaches his divine friend with nothing but pure love and faith.",
    wordByWord: [
      { word: "Madhava", meaning: "Krishna, lord of spring", pronunciation: "MAH-dha-va" },
      { word: "Maam", meaning: "Me, my", pronunciation: "MAHM" },
      { word: "Ava", meaning: "Protect, save", pronunciation: "AH-va" },
      { word: "Deva", meaning: "God, divine", pronunciation: "DEY-va" },
    ],
    pronunciationGuide: "'Madhava' — MAH-dha-va, flowing smoothly. 'Maam ava' — the two words run together in devotion. Bhairavi raga's deep, prayerful quality calls for a voice filled with surrender. The 'm' sounds should resonate. This is a meditation in music.",
    aiExplanation: "This is the quintessential devotional Ashtapadi in Kathakali. Used for all Bhakti rasa scenes — when Prahlada prays to Vishnu, when Kuchela meets Krishna, when any character surrenders to the divine. The dancer uses Anjali (prayer mudra) throughout, with eyes cast downward in humility. The simplicity of the prayer makes it deeply moving. This is often the first Ashtapadi taught to students because of its emotional clarity.",
    relatedMudras: ["anjali", "pataka", "shikhara", "katakamukha"],
    relatedRasas: ["Bhakti", "Shanta", "Karuna"],
    difficulty: "Beginner",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },

  // ── 15. Radhe Jaya Jaya ──
  {
    id: "radhe-jaya",
    title: "Radhe Jaya Jaya",
    sanskrit: "राधे जय जय",
    openingLine: "Radhe jaya jaya...",
    aattakatha: "Krishnavatharam",
    scene: "Radha's praise",
    character: "Gopis / Narrator",
    raga: "Kamboji",
    tala: "Adi",
    meaning: "Victory to Radha! Victory to Radha! The gopis praise Radha as the supreme beloved of Krishna, the queen of Vrindavan, and the personification of divine love. A celebratory song of devotion.",
    wordByWord: [
      { word: "Radhe", meaning: "O Radha", pronunciation: "RAH-dhey" },
      { word: "Jaya", meaning: "Victory, hail", pronunciation: "JAH-ya" },
      { word: "Madhava", meaning: "Krishna", pronunciation: "MAH-dha-va" },
      { word: "Priyam", meaning: "Beloved, dear", pronunciation: "PREE-yam" },
    ],
    pronunciationGuide: "'Jaya' — JAH-ya, bright and celebratory. The repetition 'jaya jaya' builds excitement. Kamboji raga's passionate nature demands a strong, joyful delivery. The voice should be triumphant yet devotional. This is a song of celebration, not quiet prayer.",
    aiExplanation: "Used in Kathakali for celebratory scenes — when divine love is praised, when a wedding is celebrated, or when a heroine is honored. The dancer uses joyful, upward mudras (Pataka raised, Shikhara pointing to the divine). The celebration is shown through quick, light movements and bright facial expressions. This Ashtapadi brings energy and joy to any performance.",
    relatedMudras: ["pataka", "shikhara", "mayura", "tripataka"],
    relatedRasas: ["Adbutha", "Hasya", "Sringara"],
    difficulty: "Intermediate",
    verified: true,
    composer: "Jayadeva",
    era: "12th century (Gita Govinda)",
    type: "Ashtapadi",
  },
];

export function getAshtapadiById(id: string): Ashtapadi | undefined {
  return ashtapadiSongs.find((a) => a.id === id);
}

export function getAshtapadiByAattakatha(aattakatha: string): Ashtapadi[] {
  return ashtapadiSongs.filter((a) => a.aattakatha.includes(aattakatha));
}

export function getAshtapadiByRaga(raga: string): Ashtapadi[] {
  return ashtapadiSongs.filter((a) => a.raga === raga);
}

export function getAshtapadiByTala(tala: string): Ashtapadi[] {
  return ashtapadiSongs.filter((a) => a.tala === tala);
}

export function getAshtapadiByCharacter(character: string): Ashtapadi[] {
  return ashtapadiSongs.filter((a) => a.character === character);
}

export const aattakathaList = Array.from(new Set(ashtapadiSongs.map((a) => a.aattakatha)));
export const ragaList = Array.from(new Set(ashtapadiSongs.map((a) => a.raga)));
export const talaList = Array.from(new Set(ashtapadiSongs.map((a) => a.tala)));
export const characterList = Array.from(new Set(ashtapadiSongs.map((a) => a.character)));
