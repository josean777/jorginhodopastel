import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Sparkles as DreiSparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Flame, Sparkles, ChevronRight, RotateCcw, Layers, Star, Zap } from 'lucide-react';

// Procedural 3D Pastel Mesh Component
function Pastel3DModel({ isExploded }: { isExploded: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const topShellRef = useRef<THREE.Mesh>(null);
  const bottomShellRef = useRef<THREE.Mesh>(null);
  const fillingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }

    // Exploded view animation logic
    if (topShellRef.current && bottomShellRef.current && fillingRef.current) {
      const targetTopY = isExploded ? 0.9 : 0.12;
      const targetBottomY = isExploded ? -0.7 : -0.12;
      const targetFillingY = isExploded ? 0.1 : 0;
      
      topShellRef.current.position.y = THREE.MathUtils.lerp(topShellRef.current.position.y, targetTopY, 0.1);
      bottomShellRef.current.position.y = THREE.MathUtils.lerp(bottomShellRef.current.position.y, targetBottomY, 0.1);
      fillingRef.current.position.y = THREE.MathUtils.lerp(fillingRef.current.position.y, targetFillingY, 0.1);
    }
  });

  // Create fried dough texture colors
  const doughMaterial = new THREE.MeshStandardMaterial({
    color: '#E6A100',
    roughness: 0.4,
    metalness: 0.1,
    bumpScale: 0.05,
  });

  const fillingMaterial = new THREE.MeshStandardMaterial({
    color: '#6B3A19', // Juicy seasoned beef
    roughness: 0.7,
  });

  const cheeseMaterial = new THREE.MeshStandardMaterial({
    color: '#FFDF00', // Melted cheese
    roughness: 0.2,
    emissive: '#FFB800',
    emissiveIntensity: 0.15
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0.2, 0.5, 0]}>
      {/* Top Crust Shell */}
      <mesh ref={topShellRef} position={[0, 0.12, 0]} material={doughMaterial} castShadow>
        <boxGeometry args={[3.2, 0.22, 1.8]} />
      </mesh>

      {/* Crimped Edges (Pins around perimeter) */}
      {[-1.6, 1.6].map((x, i) => (
        <mesh key={`crimp-${i}`} position={[x, 0, 0]} material={doughMaterial}>
          <cylinderGeometry args={[0.08, 0.08, 1.8, 16]} />
        </mesh>
      ))}

      {/* Juicy Beef & Cheese Filling */}
      <group ref={fillingRef} position={[0, 0, 0]}>
        <mesh position={[0, 0, 0]} material={fillingMaterial}>
          <boxGeometry args={[2.8, 0.28, 1.5]} />
        </mesh>
        <mesh position={[0, 0.08, 0]} material={cheeseMaterial}>
          <boxGeometry args={[2.6, 0.1, 1.4]} />
        </mesh>
      </group>

      {/* Bottom Crust Shell */}
      <mesh ref={bottomShellRef} position={[0, -0.12, 0]} material={doughMaterial} receiveShadow>
        <boxGeometry args={[3.2, 0.22, 1.8]} />
      </mesh>

      {/* Floating Steam & Crisp Embers */}
      <DreiSparkles count={35} scale={4} size={3} speed={0.6} opacity={0.7} color="#FF9E00" />
    </group>
  );
}

interface Hero3DProps {
  onOrderNow: () => void;
  onOpenBuilder: () => void;
}

export const Hero3D: React.FC<Hero3DProps> = ({ onOrderNow, onOpenBuilder }) => {
  const [isExploded, setIsExploded] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-12">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-flame-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Copy & Call to Action */}
        <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ember-800/90 border border-gold-500/30 shadow-glow-gold">
            <Flame className="w-4 h-4 text-flame-500 animate-bounce" />
            <span className="text-xs font-bold tracking-wider uppercase text-gold-400">
              O Pastel Mais Crocante & Recheado da Cidade
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Experiência <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-flame-500">3D Gourmet</span> da Pastelaria do Jorginho
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Esqueça os cardápios sem graça. Veja seu pastel em 3D, customize cada ingrediente ao vivo e receba em casa sequinho, dourado e fervendo de tanto recheio!
          </p>

          {/* Rating & Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-300 pt-2">
            <div className="flex items-center gap-1.5 bg-ember-900/60 px-3 py-1.5 rounded-xl border border-gold-500/20">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-extrabold text-white">4.9/5.0</span>
              <span className="text-xs text-amber-200/60">(+1.400 pedidos)</span>
            </div>

            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Zap className="w-4 h-4" />
              <span>Entrega Média em 30 min</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onOpenBuilder}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-flame-500 text-ember-950 font-extrabold text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-ember-950 animate-spin" />
              Monte Seu Pastel 3D Agora
            </button>

            <button
              onClick={onOrderNow}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-ember-800/90 hover:bg-ember-700 text-white font-bold text-base border border-gold-500/30 hover:border-gold-400 transition-all flex items-center justify-center gap-2"
            >
              <span>Ver Cardápio Completo</span>
              <ChevronRight className="w-5 h-5 text-gold-400" />
            </button>
          </div>

        </div>

        {/* Right 3D Interactive Canvas */}
        <div className="lg:col-span-6 relative h-[450px] sm:h-[550px] w-full flex items-center justify-center">
          
          {/* Canvas Wrapper */}
          <div className="w-full h-full rounded-3xl glass-card relative overflow-hidden shadow-2xl border border-gold-500/30">
            
            {/* 3D Canvas */}
            <Canvas shadows className="w-full h-full cursor-grab active:cursor-grabbing">
              <PerspectiveCamera makeDefault position={[0, 0, 5.5]} fov={45} />
              
              <ambientLight intensity={0.8} />
              <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
              <pointLight position={[-5, -2, -2]} intensity={0.6} color="#FF5500" />

              <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
                <Pastel3DModel isExploded={isExploded} />
              </Float>

              <OrbitControls enableZoom={false} autoRotate={!isExploded} autoRotateSpeed={2} />
            </Canvas>

            {/* Interactive Overlay Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <button
                onClick={() => setIsExploded(!isExploded)}
                className="px-4 py-2 rounded-xl bg-ember-900/90 hover:bg-ember-800 text-gold-400 text-xs font-bold border border-gold-500/30 flex items-center gap-2 shadow-lg transition-all"
              >
                <Layers className="w-4 h-4 text-gold-400" />
                {isExploded ? 'Visão Normal 3D' : 'Visão Explodida (Ingredientes)'}
              </button>

              <div className="px-3 py-1.5 rounded-lg bg-ember-950/80 text-slate-300 text-[11px] border border-amber-500/20 font-medium flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-gold-400 animate-spin" />
                <span>Arraste para girar em 360°</span>
              </div>
            </div>

            {/* Hot Crispy Tag */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-flame-500 text-white font-extrabold text-xs shadow-glow-flame flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              MASSA CROCANTE DA CASA
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
