import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import SearchBar from '../components/SearchBar'
import DataTable from '../components/DataTable'

const Products = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [query, setQuery] = useState('')

    useEffect(() => {
        let canceled = false
        setLoading(true)
        axios.get('/api/products')
            .then((res) => {
                if (!canceled) setData(res.data)
            })
            .catch((err) => {
                console.error(err)
                if (!canceled) setError('Failed to load products')
            })
            .finally(() => !canceled && setLoading(false))

        return () => { canceled = true }
    }, [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return data
        return data.filter(p => (p.name || '').toLowerCase().includes(q))
    }, [data, query])

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Product' },
        { key: 'description', label: 'Description' },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price', render: (r) => `$${parseFloat(r.price).toFixed(2)}` },
        { key: 'stock_quantity', label: 'Stock' }
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Products</h1>
                    <p className="text-slate-600">Manage and view all products in your inventory</p>
                </div>
            </div>

            <SearchBar placeholder="Search products by name..." value={query} onChange={setQuery} />

            {loading && <div className="py-10 text-center text-slate-600">Loading products...</div>}
            {error && <div className="py-10 text-center text-red-500">{error}</div>}

            {!loading && !error && <DataTable columns={columns} data={filtered} />}
        </div>
    )
}

export default Products
