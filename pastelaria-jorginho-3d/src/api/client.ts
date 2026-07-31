import { Category, Product, Review, Order } from '../types';

const API_BASE = '/api';

export const api = {
  async getCategories(): Promise<Category[]> {
    try {
      const res = await fetch(`${API_BASE}/categories`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        { id: 'especiais', name: 'Especiais do Jorginho', icon: 'Crown', sort_order: 1 },
        { id: 'salgados', name: 'Pastéis Salgados Tradicionais', icon: 'Flame', sort_order: 2 },
        { id: 'doces', name: 'Pastéis Doces Gourmet', icon: 'Heart', sort_order: 3 },
        { id: 'combos', name: 'Combos Família & Galera', icon: 'Gift', sort_order: 4 },
        { id: 'bebidas', name: 'Caldo de Cana & Bebidas', icon: 'CupSoda', sort_order: 5 },
        { id: 'molhos', name: 'Molhos & Acompanhamentos', icon: 'Sparkles', sort_order: 6 }
      ];
    }
  },

  async getProducts(category?: string): Promise<Product[]> {
    try {
      const url = category ? `${API_BASE}/products?category=${category}` : `${API_BASE}/products`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        {
          id: 'p1', category_id: 'especiais', name: 'Pastel Especial do Jorginho (Completo)',
          description: 'Ingredientes: Carne moída suculenta temperada da casa, queijo mussarela derretido, frango desfiado, bacon crocante, presunto de primeira, Catupiry original, ovos de codorna e azeitonas fatiadas.',
          price: 28.90, image: '/images/pastel_carne_especial.jpg', badge: 'Campeão de Vendas 🏆', is_popular: 1
        },
        {
          id: 'p2', category_id: 'especiais', name: 'Pastel 4 Queijos Gourmet com Bacon',
          description: 'Ingredientes: Queijo mussarela especial, provolone defumado, catupiry legítimo, cheddar cremoso e cubos de bacon bem crocantes com salpicado de orégano fresco.',
          price: 22.50, image: '/images/pastel_queijo_bacon.jpg', badge: 'Mais Pedido 🔥', is_popular: 1
        },
        {
          id: 'p3', category_id: 'especiais', name: 'Pastel de Bacalhau do Porto Gourmet',
          description: 'Ingredientes: Bacalhau nobre desfiado e refogado no azeite extravirgem com azeitonas pretas, cebola roxa picadinha, pimentões suaves e salsinha fresca.',
          price: 29.90, image: '/images/pastel_carne_especial.jpg', badge: 'Gourmet 🌟', is_popular: 1
        },
        {
          id: 'p5', category_id: 'salgados', name: 'Pastel de Carne com Queijo Mussarela',
          description: 'Ingredientes: Carne moída bovina de primeira altamente temperada com alho, cebola e especiarias da casa acompanhada de generosa camada de mussarela derretida.',
          price: 16.90, image: '/images/pastel_carne_especial.jpg', badge: 'Tradicional', is_popular: 1
        },
        {
          id: 'p6', category_id: 'salgados', name: 'Pastel de Frango com Catupiry Legítimo',
          description: 'Ingredientes: Peito de frango desfiado e cozido ao molho de tomate suave da casa com Catupiry legítimo abundante.',
          price: 17.50, image: '/images/pastel_carne_especial.jpg', badge: 'Clássico', is_popular: 1
        },
        {
          id: 'p7', category_id: 'salgados', name: 'Pastel de Carne Seca com Cream Cheese',
          description: 'Ingredientes: Carne seca desfiada e dessalgada na perfeição, refogada com cebola roxa, acompanhada de suave cream cheese e cebolinha fresca.',
          price: 21.90, image: '/images/pastel_queijo_bacon.jpg', badge: 'Sucesso', is_popular: 1
        },
        {
          id: 'p9', category_id: 'salgados', name: 'Pastel de Palmito e Queijo (Vegetariano)',
          description: 'Ingredientes: Palmito nobre macio picadinho com queijo mussarela derretido e ervas finas da casa.',
          price: 18.00, image: '/images/pastel_carne_especial.jpg', badge: 'Vegetariano 🌱', is_popular: 0, is_vegetarian: 1
        },
        {
          id: 'p10', category_id: 'doces', name: 'Pastel Doce de Nutella com Morango Fresco',
          description: 'Ingredientes: Massa crocante polvilhada com açúcar impalpável e canela, recheada com Nutella abundante e morangos frescos fatiados na hora.',
          price: 24.90, image: '/images/pastel_doce_nutella.jpg', badge: 'Irresistível 🍓', is_popular: 1, is_vegetarian: 1
        },
        {
          id: 'p11', category_id: 'doces', name: 'Pastel Romeu e Julieta (Goiabada c/ Queijo)',
          description: 'Ingredientes: Goiabada cascão cremosa derretida acompanhada de queijo minas padrão e queijo mussarela bem quentinho.',
          price: 17.90, image: '/images/pastel_doce_nutella.jpg', badge: 'Clássico Doce', is_popular: 0, is_vegetarian: 1
        },
        {
          id: 'p15', category_id: 'bebidas', name: 'Caldo de Cana Tradicional 500ml',
          description: 'Ingredientes: Caldo de cana-de-açúcar fresco extraído na hora, servido estupidamente gelado com pedras de gelo purificado.',
          price: 9.90, image: '/images/caldo_de_cana.jpg', badge: 'Feito na Hora 🥤', is_popular: 1, is_vegetarian: 1
        },
        {
          id: 'p16', category_id: 'bebidas', name: 'Caldo de Cana com Limão Taiti 500ml',
          description: 'Ingredientes: Extrato de cana-de-açúcar fresca batido na hora com toque de suco cítrico de limão taiti espremido.',
          price: 10.90, image: '/images/caldo_de_cana.jpg', badge: 'Refrescante 🍋', is_popular: 1, is_vegetarian: 1
        }
      ];
    }
  },

  async getReviews(): Promise<Review[]> {
    try {
      const res = await fetch(`${API_BASE}/reviews`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        { id: 'r1', customer_name: 'Marcelo Silva', rating: 5, comment: 'Melhor pastel da região! A massa 3D personalizada que montei veio exatamente do jeito que pedi, crocante e muito recheada.' },
        { id: 'r2', customer_name: 'Fernanda Lima', rating: 5, comment: 'O caldo de cana com limão e o pastel do Jorginho são imbatíveis. Entrega super rápida e quentinho!' },
        { id: 'r3', customer_name: 'Carlos Eduardo', rating: 5, comment: 'O pastel doce de Nutella com morango é de outro mundo. O site novo ficou sensacional!' }
      ];
    }
  },

  async addReview(review: { customer_name: string; rating: number; comment: string }): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review)
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async createOrder(orderData: any): Promise<{ orderId: string; whatsappUrl: string }> {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (!res.ok) throw new Error('Erro ao criar pedido');
      return await res.json();
    } catch (err: any) {
      const mockId = 'JORG-' + Math.floor(100000 + Math.random() * 900000);
      let text = `*🥟 PEDIDO PASTELARIA DO JORGINHO - #${mockId}*\n\n`;
      text += `👤 *Cliente:* ${orderData.customer_name}\n`;
      text += `📞 *Telefone:* ${orderData.customer_phone}\n`;
      text += `📍 *Endereço:* ${orderData.delivery_address}\n`;
      text += `💳 *Pagamento:* ${orderData.payment_method}\n\n`;
      text += `💰 *TOTAL:* R$ ${orderData.total_amount.toFixed(2)}`;
      
      const whatsappUrl = `https://api.whatsapp.com/send?phone=5511999998888&text=${encodeURIComponent(text)}`;
      return { orderId: mockId, whatsappUrl };
    }
  },

  async getOrder(orderId: string): Promise<Order | null> {
    try {
      const res = await fetch(`${API_BASE}/orders/${orderId}`);
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }
};
