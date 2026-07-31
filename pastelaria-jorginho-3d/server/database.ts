import { createClient } from '@libsql/client';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

// Se não tiver variáveis de ambiente do Turso, cai para um arquivo local
const url = process.env.TURSO_DATABASE_URL || `file:${path.join(process.cwd(), 'data', 'pastelaria.db')}`;
const authToken = process.env.TURSO_AUTH_TOKEN;

export const db = createClient({
  url,
  authToken,
});

export async function initDb() {
  console.log('Iniciando conexão com banco de dados (Turso/SQLite)...');
  
  await db.execute(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT NOT NULL,
      badge TEXT,
      is_popular INTEGER DEFAULT 0,
      is_vegetarian INTEGER DEFAULT 0,
      FOREIGN KEY(category_id) REFERENCES categories(id)
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      delivery_address TEXT NOT NULL,
      delivery_neighborhood TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      total_amount REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'RECEIVED',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      notes TEXT,
      FOREIGN KEY(order_id) REFERENCES orders(id)
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      date DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed data se vazio
  const rs = await db.execute('SELECT COUNT(*) as count FROM categories');
  const catCount = Number(rs.rows[0].count);

  if (catCount === 0) {
    console.log('Bando de dados vazio, populando...');
    
    // Categorias
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['especiais', 'Especiais do Jorginho', 'Crown', 1] });
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['salgados', 'Pastéis Salgados Tradicionais', 'Flame', 2] });
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['doces', 'Pastéis Doces Gourmet', 'Heart', 3] });
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['combos', 'Combos Família & Galera', 'Gift', 4] });
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['bebidas', 'Caldo de Cana & Bebidas', 'CupSoda', 5] });
    await db.execute({ sql: 'INSERT INTO categories (id, name, icon, sort_order) VALUES (?, ?, ?, ?)', args: ['molhos', 'Molhos & Acompanhamentos', 'Sparkles', 6] });

    // Produtos - Especiais
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p1', 'especiais', 'Pastel Especial do Jorginho (Completo)', 'Ingredientes: Carne moída suculenta temperada da casa, queijo mussarela derretido, frango desfiado, bacon crocante, presunto de primeira, Catupiry original, ovos de codorna e azeitonas fatiadas.', 28.90, '/images/pastel_carne_especial.jpg', 'Campeão de Vendas 🏆', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p2', 'especiais', 'Pastel 4 Queijos Gourmet com Bacon', 'Ingredientes: Queijo mussarela especial, provolone defumado, catupiry legítimo, cheddar cremoso e cubos de bacon bem crocantes com salpicado de orégano fresco.', 22.50, '/images/pastel_queijo_bacon.jpg', 'Mais Pedido 🔥', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p3', 'especiais', 'Pastel de Bacalhau do Porto Gourmet', 'Ingredientes: Bacalhau nobre desfiado e refogado no azeite extravirgem com azeitonas pretas, cebola roxa picadinha, pimentões suaves e salsinha fresca.', 29.90, '/images/pastel_carne_especial.jpg', 'Gourmet 🌟', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p4', 'especiais', 'Pastel de Camarão ao Catupiry', 'Ingredientes: Camarões selecionados refogados no alho e azeite com molho de tomate artesanal, Catupiry cremoso e toque de limão taiti.', 27.90, '/images/pastel_queijo_bacon.jpg', 'Novo ✨', 1, 0] });

    // Produtos - Salgados
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p5', 'salgados', 'Pastel de Carne com Queijo Mussarela', 'Ingredientes: Carne moída bovina de primeira altamente temperada com alho, cebola e especiarias da casa acompanhada de generosa camada de mussarela derretida.', 16.90, '/images/pastel_carne_especial.jpg', 'Tradicional', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p6', 'salgados', 'Pastel de Frango com Catupiry Legítimo', 'Ingredientes: Peito de frango desfiado e cozido ao molho de tomate suave da casa com Catupiry legítimo abundante.', 17.50, '/images/pastel_carne_especial.jpg', 'Clássico', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p7', 'salgados', 'Pastel de Carne Seca com Cream Cheese', 'Ingredientes: Carne seca desfiada e dessalgada na perfeição, refogada com cebola roxa, acompanhada de suave cream cheese e cebolinha fresca.', 21.90, '/images/pastel_queijo_bacon.jpg', 'Sucesso', 1, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p8', 'salgados', 'Pastel Pizza Tradicional', 'Ingredientes: Queijo mussarela derretido, tomate fresco picadinho, presunto de primeira qualidade e orégano perfumado.', 15.90, '/images/pastel_queijo_bacon.jpg', '', 0, 0] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p9', 'salgados', 'Pastel de Palmito e Queijo (Vegetariano)', 'Ingredientes: Palmito nobre macio picadinho com queijo mussarela derretido e ervas finas da casa.', 18.00, '/images/pastel_carne_especial.jpg', 'Vegetariano 🌱', 0, 1] });

    // Produtos - Doces
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p10', 'doces', 'Pastel Doce de Nutella com Morango Fresco', 'Ingredientes: Massa crocante polvilhada com açúcar impalpável e canela, recheada com Nutella abundante e morangos frescos fatiados na hora.', 24.90, '/images/pastel_doce_nutella.jpg', 'Irresistível 🍓', 1, 1] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p11', 'doces', 'Pastel Romeu e Julieta (Goiabada c/ Queijo)', 'Ingredientes: Goiabada cascão cremosa derretida acompanhada de queijo minas padrão e queijo mussarela bem quentinho.', 17.90, '/images/pastel_doce_nutella.jpg', 'Clássico Doce', 0, 1] });
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p12', 'doces', 'Pastel Doce de Leite Viçosa com Queijo', 'Ingredientes: Combinação da legítima receita de Doce de Leite cremoso com queijo minas derretido e toque de canela.', 19.90, '/images/pastel_doce_nutella.jpg', '', 0, 1] });

    // Produtos - Bebidas
    await db.execute({ sql: `INSERT INTO products (id, category_id, name, description, price, image, badge, is_popular, is_vegetarian) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, args: ['p15', 'bebidas', 'Caldo de Cana Tradicional 500ml', 'Ingredientes: Caldo de cana-de-açúcar fresco extraído na hora, servido estupidamente gelado com pedras de gelo purificado.', 9.90, '/images/caldo_de_cana.jpg', 'Feito na Hora 🥤', 1, 1] });

    // Reviews
    await db.execute({ sql: 'INSERT INTO reviews (id, customer_name, rating, comment) VALUES (?, ?, ?, ?)', args: ['r1', 'Marcelo Silva', 5, 'Melhor pastel da região! A massa 3D personalizada que montei veio exatamente do jeito que pedi, crocante e muito recheada.'] });
    await db.execute({ sql: 'INSERT INTO reviews (id, customer_name, rating, comment) VALUES (?, ?, ?, ?)', args: ['r2', 'Fernanda Lima', 5, 'O caldo de cana com limão e o pastel do Jorginho são imbatíveis. Entrega super rápida e quentinho!'] });
    
    console.log('Database Turso configurado com sucesso!');
  }
}
