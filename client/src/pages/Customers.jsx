import React, { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import SearchBar from '../components/SearchBar'
import DataTable from '../components/DataTable'

const Customers = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [query, setQuery] = useState('')

    useEffect(() => {
        let canceled = false
        setLoading(true)
        axios.get('/api/customers')
            .then((res) => {
                if (!canceled) setData(res.data)
            })
            .catch((err) => {
                console.error(err)
                if (!canceled) setError('Failed to load customers')
            })
            .finally(() => !canceled && setLoading(false))

        return () => { canceled = true }
    }, [])

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return data
        return data.filter(c => (c.name || '').toLowerCase().includes(q))
    }, [data, query])

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'city', label: 'City' },
        { key: 'country', label: 'Country' }
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
                    <p className="text-slate-600">Manage and view all customers</p>
                </div>
            </div>

            <SearchBar placeholder="Search customers by name..." value={query} onChange={setQuery} />

            {loading && <div className="py-10 text-center text-slate-600">Loading customers...</div>}
            {error && <div className="py-10 text-center text-red-500">{error}</div>}

            {!loading && !error && <DataTable columns={columns} data={filtered} />}
        </div>
    )
}

export default Customers
