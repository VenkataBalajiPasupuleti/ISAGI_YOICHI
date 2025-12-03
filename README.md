# E-commerce Analytics Dashboard

A full-stack e-commerce analytics dashboard built with **Node.js**, **Express.js**, **SQLite**, **React.js**, and **Recharts**. Features real-time insights, interactive charts, and comprehensive filtering capabilities.

![Dashboard Preview](https://via.placeholder.com/1200x600/6366f1/ffffff?text=E-commerce+Dashboard)

## 🚀 Features

### Backend
- **RESTful API** with Express.js
- **SQLite Database** with comprehensive schema
- **Analytics Endpoints** for KPIs, revenue, sales, orders, and activities
- **Advanced Filtering** by date range, category, product, and customer
- **Sample Data Seeding** for testing and development

### Frontend
- **React.js** with modern hooks and component architecture
- **Recharts** for beautiful, responsive data visualizations
- **Responsive Design** optimized for desktop, tablet, and mobile
- **Real-time Updates** with auto-refresh capability
- **Modern UI** with glassmorphism effects and smooth animations

### Dashboard Components
- **KPI Cards**: Revenue, Users, Orders, Page Views with trend indicators
- **Revenue Overview**: Bar chart showing monthly revenue vs expenses
- **Sales by Category**: Donut chart for product distribution
- **Recent Orders**: Table with order details and status badges
- **Activity Feed**: Real-time system activity notifications
- **Top Products**: Best performing products by revenue

## 📋 Database Schema

### Tables
- **users**: Customer information
- **products**: Product catalog with categories and pricing
- **orders**: Order headers with customer and totals
- **order_items**: Line items for each order
- **payments**: Payment records
- **inventory**: Stock tracking and movements
- **activity_logs**: System activity feed

## 🛠️ Technology Stack

### Backend
- Node.js
- Express.js
- SQLite3
- CORS

### Frontend
- React 18
- Vite
- Recharts
- Axios

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd Antigravity-dashboard
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

4. **Initialize database and seed data**
```bash
npm run seed
```

## 🚀 Running the Application

### Development Mode

1. **Start the backend server** (Terminal 1)
```bash
npm start
```
The backend API will run on `http://localhost:3001`

2. **Start the React frontend** (Terminal 2)
```bash
npm run client
```
The frontend will run on `http://localhost:5173`

3. **Open your browser**
Navigate to `http://localhost:5173` to view the dashboard

### Production Build

```bash
# Build the React frontend
npm run build

# The built files will be in client/dist
```

## 📡 API Endpoints

All endpoints support query parameters for filtering:
- `startDate`: Filter by start date (YYYY-MM-DD)
- `endDate`: Filter by end date (YYYY-MM-DD)
- `category`: Filter by product category
- `productId`: Filter by specific product
- `customerId`: Filter by specific customer

### Available Endpoints

#### GET /api/analytics/kpis
Returns key performance indicators with trends
```json
{
  "revenue": { "value": 124563, "change": 12.3, "trend": "up" },
  "orders": { "value": 2847, "change": 15.3, "trend": "up" },
  "users": { "value": 8549, "change": 8.2, "trend": "up" },
  "pageViews": { "value": 45892, "change": -2.1, "trend": "down" }
}
```

#### GET /api/analytics/revenue-overview
Returns monthly revenue and expenses data
```json
[
  { "month": "Jan", "revenue": 45000, "expenses": 32000 },
  { "month": "Feb", "revenue": 52000, "expenses": 35000 }
]
```

#### GET /api/analytics/sales-by-category
Returns category-wise sales distribution
```json
[
  { "category": "Electronics", "value": 125000, "percentage": "45.0", "orders": 150 },
  { "category": "Clothing", "value": 83000, "percentage": "30.0", "orders": 200 }
]
```

#### GET /api/analytics/top-products
Returns best performing products
```json
[
  { "id": 1, "name": "MacBook Pro 16\"", "category": "Electronics", "sales": 150, "revenue": 374850 }
]
```

#### GET /api/analytics/recent-orders
Returns recent orders with details
```json
[
  { "id": 3847, "date": "1/15/2024", "customer": "John Smith", "products": "MacBook Pro 16\"", "amount": 2399, "status": "completed" }
]
```

#### GET /api/analytics/activity-feed
Returns recent system activities
```json
[
  { "id": 1, "type": "user", "description": "John Smith created an account", "user": "John Smith", "timeAgo": "2 hours ago" }
]
```

## 🎨 Design Features

- **Modern Gradient Sidebar** with purple/blue theme
- **Glassmorphism Effects** for cards and components
- **Smooth Animations** and hover effects
- **Responsive Grid Layouts** that adapt to screen size
- **Color-coded Status Badges** for order statuses
- **Interactive Charts** with tooltips and legends
- **Mobile-first Design** with collapsible sidebar

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔧 Project Structure

```
Antigravity-dashboard/
├── database/
│   ├── schema.sql          # Database schema
│   ├── db.js               # Database connection manager
│   └── seed.js             # Sample data seeding script
├── routes/
│   └── analytics.js        # API routes for analytics
├── client/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Filters.jsx
│   │   │   ├── KPICards.jsx
│   │   │   ├── Charts.jsx
│   │   │   ├── RecentOrders.jsx
│   │   │   ├── ActivityFeed.jsx
│   │   │   └── TopProducts.jsx
│   │   ├── services/
│   │   │   └── api.js      # API client
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML entry point
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── server.js               # Express server
├── package.json            # Backend dependencies
└── README.md               # This file
```

## 🧪 Testing

### Manual Testing Checklist

1. **Database**
   - ✅ Verify all tables are created
   - ✅ Confirm sample data is seeded
   - ✅ Check data relationships

2. **API Endpoints**
   - ✅ Test each endpoint with various filters
   - ✅ Verify JSON response formats
   - ✅ Test error handling

3. **Frontend**
   - ✅ Verify all KPI cards display correctly
   - ✅ Test charts render properly
   - ✅ Verify filters work correctly
   - ✅ Test responsive design on different devices
   - ✅ Verify loading and error states

## 🐛 Troubleshooting

### Backend won't start
- Ensure Node.js is installed: `node --version`
-- Check if port 3001 is available
- Run `npm install` to install dependencies

### Frontend won't start
- Navigate to `client` directory
- Run `npm install` to install dependencies
-- Ensure backend is running on port 3001

### Database errors
- Delete the database file and run `npm run seed` again
- Check file permissions in the database directory

### Charts not displaying
- Verify backend API is returning data
- Check browser console for errors
- Ensure Recharts is installed: `cd client && npm list recharts`

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using Node.js, Express, React, and Recharts**
