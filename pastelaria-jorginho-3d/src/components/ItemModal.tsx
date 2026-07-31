import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { Product } from '../types';

interface ItemModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: any) => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const extrasList = [
    { name: 'Catupiry Legítimo Extra', price: 4.0 },
    { name: 'Cheddar Cremoso Extra', price: 4.0 },
    { name: 'Dobro de Bacon Crocante', price: 5.0 },
    { name: 'Borda Recheada de Queijo', price: 4.5 }
  ];

  const extrasTotal = selectedExtras.reduce((sum, extraName) => {
    const found = extrasList.find((e) => e.name === extraName);
    return sum + (found ? found.price : 0);
  }, 0);

  const unitPrice = product.price + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const toggleExtra = (extraName: string) => {
    if (selectedExtras.includes(extraName)) {
      setSelectedExtras(selectedExtras.filter((e) => e !== extraName));
    } else {
      setSelectedExtras([...selectedExtras, extraName]);
    }
  };

  const handleConfirm = () => {
    let finalNotes = notes;
    if (selectedExtras.length > 0) {
      finalNotes = `Adicionais: ${selectedExtras.join(', ')} ${notes ? `| ${notes}` : ''}`;
    }

    onAddToCart({
      id: product.id + '_' + Date.now(),
      productId: product.id,
      name: product.name,
      price: unitPrice,
      quantity,
      image: product.image,
      notes: finalNotes
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-card rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl space-y-0">
        
        {/* Header Image */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ember-950 via-ember-950/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {product.badge && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-500 text-ember-950 font-extrabold text-xs shadow-glow-gold">
              {product.badge}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          <div>
            <h3 className="text-2xl font-black text-white">{product.name}</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{product.description}</p>
          </div>

          {/* Extras Selection */}
          <div className="space-y-3 pt-2 border-t border-ember-800">
            <h4 className="text-sm font-extrabold text-gold-400">Turbinar Seu Pastel (Adicionais)</h4>
            <div className="grid grid-cols-1 gap-2">
              {extrasList.map((extra) => {
                const isChecked = selectedExtras.includes(extra.name);
                return (
                  <button
                    key={extra.name}
                    onClick={() => toggleExtra(extra.name)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                      isChecked
                        ? 'bg-gold-500/20 border-gold-400 text-gold-300'
                        : 'bg-ember-800/40 border-ember-700 text-slate-300 hover:border-gold-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${isChecked ? 'bg-gold-500 border-gold-400 text-ember-950' : 'border-slate-600'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{extra.name}</span>
                    </div>
                    <span className="text-amber-200/80">+R$ {extra.price.toFixed(2)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Observations */}
          <div className="space-y-2 pt-2 border-t border-ember-800">
            <label className="text-xs font-bold text-slate-300">Observações Especiais (Ex: sem azeitona, bem passado)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Digite aqui suas observações..."
              className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-6 bg-ember-900/80 border-t border-gold-500/20 flex items-center justify-between gap-4">
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-ember-800 p-1.5 rounded-2xl border border-ember-700">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-xl bg-ember-700 text-white flex items-center justify-center hover:bg-ember-600 font-bold"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center font-extrabold text-white">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-xl bg-gold-500 text-ember-950 flex items-center justify-center hover:bg-amber-400 font-bold"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleConfirm}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 font-extrabold text-sm shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Adicionar • R$ {totalPrice.toFixed(2)}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
