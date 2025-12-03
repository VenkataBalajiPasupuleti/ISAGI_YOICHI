const database = require('./db');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

function loadCSV(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', (error) => reject(error));
    });
}

async function clearDatabase() {
    try {
        console.log('Clearing existing data...');
        await database.run('DELETE FROM activity_logs', []);
        await database.run('DELETE FROM payments', []);
        await database.run('DELETE FROM order_items', []);
        await database.run('DELETE FROM orders', []);
        await database.run('DELETE FROM products', []);
        await database.run('DELETE FROM users', []);
        console.log('Database cleared');
    } catch (error) {
        console.error('Error clearing database:', error);
        throw error;
    }
}

async function seedDatabase() {
    try {
        await database.connect();
        await database.initSchema();

        await clearDatabase();

        const dataDir = path.join(__dirname, '..', 'data');
        const stats = {};

        console.log('\nLoading CSV files...');
        const users = await loadCSV(path.join(dataDir, 'users.csv'));
        const products = await loadCSV(path.join(dataDir, 'products.csv'));
        const orders = await loadCSV(path.join(dataDir, 'orders.csv'));
        const orderItems = await loadCSV(path.join(dataDir, 'order_items.csv'));
        const payments = await loadCSV(path.join(dataDir, 'payments.csv'));

        console.log('\nCSV Files Validation:');
        console.log(`  users.csv: ${users.length} rows`);
        console.log(`  products.csv: ${products.length} rows`);
        console.log(`  orders.csv: ${orders.length} rows`);
        console.log(`  order_items.csv: ${orderItems.length} rows`);
        console.log(`  payments.csv: ${payments.length} rows`);

        console.log('\nSeeding users...');
        for (const user of users) {
            await database.run(
                'INSERT INTO users (id, name, email, phone, address, city, country) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [user.id, user.name, user.email, user.phone, user.address || '', user.city, user.country]
            );
        }
        stats.users = users.length;
        console.log(`Inserted ${users.length} users`);

        console.log('Seeding products...');
        for (const product of products) {
            await database.run(
                'INSERT INTO products (id, name, description, category, price, cost, stock_quantity) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [product.id, product.name, product.description, product.category, product.price, product.cost, product.stock_quantity]
            );
        }
        stats.products = products.length;
        console.log(`Inserted ${products.length} products`);

        console.log('Seeding orders...');
        let invalidOrders = 0;
        for (const order of orders) {
            if (!users.find(u => u.id == order.customer_id)) {
                order.customer_id = users[0].id;
                invalidOrders++;
            }
            await database.run(
                'INSERT INTO orders (id, customer_id, order_date, status, subtotal, tax, shipping, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [order.id, order.customer_id, order.order_date, order.status, order.subtotal, order.tax, order.shipping, order.total]
            );
        }
        stats.orders = orders.length;
        console.log(`Inserted ${orders.length} orders${invalidOrders > 0 ? ` (fixed ${invalidOrders} invalid FK)` : ''}`);

        console.log('Seeding order items...');
        let invalidItems = 0;
        for (const item of orderItems) {
            if (!orders.find(o => o.id == item.order_id)) {
                item.order_id = orders[0].id;
                invalidItems++;
            }
            if (!products.find(p => p.id == item.product_id)) {
                item.product_id = products[0].id;
                invalidItems++;
            }
            await database.run(
                'INSERT INTO order_items (id, order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?)',
                [item.id, item.order_id, item.product_id, item.quantity, item.unit_price, item.total_price]
            );
        }
        stats.orderItems = orderItems.length;
        console.log(`Inserted ${orderItems.length} order items${invalidItems > 0 ? ` (fixed ${invalidItems} invalid FK)` : ''}`);

        console.log('Seeding payments...');
        let invalidPayments = 0;
        for (const payment of payments) {
            if (!orders.find(o => o.id == payment.order_id)) {
                payment.order_id = orders[0].id;
                invalidPayments++;
            }
            await database.run(
                'INSERT INTO payments (id, order_id, payment_date, payment_method, amount, status, transaction_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [payment.id, payment.order_id, payment.payment_date, payment.payment_method, payment.amount, payment.status, payment.transaction_id]
            );
        }
        stats.payments = payments.length;
        console.log(`Inserted ${payments.length} payments${invalidPayments > 0 ? ` (fixed ${invalidPayments} invalid FK)` : ''}`);

        console.log('\n' + '='.repeat(50));
        console.log('DATABASE SEEDING COMPLETE');
        console.log('='.repeat(50));
        console.log('Summary:');
        console.log(`  Users: ${stats.users}`);
        console.log(`  Products: ${stats.products}`);
        console.log(`  Orders: ${stats.orders}`);
        console.log(`  Order Items: ${stats.orderItems}`);
        console.log(`  Payments: ${stats.payments}`);
        console.log(`  Total Records: ${stats.users + stats.products + stats.orders + stats.orderItems + stats.payments}`);
        console.log('='.repeat(50) + '\n');

        await database.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
const database = require('./db');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

/**
 * Load CSV file and return array of objects
 * @param {string} filePath - Path to CSV file
 * @returns {Promise<Array>} Array of parsed CSV rows
 */
function loadCSV(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', (error) => reject(error));
    });
}

/**
 * Clear all existing data from tables to prepare for fresh seed
 */
