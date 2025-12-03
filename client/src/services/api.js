import axios from 'axios'

const API_BASE_URL = '/api'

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

export const fetchDashboardData = async (filters = {}) => {
    try {
        const [kpis, revenueData, categoryData, topProducts, recentOrders, activityFeed, timelineData] = await Promise.all([
            axios.get(`${API_BASE_URL}/analytics/kpis?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/revenue-overview?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/sales-by-category?${buildQueryString(filters)}`),
            axios.get(`${API_BASE_URL}/analytics/top-products?${buildQueryString({ ...filters, limit: 5 })}`),
            axios.get(`${API_BASE_URL}/analytics/recent-orders?${buildQueryString({ ...filters, limit: 10 })}`),
            axios.get(`${API_BASE_URL}/analytics/activity-feed?${buildQueryString({ limit: 10 })}`),
            axios.get(`${API_BASE_URL}/analytics/revenue-timeline?${buildQueryString(filters)}`)
        ])

        return {
            kpis: kpis.data,
            revenueData: revenueData.data,
            categoryData: categoryData.data,
            topProducts: topProducts.data,
            recentOrders: recentOrders.data,
            activityFeed: activityFeed.data,
            timelineData: timelineData.data
        }
    } catch (error) {
        console.error('Error fetching dashboard data:', error)
        throw error
    }
}

export const fetchFilterOptions = async () => {
    try {
        const [products, customers, categories] = await Promise.all([
            axios.get(`${API_BASE_URL}/analytics/products`),
            axios.get(`${API_BASE_URL}/analytics/customers`),
            axios.get(`${API_BASE_URL}/analytics/categories`)
        ])

        return {
            products: products.data,
            customers: customers.data,
            categories: categories.data
        }
    } catch (error) {
        console.error('Error fetching filter options:', error)
        throw error
    }
}
