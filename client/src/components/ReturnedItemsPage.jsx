import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import SearchBar from '../components/SearchBar'
import DataTable from '../components/DataTable'

const ReturnedItemsPage = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [query, setQuery] = useState('')

    useEffect(() => {
        let canceled = false
        setLoading(true)
        axios.get('/api/returned-items')
            .then((res) => {
                if (!canceled) setData(res.data)
            })
            .catch((err) => {
                console.error(err)
                if (!canceled) setError('Failed to load returned items')
            })
            .finally(() => !canceled && setLoading(false))

        return () => { canceled = true }
    }, [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return data
        return data.filter(item => String(item.return_id).toLowerCase().includes(q) || String(item.customer_name).toLowerCase().includes(q))
    }, [data, query])

    const columns = [
        { key: 'return_id', label: 'Return ID' },
        { key: 'order_id', label: 'Order ID', render: (r) => `#${r.order_id}` },
        { key: 'customer_name', label: 'Customer' },
        { key: 'product_name', label: 'Product' },
        { key: 'reason', label: 'Reason' },
        { key: 'quantity', label: 'Qty' },
        { key: 'status', label: 'Status', render: (r) => <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-slate-100 text-slate-700">{r.status}</span> }
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Returned Items</h1>
                    <p className="text-slate-600">Manage product returns and refunds</p>
                </div>
            </div>

            <SearchBar placeholder="Search by Return ID or Customer..." value={query} onChange={setQuery} />

            {loading && <div className="py-10 text-center text-slate-600">Loading returned items...</div>}
            {error && <div className="py-10 text-center text-red-500">{error}</div>}

            {!loading && !error && <DataTable columns={columns} data={filtered} />}
        </div>
    )
}

export default ReturnedItemsPage
