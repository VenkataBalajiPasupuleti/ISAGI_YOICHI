import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Filters from './components/Filters'
import KPICards from './components/KPICards'
import Charts from './components/Charts'
import RecentOrders from './components/RecentOrders'
import ActivityFeed from './components/ActivityFeed'
import TopProducts from './components/TopProducts'
import ProductsPage from './components/ProductsPage'
import CustomersPage from './components/CustomersPage'
import OrdersPage from './components/OrdersPage'
import ReturnedItemsPage from './components/ReturnedItemsPage'
import { fetchDashboardData } from './services/api'

function App() {
    const [activePage, setActivePage] = useState('dashboard')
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
            <Sidebar activePage={activePage} setActivePage={setActivePage} />

            <main className="main-content">
                {/* Only show Header and Filters on Dashboard */}
                {activePage === 'dashboard' && (
                    <>
                        <Header onRefresh={handleRefresh} />
                        <Filters onApplyFilters={handleApplyFilters} />
                    </>
                )}

                {/* Render Dashboard Page */}
                {activePage === 'dashboard' && (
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
                                />

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                    <RecentOrders orders={dashboardData.recentOrders} />
                                    <ActivityFeed activities={dashboardData.activityFeed} />
                                </div>

                                <TopProducts products={dashboardData.topProducts} />
                            </>
                        )}
                    </>
                )}

                {/* Render Products Page */}
                {activePage === 'products' && <ProductsPage />}

                {/* Render Customers Page */}
                {activePage === 'customers' && <CustomersPage />}

                {/* Render Orders Page */}
                {activePage === 'orders' && <OrdersPage />}

                {/* Render Returned Items Page */}
                {activePage === 'returned-items' && <ReturnedItemsPage />}

                {/* Placeholder for Analytics, Reports, and Settings */}
                {(activePage === 'analytics' || activePage === 'reports' || activePage === 'settings') && (
                    <div className="p-6 max-w-7xl mx-auto">
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-12 text-center">
                            <h2 className="text-2xl font-bold text-slate-900 mb-3">
                                {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
                            </h2>
                            <p className="text-slate-600 mb-6">This section is coming soon.</p>
                            <button
                                onClick={() => setActivePage('dashboard')}
                                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App
