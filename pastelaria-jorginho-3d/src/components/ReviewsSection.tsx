import React, { useState, useEffect } from 'react';
import { Star, MessageSquarePlus, Send, Check } from 'lucide-react';
import { Review } from '../types';
import { api } from '../api/client';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api.getReviews().then(setReviews);
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    setIsSubmitting(true);
    const success = await api.addReview({ customer_name: name, rating, comment });

    if (success) {
      setReviews([
        { id: 'r_' + Date.now(), customer_name: name, rating, comment },
        ...reviews
      ]);
      setSubmitted(true);
      setName('');
      setComment('');
      setTimeout(() => setSubmitted(false), 4000);
    }
    setIsSubmitting(false);
  };

  return (
    <section id="reviews" className="py-16 bg-ember-900/30 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase">
            <Star className="w-4 h-4 fill-gold-400" />
            Depoimentos de Clientes Reais
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            O Que Nossos Clientes Dizem no <span className="text-gold-400">Banco de Dados</span>
          </h2>
          <p className="text-slate-300 text-sm">
            Avaliações de quem já experimentou os pastéis crocantes da Pastelaria do Jorginho.
          </p>
        </div>

        {/* Reviews Grid & Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Reviews List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="glass-card p-6 rounded-3xl space-y-3 border border-gold-500/15 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-white text-sm">{rev.customer_name}</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-700'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>

          {/* Leave Review Form */}
          <div className="lg:col-span-5 glass-card p-6 rounded-3xl border border-gold-500/30 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-gold-400 font-extrabold text-base">
              <MessageSquarePlus className="w-5 h-5" />
              <span>Avaliar a Pastelaria do Jorginho</span>
            </div>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Sua avaliação foi gravada no banco de dados com sucesso!</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Seu Nome</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Ana Paula"
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Nota (1 a 5 estrelas)</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Comentário</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Conte o que achou da massa, recheio e entrega..."
                  className="w-full px-4 py-2.5 rounded-xl bg-ember-900 border border-ember-700 text-sm text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 font-extrabold text-sm shadow-glow-gold hover:scale-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Gravando...' : 'Publicar Avaliação'}</span>
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
