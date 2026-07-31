import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Sparkles, Check, Plus, ShoppingBag, RotateCcw, Info } from 'lucide-react';
import { CustomPastelState } from '../types';
import confetti from 'canvas-confetti';

interface PastelBuilder3DProps {
  onAddToCart: (customPastelItem: any) => void;
}

// Interactive 3D Model customized by user selections
function CustomPastel3DMesh({ state }: { state: CustomPastelState }) {
  // Determine dough color based on selection
  let doughColor = '#E6A100'; // Tradicional
  if (state.dough === 'Ervas Finas') doughColor = '#8BA846';
  if (state.dough === 'Pimentada') doughColor = '#D9531E';
  if (state.dough === 'Integral') doughColor = '#A06E3B';

  // Determine filling color
  let fillingColor = '#6B3A19'; // Carne
  if (state.mainFilling === 'Queijo Mussarela') fillingColor = '#FFDF00';
  if (state.mainFilling === 'Frango c/ Catupiry') fillingColor = '#F4D06F';
  if (state.mainFilling === 'Carne Seca') fillingColor = '#4A1C0D';
  if (state.mainFilling === 'Camarão Gourmet') fillingColor = '#E76F51';
  if (state.mainFilling === 'Nutella Doce') fillingColor = '#3A1F13';

  return (
    <group rotation={[0.3, 0.4, 0]}>
      {/* Top Shell */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[3.2, 0.2, 1.8]} />
        <meshStandardMaterial color={doughColor} roughness={0.4} />
      </mesh>

      {/* Main Filling Layer */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 0.28, 1.5]} />
        <meshStandardMaterial color={fillingColor} roughness={0.6} />
      </mesh>

      {/* Additional Toppings Visual Representation */}
      {state.toppings.map((t, idx) => (
        <mesh key={t} position={[(idx - 1) * 0.7, 0.26, (idx % 2 === 0 ? 0.2 : -0.2)]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial 
            color={
              t.includes('Bacon') ? '#B22222' : 
              t.includes('Catupiry') ? '#FFFFFF' : 
              t.includes('Cheddar') ? '#FF8C00' : '#FFD700'
            } 
          />
        </mesh>
      ))}

      {/* Bottom Shell */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[3.2, 0.2, 1.8]} />
        <meshStandardMaterial color={doughColor} roughness={0.4} />
      </mesh>
    </group>
  );
}

