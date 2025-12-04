const express = require('express');
const router = express.Router();
const database = require('../database/db');

function buildWhereClause(filters) {
    const conditions = [];
    const params = [];

    if (filters.startDate) {
        conditions.push('o.order_date >= ?');
        params.push(filters.startDate);
    }

    if (filters.endDate) {
        conditions.push('o.order_date <= ?');
        params.push(filters.endDate);
    }

    if (filters.category) {
        conditions.push('p.category = ?');
        params.push(filters.category);
    }

    if (filters.productId) {
        conditions.push('p.id = ?');
        params.push(filters.productId);
    }

    if (filters.customerId) {
        conditions.push('o.customer_id = ?');
        params.push(filters.customerId);
    }

    const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';
    return { whereClause, params };
}

router.get('/kpis', async (req, res) => {
    try {
        const filters = req.query;
        const { whereClause, params } = buildWhereClause(filters);

        const revenueQuery = `
            SELECT 
                COALESCE(SUM(total), 0) as current_revenue,
                (SELECT COALESCE(SUM(total), 0) 
                 FROM orders 
                 WHERE status = 'completed' 
                 AND order_date >= date('now', '-60 days') 
                 AND order_date < date('now', '-30 days')) as previous_revenue
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause || "WHERE o.status = 'completed'"}
        `;
        const revenue = await database.get(revenueQuery, params.length > 0 ? params : []);
        const revenueChange = revenue.previous_revenue > 0
            ? ((revenue.current_revenue - revenue.previous_revenue) / revenue.previous_revenue * 100).toFixed(1)
            : 0;

        const ordersQuery = `
            SELECT 
                COUNT(*) as current_orders,
                (SELECT COUNT(*) 
                 FROM orders 
                 WHERE order_date >= date('now', '-60 days') 
                 AND order_date < date('now', '-30 days')) as previous_orders
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause}
        `;
        const orders = await database.get(ordersQuery, params);
        const ordersChange = orders.previous_orders > 0
            ? ((orders.current_orders - orders.previous_orders) / orders.previous_orders * 100).toFixed(1)
            : 0;

        const usersQuery = `
            SELECT 
                COUNT(DISTINCT o.customer_id) as current_users,
                (SELECT COUNT(DISTINCT customer_id) 
                 FROM orders 
                 WHERE order_date >= date('now', '-60 days') 
                 AND order_date < date('now', '-30 days')) as previous_users
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause}
        `;
        const users = await database.get(usersQuery, params);
        const usersChange = users.previous_users > 0
            ? ((users.current_users - users.previous_users) / users.previous_users * 100).toFixed(1)
            : 0;

        const pageViews = orders.current_orders * 15;
        const previousPageViews = orders.previous_orders * 15;
        const pageViewsChange = previousPageViews > 0
            ? ((pageViews - previousPageViews) / previousPageViews * 100).toFixed(1)
            : 0;

        res.json({
            revenue: {
                value: revenue.current_revenue,
                change: parseFloat(revenueChange),
                trend: revenueChange >= 0 ? 'up' : 'down'
            },
            orders: {
                value: orders.current_orders,
                change: parseFloat(ordersChange),
                trend: ordersChange >= 0 ? 'up' : 'down'
            },
            users: {
                value: users.current_users,
                change: parseFloat(usersChange),
                trend: usersChange >= 0 ? 'up' : 'down'
            },
            pageViews: {
                value: pageViews,
                change: parseFloat(pageViewsChange),
                trend: pageViewsChange >= 0 ? 'up' : 'down'
            }
        });
    } catch (error) {
        console.error('Error fetching KPIs:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/revenue-overview', async (req, res) => {
    try {
        const filters = req.query;
        const { whereClause, params } = buildWhereClause(filters);

        const query = `
            SELECT 
                strftime('%Y-%m', o.order_date) as month,
                COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.total ELSE 0 END), 0) as revenue,
                COALESCE(SUM(CASE WHEN o.status = 'completed' THEN oi.quantity * p.cost ELSE 0 END), 0) as expenses
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause}
            GROUP BY month
            ORDER BY month
        `;

        const data = await database.all(query, params);

        const formatted = data.map(row => ({
            month: new Date(row.month + '-01').toLocaleDateString('en-US', { month: 'short' }),
            revenue: parseFloat(row.revenue),
            expenses: parseFloat(row.expenses)
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching revenue overview:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/sales-by-category', async (req, res) => {
    try {
        const filters = req.query;
        const { whereClause, params } = buildWhereClause(filters);

        const query = `
            SELECT 
                p.category,
                COALESCE(SUM(oi.total_price), 0) as total_sales,
                COUNT(DISTINCT o.id) as order_count
            FROM orders o
            JOIN order_items oi ON o.id = oi.order_id
            JOIN products p ON oi.product_id = p.id
            ${whereClause || "WHERE o.status = 'completed'"}
            GROUP BY p.category
            ORDER BY total_sales DESC
        `;

        const data = await database.all(query, params.length > 0 ? params : []);

        const total = data.reduce((sum, row) => sum + parseFloat(row.total_sales), 0);

        const formatted = data.map(row => ({
            category: row.category,
            value: parseFloat(row.total_sales),
            percentage: total > 0 ? ((parseFloat(row.total_sales) / total) * 100).toFixed(1) : 0,
            orders: row.order_count
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching sales by category:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/top-products', async (req, res) => {
    try {
        const filters = req.query;
        const limit = req.query.limit || 5;
        const { whereClause, params } = buildWhereClause(filters);

        const query = `
            SELECT 
                p.id,
                p.name,
                p.category,
                COALESCE(SUM(oi.quantity), 0) as total_sales,
                COALESCE(SUM(oi.total_price), 0) as revenue
            FROM products p
            LEFT JOIN order_items oi ON p.id = oi.product_id
            LEFT JOIN orders o ON oi.order_id = o.id
            ${whereClause || "WHERE o.status = 'completed'"}
            GROUP BY p.id
            ORDER BY revenue DESC
            LIMIT ?
        `;

        const allParams = params.length > 0 ? [...params, limit] : [limit];
        const data = await database.all(query, allParams);

        const formatted = data.map(row => ({
            id: row.id,
            name: row.name,
            category: row.category,
            sales: row.total_sales,
            revenue: parseFloat(row.revenue)
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching top products:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/recent-orders', async (req, res) => {
    try {
        const filters = req.query;
        const limit = req.query.limit || 10;
        const { whereClause, params } = buildWhereClause(filters);

        const query = `
            SELECT 
                o.id,
                o.order_date,
                o.status,
                o.total,
                u.name as customer_name,
                GROUP_CONCAT(p.name, ', ') as products
            FROM orders o
            JOIN users u ON o.customer_id = u.id
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause}
            GROUP BY o.id
            ORDER BY o.order_date DESC
            LIMIT ?
        `;

        const allParams = [...params, limit];
        const data = await database.all(query, allParams);

        const formatted = data.map(row => ({
            id: row.id,
            date: new Date(row.order_date).toLocaleDateString('en-US'),
            customer: row.customer_name,
            products: row.products,
            amount: parseFloat(row.total),
            status: row.status
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching recent orders:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/activity-feed', async (req, res) => {
    try {
        const limit = req.query.limit || 10;

        const query = `
            SELECT 
                al.id,
                al.activity_type,
                al.description,
                al.created_at,
                u.name as user_name
            FROM activity_logs al
            LEFT JOIN users u ON al.user_id = u.id
            ORDER BY al.created_at DESC
            LIMIT ?
        `;

        const data = await database.all(query, [limit]);

        const formatted = data.map(row => {
            const createdAt = new Date(row.created_at);
            const now = new Date();
            const diffMs = now - createdAt;
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMs / 3600000);
            const diffDays = Math.floor(diffMs / 86400000);

            let timeAgo;
            if (diffMins < 60) {
                timeAgo = `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
            } else if (diffHours < 24) {
                timeAgo = `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
            } else {
                timeAgo = `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
            }

            return {
                id: row.id,
                type: row.activity_type,
                description: row.description,
                user: row.user_name,
                timeAgo: timeAgo
            };
        });

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching activity feed:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/revenue-timeline', async (req, res) => {
    try {
        const filters = req.query;
        const { whereClause, params } = buildWhereClause(filters);

        const query = `
            SELECT 
                strftime('%Y-%m-%d', o.order_date) as date,
                COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.total ELSE 0 END), 0) as revenue
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ${whereClause}
            GROUP BY date
            ORDER BY date
        `;

        const data = await database.all(query, params);

        const formatted = data.map(row => ({
            date: new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            revenue: parseFloat(row.revenue)
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching revenue timeline:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/products', async (req, res) => {
    try {
        const query = `
            SELECT id, name
            FROM products
            ORDER BY name
        `;

        const data = await database.all(query, []);

        res.json(data);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/customers', async (req, res) => {
    try {
        const query = `
            SELECT DISTINCT u.id, u.name
            FROM users u
            JOIN orders o ON u.id = o.customer_id
            ORDER BY u.name
        `;

        const data = await database.all(query, []);

        res.json(data);
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/categories', async (req, res) => {
    try {
        const query = `
            SELECT DISTINCT category
            FROM products
            ORDER BY category
        `;

        const data = await database.all(query, []);

        const categories = data.map(row => row.category);

        res.json(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/sales', async (req, res) => {
    try {
        const range = req.query.range || '6months';
        let monthsBack = 6;

        if (range === '1year') {
            monthsBack = 12;
        }

        // Generate date range
        const today = new Date();
        const months = [];
        
        for (let i = monthsBack - 1; i >= 0; i--) {
            const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const yearMonth = date.toISOString().slice(0, 7); // "YYYY-MM"
            months.push(yearMonth);
        }

        const monthsString = months.map(m => `'${m}'`).join(', ');

        const query = `
            SELECT 
                strftime('%Y-%m', o.order_date) as yearMonth,
                COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.total ELSE 0 END), 0) as sales
            FROM orders o
            WHERE strftime('%Y-%m', o.order_date) IN (${monthsString})
            GROUP BY strftime('%Y-%m', o.order_date)
            ORDER BY strftime('%Y-%m', o.order_date) ASC
        `;

        let data = await database.all(query, []);

        // Fill in missing months with 0 sales
        const dataMap = {};
        data.forEach(row => {
            dataMap[row.yearMonth] = parseFloat(row.sales);
        });

        const formatted = months.map(monthYear => {
            const date = new Date(monthYear + '-01');
            const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            
            return {
                month: monthName,
                sales: dataMap[monthYear] || 0
            };
        });

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching sales data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;

