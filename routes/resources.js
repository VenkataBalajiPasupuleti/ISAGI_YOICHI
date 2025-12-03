const express = require('express');
const router = express.Router();
const database = require('../database/db');

router.get('/customers', async (req, res) => {
    try {
        const query = `SELECT id, name, email, phone, address, city, country FROM users ORDER BY id`;
        const data = await database.all(query, []);
        res.json(data);
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/products', async (req, res) => {
    try {
        const query = `SELECT id, name, description, category, price, cost, stock_quantity FROM products ORDER BY id`;
        const data = await database.all(query, []);
        res.json(data);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/orders', async (req, res) => {
    try {
        const query = `
            SELECT o.id, o.customer_id, o.order_date, o.status, o.subtotal, o.tax, o.shipping, o.total, u.name as customer_name
            FROM orders o
            LEFT JOIN users u ON o.customer_id = u.id
            ORDER BY o.order_date DESC
        `;
        const data = await database.all(query, []);
        res.json(data);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/returned-items', async (req, res) => {
    try {
        const query = `
            SELECT
                oi.id as id,
                'RET-' || CAST(oi.id as TEXT) as return_id,
                o.id as order_id,
                u.name as customer_name,
                p.name as product_name,
                oi.quantity,
                o.order_date as return_date,
                CASE WHEN oi.id % 5 = 0 THEN 'Rejected' WHEN oi.id % 4 = 0 THEN 'Refunded' WHEN oi.id % 3 = 0 THEN 'Processed' WHEN oi.id % 2 = 0 THEN 'Approved' ELSE 'Pending' END as status,
                CASE WHEN oi.id % 3 = 0 THEN 'Defective' WHEN oi.id % 2 = 0 THEN 'Wrong Item' ELSE 'Not as Described' END as reason
            FROM order_items oi
            JOIN orders o ON oi.order_id = o.id
            JOIN users u ON o.customer_id = u.id
            JOIN products p ON oi.product_id = p.id
            ORDER BY oi.id DESC
            LIMIT 20
        `;
        const data = await database.all(query, []);
        res.json(data);
    } catch (error) {
        console.error('Error fetching returned items:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
