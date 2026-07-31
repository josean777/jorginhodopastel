import React from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ember-950 border-t border-gold-500/20 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-flame-500 flex items-center justify-center text-ember-950 text-xl font-black shadow-glow-gold">
              🥟
            </div>
            <span className="font-display font-extrabold text-2xl text-white tracking-tight">
              JORGINHO 3D
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            A tradição do pastel artesanal combinada com a tecnologia 3D de ponta. Massa crocante, recheios abundantes e entrega rápida.
          </p>
          <div className="flex items-center gap-3">
            <a href="#" className="p-2 rounded-xl bg-ember-900 text-gold-400 hover:bg-ember-800 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-ember-900 text-gold-400 hover:bg-ember-800 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold-400" />
            Horário de Atendimento
          </h4>
          <ul className="space-y-2 text-slate-300">
            <li className="flex justify-between">
              <span>Segunda a Quinta:</span>
              <strong className="text-white">17:00 às 23:30</strong>
            </li>
            <li className="flex justify-between">
              <span>Sexta e Sábado:</span>
              <strong className="text-white">17:00 às 01:00</strong>
            </li>
            <li className="flex justify-between">
              <span>Domingo:</span>
              <strong className="text-white">16:30 às 23:30</strong>
            </li>
          </ul>
        </div>

        {/* Store Location */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold-400" />
            Localização & Delivery
          </h4>
          <p className="text-slate-300 leading-relaxed">
            Av. Principal da Gastronomia, nº 1400 - Centro<br />
            Entregamos num raio de até 12 km com embalagem térmica especial.
          </p>
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Phone className="w-4 h-4" />
            <span>(11) 99999-8888 (WhatsApp)</span>
          </div>
        </div>

        {/* Technology & Guarantee */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            Garantia Jorginho
          </h4>
          <p className="text-slate-300 leading-relaxed">
            Seu pastel não chegou crocante ou fervendo? Garantimos a troca imediata ou seu dinheiro de volta sem enrolação!
          </p>
          <div className="pt-2 text-[11px] text-slate-500">
            © {new Date().getFullYear()} Pastelaria do Jorginho 3D System. Todos os direitos reservados.
          </div>
        </div>

      </div>
    </footer>
  );
};
