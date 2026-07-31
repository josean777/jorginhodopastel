import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Float, Sparkles as DreiSparkles } from '@react-three/drei';
import { X, CheckCircle2, Flame, Package, Bike, HeartHandshake, ExternalLink, RefreshCw } from 'lucide-react';
import { api } from '../api/client';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string | null;
  whatsappUrl?: string;
}

// 3D Fryer Simulation
function Fryer3DScene() {
  return (
    <group rotation={[0.2, 0.4, 0]}>
      {/* Fryer Metal Pan */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[2.2, 1.8, 0.6, 32]} />
        <meshStandardMaterial color="#2B2B2B" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Golden Frying Oil Surface */}
      <mesh position={[0, -0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 32]} />
        <meshStandardMaterial color="#FF9E00" opacity={0.85} transparent roughness={0.1} />
      </mesh>

      {/* Pastel being fried */}
      <Float speed={3} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh position={[0, 0.2, 0]} rotation={[0.1, 0, 0.1]}>
          <boxGeometry args={[2.2, 0.16, 1.2]} />
          <meshStandardMaterial color="#E6A100" roughness={0.3} />
        </mesh>
      </Float>

      {/* Frying Bubbles Particles */}
      <DreiSparkles count={50} scale={[3, 1.5, 3]} size={4} speed={1.2} opacity={0.8} color="#FFE600" />
    </group>
  );
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  orderId,
  whatsappUrl
}) => {
  if (!isOpen) return null;

  const [order, setOrder] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState<number>(2); // Default to Fritadeira
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (orderId) {
      api.getOrder(orderId).then((data) => {
        if (data) {
          setOrder(data);
          const stepMap: Record<string, number> = {
            RECEIVED: 1,
            PREPARING: 2,
            FRYING: 2,
            DELIVERING: 3,
            COMPLETED: 4
          };
          setCurrentStep(stepMap[data.status] || 2);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [orderId]);

  const steps = [
    { title: 'Pedido Confirmado', desc: 'Registrado no banco de dados SQLite', icon: CheckCircle2 },
    { title: 'Na Fritadeira 3D (180°C)', desc: 'Fritando no óleo limpo na hora', icon: Flame },
    { title: 'Embalado & A Caminho', desc: 'Embalagem térmica selada', icon: Bike },
    { title: 'Entregue com Sucesso', desc: 'Bom apetite!', icon: HeartHandshake }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-card rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl space-y-0">
        
        {/* Header */}
        <div className="p-6 bg-ember-900/90 border-b border-gold-500/20 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="text-xl font-extrabold text-white">Status do Pedido 3D</h3>
            </div>
            <p className="text-xs text-gold-400 font-mono mt-0.5">
              Código: #{orderId || 'JORG-849201'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-ember-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* 3D Simulation Canvas */}
          <div className="h-56 rounded-2xl glass-card relative overflow-hidden border border-gold-500/30 shadow-inner">
            <Canvas shadows className="w-full h-full">
              <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={45} />
              <ambientLight intensity={0.9} />
              <directionalLight position={[4, 5, 4]} intensity={1.6} />
              <Fryer3DScene />
            </Canvas>

            <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-ember-950/90 border border-gold-500/30 text-xs font-bold text-amber-300 flex items-center justify-between shadow">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-flame-500 animate-pulse" />
                Fritadeira 3D em Ação • 180°C
              </span>
              <span className="text-[10px] text-slate-400">Tempo estimado: 15 min</span>
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="space-y-4 pt-2">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isDone = idx + 1 <= currentStep;
              const isCurrent = idx + 1 === currentStep;

              return (
                <div
                  key={step.title}
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                    isCurrent
                      ? 'bg-gold-500/15 border-gold-400 shadow-glow-gold'
                      : isDone
                      ? 'bg-ember-900/60 border-emerald-500/30'
                      : 'bg-ember-950/40 border-ember-800 opacity-50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      isDone ? 'bg-gold-500 text-ember-950' : 'bg-ember-800 text-slate-500'
                    }`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-white">{step.title}</h4>
                      {isCurrent && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500 text-ember-950 font-black uppercase">
                          Em Progresso
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-ember-950 border-t border-ember-800 flex items-center justify-between gap-4">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 text-ember-950 font-black text-sm shadow-glow-gold hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Abrir Pedido no WhatsApp da Loja</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-3.5 px-6 rounded-2xl bg-gold-500 text-ember-950 font-extrabold text-sm shadow-glow-gold hover:scale-105 transition-all"
            >
              Fechar Acompanhamento
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
