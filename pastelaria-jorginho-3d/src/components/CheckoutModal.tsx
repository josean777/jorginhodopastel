import React, { useState } from 'react';
import { X, QrCode, CreditCard, DollarSign, Copy, Check, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { CartItem } from '../types';
import { api } from '../api/client';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  onOrderSuccess: (orderId: string, whatsappUrl: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  total,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [neighborhood, setNeighborhood] = useState('Centro');
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CARTAO' | 'DINHEIRO'>('PIX');
  const [changeFor, setChangeFor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  const mockPixKey = '00020126580014BR.GOV.BCB.PIX0136jorginhopastelaria3d@pix.com.br5204000053039865405' + total.toFixed(2) + '5802BR5922Pastelaria do Jorginho6009Sao Paulo62070503***6304';

  const handleCopyPix = () => {
    navigator.clipboard.writeText(mockPixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !address) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await api.createOrder({
        customer_name: customerName,
        customer_phone: customerPhone,
        delivery_address: address,
        delivery_neighborhood: neighborhood,
        payment_method: paymentMethod + (paymentMethod === 'DINHEIRO' && changeFor ? ` (Troco p/ R$ ${changeFor})` : ''),
        total_amount: total,
        items
      });

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });

      onOrderSuccess(result.orderId, result.whatsappUrl);
    } catch (err: any) {
      alert('Erro ao processar pedido: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl space-y-0">
        
        {/* Header */}
        <div className="p-6 bg-ember-900/90 border-b border-gold-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-500/20 text-gold-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white">Checkout Seguro & Envio</h3>
              <p className="text-xs text-amber-200/70">Conexão direta com o Banco de Dados da Pastelaria</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-ember-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmitOrder} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Customer Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-gold-400 uppercase tracking-wider">1. Dados do Cliente & Entrega</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Seu Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: João da Silva"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">WhatsApp / Celular *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(11) 99999-8888"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-300 block mb-1">Endereço Completo com Número *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, Número, Ap / Bloco"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bairro *</label>
                <input
                  type="text"
                  required
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ex: Centro"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-4 pt-4 border-t border-ember-800">
            <h4 className="text-sm font-extrabold text-gold-400 uppercase tracking-wider">2. Forma de Pagamento</h4>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('PIX')}
                className={`p-4 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'PIX'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-glow-gold'
                    : 'bg-ember-900 border-ember-800 text-slate-400'
                }`}
              >
                <QrCode className="w-6 h-6 text-emerald-400" />
                <span>PIX Instantâneo</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('CARTAO')}
                className={`p-4 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'CARTAO'
                    ? 'bg-gold-500/20 border-gold-400 text-gold-300 shadow-glow-gold'
                    : 'bg-ember-900 border-ember-800 text-slate-400'
                }`}
              >
                <CreditCard className="w-6 h-6 text-gold-400" />
                <span>Cartão na Entrega</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('DINHEIRO')}
                className={`p-4 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'DINHEIRO'
                    ? 'bg-flame-500/20 border-flame-400 text-flame-300 shadow-glow-gold'
                    : 'bg-ember-900 border-ember-800 text-slate-400'
                }`}
              >
                <DollarSign className="w-6 h-6 text-flame-400" />
                <span>Dinheiro</span>
              </button>
            </div>

            {/* PIX QR Code Mockup */}
            {paymentMethod === 'PIX' && (
              <div className="p-4 rounded-2xl bg-ember-900/90 border border-emerald-500/30 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center shadow">
                  <QrCode className="w-20 h-20 text-slate-900" />
                </div>

                <div className="flex-1 space-y-2">
                  <h5 className="text-xs font-extrabold text-emerald-400 uppercase">Chave PIX Copia e Cola</h5>
                  <p className="text-[10px] text-slate-400 font-mono bg-ember-950 p-2 rounded-lg truncate">
                    {mockPixKey}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-ember-950 font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors shadow"
                  >
                    {copiedPix ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedPix ? 'Chave PIX Copiada!' : 'Copiar Chave PIX'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Dinheiro Troco */}
            {paymentMethod === 'DINHEIRO' && (
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Precisa de Troco para quanto?</label>
                <input
                  type="text"
                  value={changeFor}
                  onChange={(e) => setChangeFor(e.target.value)}
                  placeholder="Ex: Troco para R$ 50,00 ou R$ 100,00"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-ember-800 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Total a Pagar</span>
              <div className="text-3xl font-black text-gold-400">R$ {total.toFixed(2)}</div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="py-4 px-8 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-flame-500 text-ember-950 font-extrabold text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
              <span>{isSubmitting ? 'Gravando Pedido...' : 'Confirmar Pedido'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
