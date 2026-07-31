import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, Tag, ArrowRight, CupSoda } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  onAddQuickItem: (item: any) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onAddQuickItem
}) => {
  if (!isOpen) return null;

  const [coupon, setCoupon] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeDeliveryThreshold = 50.0;
  const deliveryFee = subtotal >= freeDeliveryThreshold || items.length === 0 ? 0 : 5.0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'JORGINHO10') {
      setDiscountPercent(10);
      setCouponError('');
    } else {
      setCouponError('Cupom inválido. Use JORGINHO10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-card rounded-l-3xl border-l border-gold-500/30 flex flex-col justify-between shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="p-6 bg-ember-900/90 border-b border-ember-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gold-500/20 text-gold-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">Sua Sacola</h3>
                <p className="text-xs text-slate-400">{items.length} {items.length === 1 ? 'item' : 'itens'}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-ember-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Bar */}
          <div className="bg-ember-900/60 px-6 py-3 border-b border-ember-800">
            <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5">
              <span>{subtotal >= freeDeliveryThreshold ? '🎉 Você ganhou Entrega GRÁTIS!' : `Falta R$ ${(freeDeliveryThreshold - subtotal).toFixed(2)} para Entrega Grátis`}</span>
              <span>{Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100))}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-ember-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold-500 to-flame-500 transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-ember-800/80 flex items-center justify-center text-slate-500 text-3xl">
                  🥟
                </div>
                <h4 className="text-lg font-bold text-white">Sua sacola está vazia</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Adicione nossos pastéis artesanais ou crie um no nosso Estúdio 3D!
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-ember-900/80 border border-gold-500/10 flex items-start gap-4 shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />

                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-white leading-tight">{item.name}</h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.notes && (
                      <p className="text-[11px] text-amber-200/70 italic line-clamp-2">{item.notes}</p>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm font-black text-gold-400">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </span>

                      <div className="flex items-center gap-2 bg-ember-800 px-2 py-1 rounded-xl border border-ember-700">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="text-slate-300 hover:text-white p-0.5"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-white w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="text-slate-300 hover:text-white p-0.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Cross-Sell Sugestão */}
            {items.length > 0 && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-gold-500/10 to-emerald-500/10 border border-gold-500/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CupSoda className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h5 className="text-xs font-bold text-white">Que tal um Caldo de Cana?</h5>
                    <p className="text-[10px] text-slate-300">500ml geladinho feito na hora por R$ 9,90</p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    onAddQuickItem({
                      id: 'caldo_quick_' + Date.now(),
                      productId: 'p11',
                      name: 'Caldo de Cana Tradicional 500ml',
                      price: 9.9,
                      quantity: 1,
                      image: '/images/caldo_de_cana.jpg'
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 text-ember-950 text-xs font-black shadow hover:scale-105 transition-transform"
                >
                  + Adicionar
                </button>
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-6 bg-ember-950 border-t border-gold-500/20 space-y-4">
              
              {/* Coupon Code Input */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Cupom: JORGINHO10"
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-ember-900 border border-ember-700 text-xs text-white uppercase placeholder-slate-500 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-xl bg-ember-800 text-gold-400 hover:bg-ember-700 text-xs font-bold border border-gold-500/20"
                  >
                    Aplicar
                  </button>
                </div>
                {discountPercent > 0 && (
                  <p className="text-[11px] text-emerald-400 font-bold">Cupom aplicado! 10% de desconto concedido.</p>
                )}
                {couponError && <p className="text-[11px] text-red-400 font-bold">{couponError}</p>}
              </div>

              {/* Price Calculation Summary */}
              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-ember-800">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Desconto (10%)</span>
                    <span>-R$ {discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Taxa de Entrega</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-400">GRÁTIS</strong> : `R$ ${deliveryFee.toFixed(2)}`}</span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-ember-800">
                  <span>Total</span>
                  <span className="text-gold-400">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-flame-500 text-ember-950 font-extrabold text-base shadow-glow-gold hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <span>Finalizar Pedido & Pagamento</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
