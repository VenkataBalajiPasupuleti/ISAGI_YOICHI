import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import SearchBar from '../components/SearchBar'
import DataTable from '../components/DataTable'

const Orders = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [query, setQuery] = useState('')

    useEffect(() => {
        let canceled = false
        setLoading(true)
        axios.get('/api/orders')
            .then((res) => {
                if (!canceled) setData(res.data)
            })
            .catch((err) => {
                console.error(err)
                if (!canceled) setError('Failed to load orders')
            })
            .finally(() => !canceled && setLoading(false))

        return () => { canceled = true }
    }, [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return data
        return data.filter(o => String(o.id).toLowerCase().includes(q))
    }, [data, query])

    const columns = [
        { key: 'id', label: 'Order ID', render: (r) => `#${r.id}` },
        { key: 'customer_name', label: 'Customer' },
        { key: 'order_date', label: 'Date' },
        { key: 'status', label: 'Status' },
        { key: 'total', label: 'Total', render: (r) => `$${parseFloat(r.total).toFixed(2)}` }
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
                    <p className="text-slate-600">View and manage orders</p>
                </div>
            </div>

            <SearchBar placeholder="Search orders by ID..." value={query} onChange={setQuery} />

            {loading && <div className="py-10 text-center text-slate-600">Loading orders...</div>}
            {error && <div className="py-10 text-center text-red-500">{error}</div>}

            {!loading && !error && <DataTable columns={columns} data={filtered} />}
        </div>
    )
}

export default Orders
