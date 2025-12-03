import { useState, useEffect } from 'react'
import { fetchFilterOptions } from '../services/api'

const Filters = ({ onApplyFilters }) => {
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [category, setCategory] = useState('')
    const [productId, setProductId] = useState('')
    const [customerId, setCustomerId] = useState('')
    const [filterOptions, setFilterOptions] = useState({
        products: [],
        customers: [],
        categories: []
    })
    const [loading, setLoading] = useState(true)

    // Load filter options on component mount
    useEffect(() => {
        const loadFilters = async () => {
            try {
                const options = await fetchFilterOptions()
                setFilterOptions(options)
            } catch (error) {
                console.error('Error loading filter options:', error)
            } finally {
                setLoading(false)
            }
        }
        loadFilters()
    }, [])

    const handleApply = () => {
        const filters = {}
        if (startDate) filters.startDate = startDate
        if (endDate) filters.endDate = endDate
        if (category) filters.category = category
        if (productId) filters.productId = productId
        if (customerId) filters.customerId = customerId

        onApplyFilters(filters)
    }

    const handleReset = () => {
        setStartDate('')
        setEndDate('')
        setCategory('')
        setProductId('')
        setCustomerId('')
        onApplyFilters({})
    }

    return (
        <div className="glass rounded-xl p-6 mb-8">
            <div className="flex flex-wrap items-end gap-4">
                
                <div className="flex-1 min-w-[180px]">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Start Date</label>
                    <input
                        type="date"
                        className="w-full glass rounded-lg px-4 py-2.5 text-white border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-smooth"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                
                <div className="flex-1 min-w-[180px]">
                    <label className="block text-sm font-medium text-gray-400 mb-2">End Date</label>
                    <input
                        type="date"
                        className="w-full glass rounded-lg px-4 py-2.5 text-white border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-smooth"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>

                
                <div className="flex-1 min-w-[180px]">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Product</label>
                        <select
                        disabled={loading}
                        className="w-full px-4 py-2.5 rounded-md text-[#1a1a1a] focus:outline-none"
                        style={{ backgroundColor: '#f3f3f7' }}
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                    >
                        <option value="">All Products</option>
                        {filterOptions.products?.map(product => (
                            <option key={product.id} value={product.id}>
                                {product.name}
                            </option>
                        ))}
                    </select>
                </div>

                
                <div className="flex-1 min-w-[180px]">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                    <select
                        disabled={loading}
                        className="w-full px-4 py-2.5 rounded-md text-[#1a1a1a] focus:outline-none"
                        style={{ backgroundColor: '#f3f3f7' }}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {filterOptions.categories?.map(cat => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                
                <div className="flex-1 min-w-[180px]">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Customer</label>
                    <select
                        disabled={loading}
                        className="w-full px-4 py-2.5 rounded-md text-[#1a1a1a] focus:outline-none"
                        style={{ backgroundColor: '#f3f3f7' }}
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                    >
                        <option value="">All Customers</option>
                        {filterOptions.customers?.map(customer => (
                            <option key={customer.id} value={customer.id}>
                                {customer.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            
            <div className="flex gap-3 mt-4">
                <button
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-smooth shadow-lg hover:shadow-xl disabled:opacity-50"
                    onClick={handleApply}
                    disabled={loading}
                >
                    Apply Filters
                </button>
                <button
                    className="px-6 py-2.5 glass text-gray-300 font-medium rounded-lg hover:bg-white/10 transition-smooth border border-white/10 disabled:opacity-50"
                    onClick={handleReset}
                    disabled={loading}
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Filters