export const PastelBuilder3D: React.FC<PastelBuilder3DProps> = ({ onAddToCart }) => {
  const [dough, setDough] = useState<CustomPastelState['dough']>('Tradicional');
  const [mainFilling, setMainFilling] = useState<CustomPastelState['mainFilling']>('Carne Suculenta');
  const [toppings, setToppings] = useState<string[]>(['Bacon Crocante']);
  const [sauce, setSauce] = useState<CustomPastelState['sauce']>('Molho de Alho da Casa');

  // Pricing calculations
  const doughPrices = { Tradicional: 0, 'Ervas Finas': 1.5, Pimentada: 1.5, Integral: 2.0 };
  const fillingPrices = {
    'Carne Suculenta': 16.9,
    'Queijo Mussarela': 15.9,
    'Frango c/ Catupiry': 17.9,
    'Carne Seca': 21.9,
    'Camarão Gourmet': 25.9,
    'Nutella Doce': 23.9
  };
  const toppingPrices: Record<string, number> = {
    'Bacon Crocante': 4.0,
    'Catupiry Legítimo': 3.5,
    'Cheddar Cremoso': 3.5,
    'Ovos de Codorna': 2.5,
    'Milho Verde': 1.5,
    'Azeitonas Pretas': 1.5
  };

  const totalPrice =
    doughPrices[dough] +
    fillingPrices[mainFilling] +
    toppings.reduce((acc, t) => acc + (toppingPrices[t] || 0), 0);

  const toggleTopping = (toppingName: string) => {
    if (toppings.includes(toppingName)) {
      setToppings(toppings.filter((t) => t !== toppingName));
    } else {
      setToppings([...toppings, toppingName]);
    }
  };

  const handleAddCustomToCart = () => {
    // Fire festive celebratory confetti
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFB800', '#FF5500', '#FFFFFF']
    });

    const item = {
      id: 'custom_' + Date.now(),
      productId: 'custom_pastel',
      name: `Pastel 3D (${mainFilling})`,
      price: totalPrice,
      quantity: 1,
      image: '/images/pastel_carne_especial.jpg',
      isCustom3D: true,
      notes: `Massa: ${dough} | Recheio: ${mainFilling} | Extras: ${toppings.join(', ') || 'Nenhum'} | Molho: ${sauce}`,
      customDetails: {
        dough,
        filling: mainFilling,
        toppings,
        sauce
      }
    };

    onAddToCart(item);
  };

  return (
    <section id="builder" className="py-16 bg-ember-900/50 relative border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase">
            <Sparkles className="w-4 h-4 animate-spin text-gold-400" />
            Estúdio de Criação em 3D
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black text-white">
            Monte Seu Pastel <span className="text-gold-400">Personalizado</span>
          </h2>
          <p className="text-slate-300 text-base">
            Escolha a massa, o recheio principal, adicione os acompanhamentos e veja a combinação ganhar vida no nosso modelo 3D em tempo real!
          </p>
        </div>

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Dough */}
            <div className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center justify-between">
                <span>1. Escolha a Massa</span>
                <span className="text-xs text-gold-400 font-semibold">Obrigatório</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(['Tradicional', 'Ervas Finas', 'Pimentada', 'Integral'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDough(d)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex flex-col justify-between h-20 ${
                      dough === d
                        ? 'bg-gold-500/20 border-gold-400 text-gold-300 shadow-glow-gold'
                        : 'bg-ember-800/50 border-ember-700 text-slate-300 hover:border-gold-500/30'
                    }`}
                  >
                    <span>{d}</span>
                    <span className="text-[11px] text-amber-200/70 font-semibold">
                      {doughPrices[d] === 0 ? 'Grátis' : `+R$ ${doughPrices[d].toFixed(2)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Main Filling */}
            <div className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center justify-between">
                <span>2. Recheio Principal</span>
                <span className="text-xs text-gold-400 font-semibold">Escolha 1</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    'Carne Suculenta',
                    'Queijo Mussarela',
                    'Frango c/ Catupiry',
                    'Carne Seca',
                    'Camarão Gourmet',
                    'Nutella Doce'
                  ] as const
                ).map((f) => (
                  <button
                    key={f}
                    onClick={() => setMainFilling(f)}
                    className={`p-4 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${
                      mainFilling === f
                        ? 'bg-gradient-to-r from-gold-500/20 to-flame-500/20 border-gold-400 text-white shadow-glow-gold'
                        : 'bg-ember-800/50 border-ember-700 text-slate-300 hover:border-gold-500/30'
                    }`}
                  >
                    <span className="text-sm">{f}</span>
                    <span className="text-xs text-gold-400 font-extrabold">
                      R$ {fillingPrices[f].toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Toppings */}
            <div className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center justify-between">
                <span>3. Adicionais & Toppings</span>
                <span className="text-xs text-slate-400 font-normal">Opcional (Múltipla escolha)</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.keys(toppingPrices).map((top) => {
                  const isSelected = toppings.includes(top);
                  return (
                    <button
                      key={top}
                      onClick={() => toggleTopping(top)}
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                          : 'bg-ember-800/50 border-ember-700 text-slate-300 hover:border-gold-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isSelected ? 'bg-gold-500 border-gold-400 text-ember-950' : 'border-slate-600'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{top}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">+R$ {toppingPrices[top].toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Sauce */}
            <div className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center justify-between">
                <span>4. Molho da Casa Grátis</span>
                <span className="text-xs text-emerald-400 font-semibold">1 Molho Cortesia</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {(
                  [
                    'Molho de Alho da Casa',
                    'Geléia de Pimenta',
                    'Pimenta Defumada',
                    'Maionese Temperada',
                    'Nenhum'
                  ] as const
                ).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSauce(s)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                      sauce === s
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                        : 'bg-ember-800/50 border-ember-700 text-slate-300 hover:border-emerald-500/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Live 3D Preview & Sticky Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            
            {/* 3D Canvas Box */}
            <div className="h-80 sm:h-96 rounded-3xl glass-card relative overflow-hidden border border-gold-500/30 shadow-2xl">
              
              <Canvas shadows className="w-full h-full cursor-grab active:cursor-grabbing">
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 5, 5]} intensity={1.5} />
                <pointLight position={[-5, -2, -2]} intensity={0.5} color="#FF9E00" />
                
                <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
                  <CustomPastel3DMesh state={{ dough, mainFilling, toppings, sauce, explodedView: false }} />
                </Float>
                
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} />
              </Canvas>

              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ember-950/80 text-gold-400 text-xs font-bold border border-gold-500/30 flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                Prévia 3D ao Vivo
              </div>

            </div>

            {/* Customization Receipt Card */}
            <div className="glass-card p-6 rounded-3xl space-y-4 border border-gold-500/30 shadow-glow-gold">
              <h4 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>Resumo da Sua Criação 3D</span>
              </h4>

              <div className="space-y-2 text-xs text-slate-300 divide-y divide-ember-800">
                <div className="flex justify-between py-1">
                  <span>Massa: <strong className="text-white">{dough}</strong></span>
                  <span>{doughPrices[dough] === 0 ? 'Grátis' : `+R$ ${doughPrices[dough].toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Recheio: <strong className="text-white">{mainFilling}</strong></span>
                  <span>R$ {fillingPrices[mainFilling].toFixed(2)}</span>
                </div>
                {toppings.length > 0 && (
                  <div className="flex justify-between py-1">
                    <span>Adicionais ({toppings.length}): <strong className="text-white">{toppings.join(', ')}</strong></span>
                    <span>+R$ {toppings.reduce((acc, t) => acc + (toppingPrices[t] || 0), 0).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span>Molho: <strong className="text-emerald-400">{sauce}</strong></span>
                  <span className="text-emerald-400 font-bold">Cortesia</span>
                </div>
              </div>

              {/* Total & Add Button */}
              <div className="pt-4 border-t border-gold-500/20 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Valor Total</span>
                  <div className="text-3xl font-black text-gold-400">
                    R$ {totalPrice.toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={handleAddCustomToCart}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 font-extrabold text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Adicionar à Sacola</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
