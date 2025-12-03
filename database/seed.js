const database = require('./db');

// Sample data
const users = [
    { name: 'John Smith', email: 'john.smith@email.com', phone: '+1-555-0101', city: 'New York', country: 'USA' },
    { name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1-555-0102', city: 'Los Angeles', country: 'USA' },
    { name: 'Mike Wilson', email: 'mike.w@email.com', phone: '+1-555-0103', city: 'Chicago', country: 'USA' },
    { name: 'Emily Davis', email: 'emily.d@email.com', phone: '+1-555-0104', city: 'Houston', country: 'USA' },
    { name: 'Alex Johnson', email: 'alex.johnson@email.com', phone: '+1-555-0105', city: 'Phoenix', country: 'USA' },
];

const products = [
    { name: 'MacBook Pro 16"', description: 'Powerful laptop for professionals', category: 'Electronics', price: 2499.00, cost: 1800.00, stock_quantity: 25 },
    { name: 'iPhone 15 Pro', description: 'Latest smartphone with advanced features', category: 'Electronics', price: 1199.00, cost: 850.00, stock_quantity: 50 },
    { name: 'AirPods Pro', description: 'Wireless earbuds with noise cancellation', category: 'Electronics', price: 249.00, cost: 150.00, stock_quantity: 100 },
    { name: 'iPad Air', description: 'Versatile tablet for work and play', category: 'Electronics', price: 599.00, cost: 400.00, stock_quantity: 40 },
    { name: 'Apple Watch Series 9', description: 'Advanced smartwatch', category: 'Electronics', price: 399.00, cost: 250.00, stock_quantity: 60 },
    { name: 'Designer T-Shirt', description: 'Premium cotton t-shirt', category: 'Clothing', price: 49.99, cost: 20.00, stock_quantity: 200 },
    { name: 'Denim Jeans', description: 'Classic blue jeans', category: 'Clothing', price: 79.99, cost: 35.00, stock_quantity: 150 },
    { name: 'Leather Jacket', description: 'Genuine leather jacket', category: 'Clothing', price: 299.99, cost: 150.00, stock_quantity: 30 },
    { name: 'Running Shoes', description: 'Comfortable athletic shoes', category: 'Clothing', price: 129.99, cost: 60.00, stock_quantity: 80 },
    { name: 'Winter Coat', description: 'Warm winter jacket', category: 'Clothing', price: 199.99, cost: 90.00, stock_quantity: 45 },
    { name: 'The Great Gatsby', description: 'Classic American novel', category: 'Books', price: 14.99, cost: 7.00, stock_quantity: 120 },
    { name: '1984', description: 'Dystopian social science fiction', category: 'Books', price: 13.99, cost: 6.50, stock_quantity: 100 },
    { name: 'To Kill a Mockingbird', description: 'American classic novel', category: 'Books', price: 12.99, cost: 6.00, stock_quantity: 90 },
    { name: 'Harry Potter Set', description: 'Complete 7-book series', category: 'Books', price: 89.99, cost: 45.00, stock_quantity: 35 },
    { name: 'The Hobbit', description: 'Fantasy adventure novel', category: 'Books', price: 15.99, cost: 7.50, stock_quantity: 75 },
];

async function seedDatabase() {
    try {
        await database.connect();
        await database.initSchema();

        console.log('Seeding users...');
        const userIds = [];
        for (const user of users) {
            const result = await database.run(
                'INSERT INTO users (name, email, phone, city, country) VALUES (?, ?, ?, ?, ?)',
                [user.name, user.email, user.phone, user.city, user.country]
            );
            userIds.push(result.id);
        }

        console.log('Seeding products...');
        const productIds = [];
        for (const product of products) {
            const result = await database.run(
                'INSERT INTO products (name, description, category, price, cost, stock_quantity) VALUES (?, ?, ?, ?, ?, ?)',
                [product.name, product.description, product.category, product.price, product.cost, product.stock_quantity]
            );
            productIds.push(result.id);
        }

        console.log('Seeding orders...');
        const orderStatuses = ['completed', 'pending', 'cancelled'];
        const months = 12;
        const ordersPerMonth = 10;

        for (let month = 0; month < months; month++) {
            for (let i = 0; i < ordersPerMonth; i++) {
                const customerId = userIds[Math.floor(Math.random() * userIds.length)];
                const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];

                // Generate order date in the past 12 months
                const orderDate = new Date();
                orderDate.setMonth(orderDate.getMonth() - (11 - month));
                orderDate.setDate(Math.floor(Math.random() * 28) + 1);

                // Random number of items (1-4)
                const numItems = Math.floor(Math.random() * 4) + 1;
                let subtotal = 0;
                const orderItems = [];

                for (let j = 0; j < numItems; j++) {
                    const productId = productIds[Math.floor(Math.random() * productIds.length)];
                    const product = products[productId - 1];
                    const quantity = Math.floor(Math.random() * 3) + 1;
                    const itemTotal = product.price * quantity;
                    subtotal += itemTotal;

                    orderItems.push({
                        productId,
                        quantity,
                        unitPrice: product.price,
                        totalPrice: itemTotal
                    });
                }

                const tax = subtotal * 0.08;
                const shipping = subtotal > 100 ? 0 : 10;
                const total = subtotal + tax + shipping;

                const orderResult = await database.run(
                    'INSERT INTO orders (customer_id, order_date, status, subtotal, tax, shipping, total) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    [customerId, orderDate.toISOString(), status, subtotal, tax, shipping, total]
                );

                // Insert order items
                for (const item of orderItems) {
                    await database.run(
                        'INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)',
                        [orderResult.id, item.productId, item.quantity, item.unitPrice, item.totalPrice]
                    );
                }

                // Insert payment
                if (status === 'completed') {
                    await database.run(
                        'INSERT INTO payments (order_id, payment_date, payment_method, amount, status, transaction_id) VALUES (?, ?, ?, ?, ?, ?)',
                        [orderResult.id, orderDate.toISOString(), 'credit_card', total, 'completed', `TXN${orderResult.id}${Date.now()}`]
                    );
                }
            }
        }

        console.log('Seeding activity logs...');
        const activities = [
            { type: 'user', description: 'New user registered', userId: userIds[0] },
            { type: 'user', description: 'John Smith created an account', userId: userIds[0] },
            { type: 'order', description: 'New order received', userId: userIds[1] },
            { type: 'order', description: 'Order #2847 for $2,399', userId: userIds[1] },
            { type: 'payment', description: 'Payment processed', userId: userIds[2] },
            { type: 'payment', description: 'Payment of $1,199 completed', userId: userIds[2] },
            { type: 'system', description: 'System update', userId: null },
            { type: 'system', description: 'Database backup completed', userId: null },
            { type: 'inventory', description: 'Low stock alert', userId: null },
            { type: 'inventory', description: 'iPhone 15 stock is low', userId: null },
        ];

        for (let i = 0; i < activities.length; i++) {
            const activity = activities[i];
            const createdAt = new Date();
            createdAt.setHours(createdAt.getHours() - (activities.length - i));

            await database.run(
                'INSERT INTO activity_logs (activity_type, description, user_id, created_at) VALUES (?, ?, ?, ?)',
                [activity.type, activity.description, activity.userId, createdAt.toISOString()]
            );
        }

        console.log('Database seeded successfully!');
        await database.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
