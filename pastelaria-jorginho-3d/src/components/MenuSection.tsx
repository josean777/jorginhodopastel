import React, { useState, useMemo } from 'react';
import { Search, Flame, Crown, Heart, Gift, CupSoda, Sparkles, Plus, Star, Filter } from 'lucide-react';
import { Category, Product } from '../types';

interface MenuSectionProps {
  categories: Category[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  categories,
  products,
  onSelectProduct,
  onQuickAdd
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterTag, setFilterTag] = useState<'todos' | 'popular' | 'vegetarian'>('todos');

  // Filter products by category, search term and dietary tags
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'todos' || p.category_id === activeCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag =
        filterTag === 'todos' ||
        (filterTag === 'popular' && p.is_popular === 1) ||
        (filterTag === 'vegetarian' && p.is_vegetarian === 1);

      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [products, activeCategory, searchQuery, filterTag]);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-4 h-4" />;
      case 'Crown': return <Crown className="w-4 h-4" />;
      case 'Heart': return <Heart className="w-4 h-4" />;
      case 'Gift': return <Gift className="w-4 h-4" />;
      case 'CupSoda': return <CupSoda className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <section id="menu" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Section Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-flame-500/10 border border-flame-500/30 text-flame-400 text-xs font-bold uppercase">
            <Flame className="w-4 h-4" />
            Cardápio Oficial Jorginho
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
            Nossos <span className="text-gold-400">Pastéis Gourmet</span> & Bebidas
          </h2>
          <p className="text-slate-300 text-sm">
            Fritos na hora em óleo limpo a 180°C. Sequinhos, crocantes e recheados até a borda!
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar pastel, caldo, Nutella..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-ember-900 border border-gold-500/20 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500 shadow-lg"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveCategory('todos')}
          className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
            activeCategory === 'todos'
              ? 'bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 shadow-glow-gold'
              : 'bg-ember-900 border border-ember-800 text-slate-300 hover:border-gold-500/30'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Todos os Itens</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 shadow-glow-gold'
                : 'bg-ember-900 border border-ember-800 text-slate-300 hover:border-gold-500/30'
            }`}
          >
            {getCategoryIcon(cat.icon)}
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Quick Tag Filters */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
        <span className="flex items-center gap-1 text-slate-300">
          <Filter className="w-3.5 h-3.5 text-gold-400" />
          Filtro Rápido:
        </span>
        <button
          onClick={() => setFilterTag('todos')}
          className={`px-3 py-1 rounded-lg border transition-colors ${
            filterTag === 'todos' ? 'bg-gold-500/20 border-gold-400 text-gold-300' : 'border-ember-800 text-slate-400'
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFilterTag('popular')}
          className={`px-3 py-1 rounded-lg border transition-colors ${
            filterTag === 'popular' ? 'bg-flame-500/20 border-flame-400 text-flame-300' : 'border-ember-800 text-slate-400'
          }`}
        >
          Mais Pedidos 🔥
        </button>
        <button
          onClick={() => setFilterTag('vegetarian')}
          className={`px-3 py-1 rounded-lg border transition-colors ${
            filterTag === 'vegetarian' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'border-ember-800 text-slate-400'
          }`}
        >
          Vegetarianos 🌱
        </button>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 space-y-3 glass-card rounded-3xl">
          <p className="text-xl font-bold text-slate-300">Nenhum pastel encontrado para esta busca.</p>
          <p className="text-sm text-slate-500">Tente buscar por "Carne", "Queijo", "Nutella" ou selecione outra categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group glass-card rounded-3xl overflow-hidden border border-gold-500/20 hover:border-gold-400/60 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg"
            >
              {/* Product Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ember-950 via-transparent to-transparent" />

                {product.badge && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gold-500 text-ember-950 font-extrabold text-xs shadow-glow-gold">
                    {product.badge}
                  </div>
                )}

                {product.is_vegetarian === 1 && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500 text-white font-bold text-[10px] shadow">
                    🌱 VEG
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-gold-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-ember-800 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Preço</span>
                    <div className="text-xl font-extrabold text-gold-400">
                      R$ {product.price.toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="px-3 py-2 rounded-xl bg-ember-800 hover:bg-ember-700 text-slate-200 text-xs font-bold border border-gold-500/20 transition-colors"
                    >
                      Detalhes
                    </button>
                    <button
                      onClick={() => onQuickAdd(product)}
                      className="p-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-flame-500 text-ember-950 font-extrabold shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
                      title="Adicionar direto"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
};
