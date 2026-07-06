import { Suspense, useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, Info, X, GraduationCap, Hand, Music, Sparkles,
  BookOpen, ChevronRight, RotateCcw
} from "lucide-react";
import { Link } from "wouter";

interface Hotspot {
  id: string;
  title: string;
  description: string;
  icon: string;
  position: [number, number, number];
  color: string;
  link: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "mandapam",
    title: "Natya Mandapam",
    description: "The sacred performance hall where Kathakali comes alive. Here, the stage is set with the nilavilakku (brass lamp) and performers prepare for their roles.",
    icon: "stage",
    position: [0, 1.2, 0],
    color: "#f59e0b",
    link: "/basics",
  },
  {
    id: "mudra-shala",
    title: "Mudra Shala",
    description: "The hand-gesture school where students learn the 24 basic mudras. Each gesture tells a story — from Pataka (flag) to Tripataka (three parts of a flag).",
    icon: "hand",
    position: [-2.5, 0.8, 1.5],
    color: "#ef4444",
    link: "/library",
  },
  {
    id: "sangeetha-kuteeram",
    title: "Sangeetha Kuteeram",
    description: "The music cottage where Sopanam singers and percussionists train. Listen to the Chenda, Maddalam, and the ancient ragas that drive every performance.",
    icon: "music",
    position: [2.5, 0.8, 1.5],
    color: "#8b5cf6",
    link: "/sopanam",
  },
  {
    id: "katha-kosha",
    title: "Katha Kosha",
    description: "The story treasury containing all 150+ Aattakathas — from Nalacharitham to Poothanamoksham. Explore the epics, puranas, and devotional tales of Kathakali.",
    icon: "book",
    position: [-1.8, 0.8, -2],
    color: "#10b981",
    link: "/story-library",
  },
  {
    id: "guru-sthanam",
    title: "Guru Sthanam",
    description: "The teacher's seat. Meet your AI Kathakali Guru who answers questions, guides practice, and shares wisdom about this ancient art form.",
    icon: "teacher",
    position: [1.8, 0.8, -2],
    color: "#3b82f6",
    link: "/teacher",
  },
  {
    id: "ashtapadi-mandiram",
    title: "Ashtapadi Mandiram",
    description: "The temple of Jayadeva's verses. Learn the 24 Gita Govinda Ashtapadis with word-by-word meanings, pronunciation guides, and raga-tala details.",
    icon: "sparkles",
    position: [0, 0.8, 2.8],
    color: "#ec4899",
    link: "/ashtapadi",
  },
];

/* ─── 3D Components ─── */
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#8B7355" roughness={0.9} />
    </mesh>
  );
}

function TempleBase() {
  return (
    <group position={[0, 0, 0]}>
      {/* Main platform */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 0.2, 4]} />
        <meshStandardMaterial color="#c4a77d" roughness={0.6} />
      </mesh>
      {/* Steps */}
      {[-0.2, -0.4, -0.6].map((z, i) => (
        <mesh key={i} position={[0, 0.05 + i * 0.02, z]} castShadow receiveShadow>
          <boxGeometry args={[3, 0.1, 0.2]} />
          <meshStandardMaterial color="#b8956a" roughness={0.6} />
        </mesh>
      ))}
      {/* Pillars */}
      {[
        [-1.6, 0.6, -1.6], [1.6, 0.6, -1.6],
        [-1.6, 0.6, 1.6], [1.6, 0.6, 1.6],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 1.2, 8]} />
          <meshStandardMaterial color="#8B4513" roughness={0.5} />
        </mesh>
      ))}
      {/* Roof */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <coneGeometry args={[2.8, 1.2, 4]} />
        <meshStandardMaterial color="#d4a574" roughness={0.6} />
      </mesh>
      {/* Lamp */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.15, 8]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Tree({ position }: { position: [number, number, number] }) {
  const trunkRef = useRef<THREE.Mesh>(null);
  const leavesRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (leavesRef.current) {
      leavesRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.05;
    }
  });

  return (
    <group position={position}>
      <mesh ref={trunkRef} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.5, 6]} />
        <meshStandardMaterial color="#5D4037" roughness={0.8} />
      </mesh>
      <mesh ref={leavesRef} position={[0, 1.2, 0]} castShadow>
        <dodecahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color="#2E7D32" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <dodecahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color="#388E3C" roughness={0.7} />
      </mesh>
    </group>
  );
}

