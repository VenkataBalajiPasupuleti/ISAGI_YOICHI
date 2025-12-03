# E-commerce Analytics Dashboard

A full-stack e-commerce analytics dashboard built with **Node.js**, **Express.js**, **SQLite**, **React.js**, and **Recharts**. Features real-time insights, interactive charts, and comprehensive filtering capabilities.


## Features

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

##  Database Schema

### Tables
- **users**: Customer information
- **products**: Product catalog with categories and pricing
- **orders**: Order headers with customer and totals
- **order_items**: Line items for each order
- **payments**: Payment records
- **inventory**: Stock tracking and movements
- **activity_logs**: System activity feed

##  Technology Stack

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

##  Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd gen_iq-dashboard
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


