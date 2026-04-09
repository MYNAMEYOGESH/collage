import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';

const db = new Database('database.sqlite');

async function seed() {
  // Ensure tables exist without dropping them to preserve data
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT CHECK(role IN ('admin', 'employee', 'customer')) NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const adminEmail = '2001yogesh2001yogesh@gmail.com';
  const existingAdmin = db.prepare('SELECT * FROM users WHERE email = ?').get(adminEmail);

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    db.prepare(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
    ).run('Admin Yogesh', adminEmail, hashedPassword, 'admin');
    console.log('Admin account created:');
    console.log(`Email: ${adminEmail}`);
    console.log('Password: admin123');
  }

  const customerEmail = 'customer@example.com';
  const existingCustomer = db.prepare('SELECT * FROM users WHERE email = ?').get(customerEmail);

  if (!existingCustomer) {
    const hashedPassword = await bcrypt.hash('customer123', 10);
    db.prepare(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
    ).run('Sample Customer', customerEmail, hashedPassword, 'customer');
    console.log('Customer account created:');
    console.log(`Email: ${customerEmail}`);
    console.log('Password: customer123');
  }

  // Seed some initial products
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      stock INTEGER NOT NULL,
      image_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS wishlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (product_id) REFERENCES products(id),
      UNIQUE(user_id, product_id)
    )
  `);

  const products = [
    {
      name: 'Royal Banarasi Silk Saree',
      category: 'Saree',
      description: 'Handwoven pure silk saree with intricate zari work.',
      price: 15000,
      stock: 10,
      image_url: 'https://picsum.photos/seed/saree1/800/1200'
    },
    {
      name: 'Embroidered Anarkali Suit',
      category: 'Suits',
      description: 'Elegant floor-length suit with heavy embroidery.',
      price: 8500,
      stock: 15,
      image_url: 'https://picsum.photos/seed/suit1/800/1200'
    },
    {
      name: 'Designer Bridal Lehenga',
      category: 'Lehenga',
      description: 'Exquisite bridal lehenga with stone and mirror work.',
      price: 45000,
      stock: 5,
      image_url: 'https://picsum.photos/seed/lehenga1/800/1200'
    }
  ];

  for (const p of products) {
    const exists = db.prepare('SELECT * FROM products WHERE name = ?').get(p.name);
    if (!exists) {
      db.prepare(
        'INSERT INTO products (name, category, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?, ?)'
      ).run(p.name, p.category, p.description, p.price, p.stock, p.image_url);
    }
  }

  console.log('Seeding completed.');
  db.close();
}

seed().catch(console.error);
