import axios from 'axios'

const API_BASE_URL = '/api'

// Build query string from filters
const buildQueryString = (filters) => {
    const params = new URLSearchParams()

    if (filters.startDate) params.append('startDate', filters.startDate)
    if (filters.endDate) params.append('endDate', filters.endDate)
    if (filters.category) params.append('category', filters.category)
    if (filters.productId) params.append('productId', filters.productId)
    if (filters.customerId) params.append('customerId', filters.customerId)
    if (filters.limit) params.append('limit', filters.limit)

    return params.toString()
}

// Fetch all dashboard data
export const fetchDashboardData = async (filters = {}) => {
    try {
        const [kpis, revenueData, categoryData, topProducts, recentOrders, activityFeed] = await Promise.all([
            axios.get(`${API_BASE_URL}/analytics/kpis?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/revenue-overview?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/sales-by-category?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/top-products?${buildQueryString({ ...filters, limit: 5 })}`),
            axios.get(`${API_BASE_URL}/analytics/recent-orders?${buildQueryString({ ...filters, limit: 10 })}`),
            axios.get(`${API_BASE_URL}/analytics/activity-feed?${buildQueryString({ limit: 10 })}`)
        ])

        return {
            kpis: kpis.data,
            revenueData: revenueData.data,
            categoryData: categoryData.data,
            topProducts: topProducts.data,
            recentOrders: recentOrders.data,
            activityFeed: activityFeed.data
        }
    } catch (error) {
        console.error('Error fetching dashboard data:', error)
        throw error
    }
}