function HotspotMarker({ hotspot, onClick, isSelected }: { hotspot: Hotspot; onClick: () => void; isSelected: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = hotspot.position[1] + Math.sin(state.clock.elapsedTime * 2 + hotspot.position[0]) * 0.1;
      const scale = hovered || isSelected ? 1.3 : 1;
      meshRef.current.scale.setScalar(scale + Math.sin(state.clock.elapsedTime * 3) * 0.05);
    }
  });

  return (
    <group position={hotspot.position}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = "auto"; }}
        castShadow
      >
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={hotspot.color}
          emissive={hotspot.color}
          emissiveIntensity={hovered || isSelected ? 0.8 : 0.3}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          position={[0, 0.35, 0]}
          fontSize={0.12}
          color={hotspot.color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000"
        >
          {hotspot.title}
        </Text>
      </Float>
      {/* Ring effect */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <ringGeometry args={[0.2, 0.3, 32]} />
        <meshStandardMaterial color={hotspot.color} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Scene({ selectedHotspot, onSelect }: { selectedHotspot: string | null; onSelect: (id: string) => void }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#FFD700" />
      <Environment preset="sunset" />
      
      <Ground />
      <TempleBase />
      
      {/* Trees */}
      <Tree position={[-4, 0, -3]} />
      <Tree position={[4, 0, -3]} />
      <Tree position={[-4, 0, 3]} />
      <Tree position={[4, 0, 3]} />
      <Tree position={[-5, 0, 0]} />
      <Tree position={[5, 0, 0]} />
      
      {/* Hotspots */}
      {HOTSPOTS.map((h) => (
        <HotspotMarker
          key={h.id}
          hotspot={h}
          onClick={() => onSelect(h.id)}
          isSelected={selectedHotspot === h.id}
        />
      ))}
      
      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={20} blur={2} far={10} />
      <OrbitControls
        makeDefault
        maxPolarAngle={Math.PI / 2 - 0.1}
        minDistance={3}
        maxDistance={12}
        enablePan={false}
        target={[0, 0.5, 0]}
      />
    </>
  );
}

/* ─── WebGL detection ─── */
function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/* ─── 2D Fallback when WebGL unavailable ─── */
function GurukulamFallback() {
  return (
    <div className="flex-1 bg-gradient-to-b from-sky-200 via-cyan-50 to-amber-800/30 p-6 overflow-y-auto">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={28} className="text-primary" />
          </div>
          <h2 className="font-serif font-bold text-xl mb-2">Digital Gurukulam</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Explore the sacred learning spaces of Kathakali. Your device does not support 3D rendering, so we are showing you a guided 2D experience instead.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HOTSPOTS.map((h) => (
            <Link key={h.id} href={h.link}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4" style={{ borderLeftColor: h.color }}>
                <CardContent className="p-4 space-y-2">
                  <h3 className="font-serif font-bold text-sm">{h.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{h.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function Gurukulam3D() {
  const [selected, setSelected] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(true);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    setWebglAvailable(hasWebGL());
  }, []);

  const selectedHotspot = useMemo(() => HOTSPOTS.find((h) => h.id === selected), [selected]);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
            <GraduationCap size={18} className="text-primary" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-base">Digital Gurukulam</h1>
            <p className="text-[10px] text-muted-foreground">Explore the 3D world of Kathakali</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setShowHelp(!showHelp)}>
            <Info size={14} className="mr-1" /> Help
          </Button>
          <Badge variant="outline" className="text-[10px] hidden sm:inline-flex">
            <Compass size={10} className="mr-1" /> Drag to orbit · Scroll to zoom
          </Badge>
        </div>
      </div>

      {/* Content: 3D or 2D fallback */}
      {!webglAvailable ? (
        <GurukulamFallback />
      ) : (
      <div className="flex-1 relative">
        <Canvas
          shadows
          camera={{ position: [0, 3, 7], fov: 50 }}
          gl={{ antialias: true, alpha: false }}
          style={{ background: "linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 50%, #8B7355 100%)" }}
        >
          <Suspense fallback={null}>
            <Scene selectedHotspot={selected} onSelect={setSelected} />
          </Suspense>
        </Canvas>

        {/* Help overlay */}
        <AnimatePresence>
          {showHelp && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-72 z-10"
            >
              <Card className="bg-card/90 backdrop-blur shadow-lg">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-sm">How to Explore</h4>
                    <button onClick={() => setShowHelp(false)} className="text-muted-foreground hover:text-foreground">
                      <X size={14} />
                    </button>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li className="flex items-center gap-1.5"><RotateCcw size={10} /> Drag to rotate the view</li>
                    <li className="flex items-center gap-1.5"><Compass size={10} /> Scroll to zoom in/out</li>
                    <li className="flex items-center gap-1.5"><Sparkles size={10} /> Click glowing orbs to explore</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hotspot detail panel */}
        <AnimatePresence>
          {selectedHotspot && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              className="absolute top-4 right-4 w-72 z-10"
            >
              <Card className="bg-card/95 backdrop-blur shadow-lg border-l-4" style={{ borderLeftColor: selectedHotspot.color }}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif font-bold text-sm">{selectedHotspot.title}</h3>
                    <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">
                      <X size={14} />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {selectedHotspot.description}
                  </p>
                  <Link href={selectedHotspot.link}>
                    <Button size="sm" className="w-full gap-1" style={{ backgroundColor: selectedHotspot.color }}>
                      {selectedHotspot.icon === "hand" && <Hand size={12} />}
                      {selectedHotspot.icon === "music" && <Music size={12} />}
                      {selectedHotspot.icon === "book" && <BookOpen size={12} />}
                      {selectedHotspot.icon === "teacher" && <GraduationCap size={12} />}
                      {selectedHotspot.icon === "sparkles" && <Sparkles size={12} />}
                      {selectedHotspot.icon === "stage" && <Compass size={12} />}
                      Explore <ChevronRight size={12} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      )}
    </div>
  );
}
