import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Filters from './components/Filters'
import KPICards from './components/KPICards'
import Charts from './components/Charts'
import RecentOrders from './components/RecentOrders'
import TopProducts from './components/TopProducts'
import Customers from './pages/Customers'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import ReturnedItemsPage from './components/ReturnedItemsPage'
import { fetchDashboardData } from './services/api'

// Dashboard content component
function DashboardPage({ dashboardData, loading, error, handleRefresh }) {
    return (
        <>
            {loading && (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-400">Loading dashboard data...</p>
                </div>
            )}

            {error && (
                <div className="glass rounded-xl p-8 text-center">
                    <span className="material-icons text-5xl text-red-400 mb-4">warning</span>
                    <p className="text-red-400 mb-4">{error}</p>
                    <button
                        onClick={handleRefresh}
                        className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-smooth"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {!loading && !error && dashboardData && (
                <>
                    <KPICards kpis={dashboardData.kpis} />
                    <Charts
                        revenueData={dashboardData.revenueData}
                        categoryData={dashboardData.categoryData}
                        timelineData={dashboardData.timelineData}
                    />
                    <div className="mb-8">
                        <RecentOrders orders={dashboardData.recentOrders} />
                    </div>
                    <TopProducts products={dashboardData.topProducts} />
                </>
            )}
        </>
    )
}

function App() {
    const [dashboardData, setDashboardData] = useState(null)
    const [filters, setFilters] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadData = async (currentFilters = {}) => {
        try {
            setLoading(true)
            setError(null)
            const data = await fetchDashboardData(currentFilters)
            setDashboardData(data)
        } catch (err) {
            console.error('Error loading dashboard data:', err)
            setError('Failed to load dashboard data. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData(filters)
    }, [])

    const handleApplyFilters = (newFilters) => {
        setFilters(newFilters)
        loadData(newFilters)
    }

    const handleRefresh = () => {
        loadData(filters)
    }

    return (
        <div className="dashboard-container">
            <Sidebar />

            <main className="main-content">
                <Routes>
                    
                    <Route
                        path="/dashboard"
                        element={
                            <>
                                <Header onRefresh={handleRefresh} />
                                <Filters onApplyFilters={handleApplyFilters} />
                                <DashboardPage
                                    dashboardData={dashboardData}
                                    loading={loading}
                                    error={error}
                                    handleRefresh={handleRefresh}
                                />
                            </>
                        }
                    />

                    <Route path="/customers" element={<Customers />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/returned-items" element={<ReturnedItemsPage />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/settings" element={<Settings />} />

                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
