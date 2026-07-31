import express from 'express';
import cors from 'cors';
import { db, initDb } from './database.js';

const app = express();
app.use(cors());
app.use(express.json());

// Initialize DB on startup (for local dev, on Vercel this runs once per cold start)
initDb().catch(console.error);

app.get('/api/categories', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM categories ORDER BY sort_order ASC');
    res.json(result.rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const categoryId = req.query.category;
    let query = 'SELECT * FROM products';
    const args: any[] = [];

    if (categoryId && typeof categoryId === 'string') {
      query += ' WHERE category_id = ?';
      args.push(categoryId);
    }

    const result = await db.execute({ sql: query, args });
    res.json(result.rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reviews', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM reviews ORDER BY date DESC');
    res.json(result.rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reviews', async (req, res) => {
  try {
    const { customer_name, rating, comment } = req.body;
    if (!customer_name || !rating || !comment) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando' });
    }

    const id = 'r_' + Date.now();
    await db.execute({
      sql: 'INSERT INTO reviews (id, customer_name, rating, comment) VALUES (?, ?, ?, ?)',
      args: [id, customer_name, Number(rating), comment]
    });

    res.json({ success: true, id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const {
      customer_name,
      customer_phone,
      delivery_address,
      delivery_neighborhood,
      payment_method,
      items,
      total_amount
    } = req.body;

    const orderId = 'JORG-' + Math.floor(100000 + Math.random() * 900000);

    await db.execute({
      sql: `INSERT INTO orders (id, customer_name, customer_phone, delivery_address, delivery_neighborhood, payment_method, total_amount, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'RECEIVED')`,
      args: [orderId, customer_name, customer_phone, delivery_address, delivery_neighborhood || 'Centro', payment_method || 'PIX', total_amount]
    });

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      await db.execute({
        sql: `INSERT INTO order_items (id, order_id, product_name, quantity, price, notes) VALUES (?, ?, ?, ?, ?, ?)`,
        args: [`${orderId}_${i}`, orderId, item.name, item.quantity, item.price, item.notes || '']
      });
    }

    // Format WhatsApp message
    let message = `*🥟 PEDIDO PASTELARIA DO JORGINHO - #${orderId}*\n\n👤 *Cliente:* ${customer_name}\n📞 *Telefone:* ${customer_phone}\n📍 *Endereço:* ${delivery_address} (${delivery_neighborhood})\n💳 *Pagamento:* ${payment_method}\n\n💰 *TOTAL:* R$ ${total_amount.toFixed(2)}`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=5511999998888&text=${encodeURIComponent(message)}`;

    res.json({ success: true, orderId, whatsappUrl });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/orders/:id', async (req, res) => {
  try {
    const orderRes = await db.execute({ sql: 'SELECT * FROM orders WHERE id = ?', args: [req.params.id] });
    if (orderRes.rows.length === 0) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    const itemsRes = await db.execute({ sql: 'SELECT * FROM order_items WHERE order_id = ?', args: [req.params.id] });
    res.json({ ...orderRes.rows[0], items: itemsRes.rows });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// For Vercel Serverless
export default app;

// For Local Dev
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Server rodando na porta ${PORT}`);
  });
}