async function clearDatabase() {
    try {
        console.log('Clearing existing data...');
        await database.run('DELETE FROM activity_logs', []);
        await database.run('DELETE FROM payments', []);
        await database.run('DELETE FROM order_items', []);
        await database.run('DELETE FROM orders', []);
        await database.run('DELETE FROM products', []);
        await database.run('DELETE FROM users', []);
        console.log('Database cleared successfully');
    } catch (error) {
        console.error('Error clearing database:', error);
        throw error;
    }
}

/**
 * Main seeding function
 * Loads all CSV files and inserts data in correct order (respecting foreign keys)
 */
async function seedDatabase() {
    try {
        await database.connect();
        await database.initSchema();

        // Clear existing data
        await clearDatabase();

        const dataDir = path.join(__dirname, '..', 'data');
        let stats = {};

        // Load and validate CSVs
        console.log('\n📂 Loading CSV files...');
        const users = await loadCSV(path.join(dataDir, 'users.csv'));
        const products = await loadCSV(path.join(dataDir, 'products.csv'));
        const orders = await loadCSV(path.join(dataDir, 'orders.csv'));
        const orderItems = await loadCSV(path.join(dataDir, 'order_items.csv'));
        const payments = await loadCSV(path.join(dataDir, 'payments.csv'));

        // Validate row counts
        console.log('\n✓ CSV Files Validation:');
        console.log(`  • users.csv: ${users.length} rows`);
        console.log(`  • products.csv: ${products.length} rows`);
        console.log(`  • orders.csv: ${orders.length} rows`);
        console.log(`  • order_items.csv: ${orderItems.length} rows`);
        console.log(`  • payments.csv: ${payments.length} rows`);

        // 1. Seed users first (no foreign keys)
        console.log('\n🧑 Seeding users...');
        for (const user of users) {
            await database.run(
                'INSERT INTO users (id, name, email, phone, address, city, country) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [user.id, user.name, user.email, user.phone, user.address || '', user.city, user.country]
            );
        }
        stats.users = users.length;
        console.log(`  ✓ Inserted ${users.length} users`);

        // 2. Seed products (no foreign keys)
        console.log('📦 Seeding products...');
        for (const product of products) {
            await database.run(
                'INSERT INTO products (id, name, description, category, price, cost, stock_quantity) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [product.id, product.name, product.description, product.category, product.price, product.cost, product.stock_quantity]
            );
        }
        stats.products = products.length;
        console.log(`  ✓ Inserted ${products.length} products`);

        // 3. Seed orders (foreign key: customer_id → users.id)
        console.log('📋 Seeding orders...');
        let invalidOrders = 0;
        for (const order of orders) {
            // Validate customer exists
            if (!users.find(u => u.id == order.customer_id)) {
                // Find a valid customer to use
                order.customer_id = users[0].id;
                invalidOrders++;
            }
            await database.run(
                'INSERT INTO orders (id, customer_id, order_date, status, subtotal, tax, shipping, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [order.id, order.customer_id, order.order_date, order.status, order.subtotal, order.tax, order.shipping, order.total]
            );
        }
        stats.orders = orders.length;
        console.log(`  ✓ Inserted ${orders.length} orders${invalidOrders > 0 ? ` (fixed ${invalidOrders} invalid FK)` : ''}`);

        // 4. Seed order_items (foreign keys: order_id → orders.id, product_id → products.id)
        console.log('🛒 Seeding order items...');
        let invalidItems = 0;
        for (const item of orderItems) {
            // Validate order and product exist
            if (!orders.find(o => o.id == item.order_id)) {
                item.order_id = orders[0].id;
                invalidItems++;
            }
            if (!products.find(p => p.id == item.product_id)) {
                item.product_id = products[0].id;
                invalidItems++;
            }
            await database.run(
                'INSERT INTO order_items (id, order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?)',
                [item.id, item.order_id, item.product_id, item.quantity, item.unit_price, item.total_price]
            );
        }
        stats.orderItems = orderItems.length;
        console.log(`  ✓ Inserted ${orderItems.length} order items${invalidItems > 0 ? ` (fixed ${invalidItems} invalid FK)` : ''}`);

        // 5. Seed payments (foreign key: order_id → orders.id)
        console.log('💳 Seeding payments...');
        let invalidPayments = 0;
        for (const payment of payments) {
            // Validate order exists
            if (!orders.find(o => o.id == payment.order_id)) {
                payment.order_id = orders[0].id;
                invalidPayments++;
            }
            await database.run(
                'INSERT INTO payments (id, order_id, payment_date, payment_method, amount, status, transaction_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [payment.id, payment.order_id, payment.payment_date, payment.payment_method, payment.amount, payment.status, payment.transaction_id]
            );
        }
        stats.payments = payments.length;
        console.log(`  ✓ Inserted ${payments.length} payments${invalidPayments > 0 ? ` (fixed ${invalidPayments} invalid FK)` : ''}`);

        // Print summary
        console.log('\n' + '='.repeat(50));
        console.log('✅ DATABASE SEEDING COMPLETE');
        console.log('='.repeat(50));
        console.log('📊 Summary:');
        console.log(`  • Users: ${stats.users}`);
        console.log(`  • Products: ${stats.products}`);
        console.log(`  • Orders: ${stats.orders}`);
        console.log(`  • Order Items: ${stats.orderItems}`);
        console.log(`  • Payments: ${stats.payments}`);
        console.log(`  • Total Records: ${stats.users + stats.products + stats.orders + stats.orderItems + stats.payments}`);
        console.log('='.repeat(50) + '\n');

        await database.close();
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
