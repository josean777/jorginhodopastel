import React from 'react';
import { ShoppingBag, Flame, Sparkles, Volume2, VolumeX, Package, Clock, PhoneCall } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenTracker: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onScrollToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenTracker,
  soundEnabled,
  onToggleSound,
  onScrollToSection,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-nav transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-flame-600 via-gold-500 to-flame-600 text-ember-950 font-bold text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 animate-spin" />
        <span>NOVO SISTEMA 3D: Crie seu Pastel Personalizado & Pague no PIX com Entrega Expressa!</span>
        <Sparkles className="w-3.5 h-3.5 animate-spin" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 via-gold-500 to-flame-500 p-0.5 shadow-glow-gold group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-ember-900 rounded-[14px] flex items-center justify-center text-gold-400 text-2xl font-black">
              🥟
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-gold-400 transition-colors">
                JORGINHO
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-flame-500/20 text-flame-500 border border-flame-500/40 font-bold">
                3D SYSTEM
              </span>
            </div>
            <p className="text-xs text-amber-200/60 font-medium">Pastelaria Gourmet & Caldo de Cana</p>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onScrollToSection('menu')}
            className="text-sm font-semibold text-slate-200 hover:text-gold-400 transition-colors flex items-center gap-1.5"
          >
            <Flame className="w-4 h-4 text-flame-500" />
            Cardápio Complete
          </button>
          <button 
            onClick={() => onScrollToSection('builder')}
            className="text-sm font-bold px-3 py-1.5 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/30 hover:bg-gold-500/20 transition-all flex items-center gap-2 shadow-glow-gold"
          >
            <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
            Monte Seu Pastel 3D
          </button>
          <button 
            onClick={() => onScrollToSection('reviews')}
            className="text-sm font-semibold text-slate-200 hover:text-gold-400 transition-colors"
          >
            Avaliações
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Live Hours Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <Clock className="w-3.5 h-3.5" />
            Aberto • 30-40 min
          </div>

          {/* Sound Ambience Toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? "Silenciar ambiente" : "Ativar som de fritura crocante"}
            className="p-2.5 rounded-xl bg-ember-800/80 text-amber-300 hover:bg-ember-700 border border-gold-500/20 transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-gold-400 animate-pulse" /> : <VolumeX className="w-5 h-5 text-slate-500" />}
          </button>

          {/* 3D Order Status Tracker Button */}
          <button
            onClick={onOpenTracker}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-ember-800/90 text-amber-200 hover:text-white border border-amber-500/30 hover:border-gold-400 transition-all text-xs font-bold"
          >
            <Package className="w-4 h-4 text-gold-400" />
            <span>Rastrear 3D</span>
          </button>

          {/* Cart Bag Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 font-extrabold text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Sacola</span>
            {cartCount > 0 && (
              <span className="w-6 h-6 rounded-full bg-ember-950 text-gold-400 flex items-center justify-center text-xs font-black shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
