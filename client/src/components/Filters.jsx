import { useState } from 'react'

const Filters = ({ onApplyFilters }) => {
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [category, setCategory] = useState('')

    const handleApply = () => {
        const filters = {}
        if (startDate) filters.startDate = startDate
        if (endDate) filters.endDate = endDate
        if (category) filters.category = category

        onApplyFilters(filters)
    }

    const handleReset = () => {
        setStartDate('')
        setEndDate('')
        setCategory('')
        onApplyFilters({})
    }

    return (
        <div className="glass rounded-xl p-6 mb-8 flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
                <label className="block text-sm font-medium text-gray-400 mb-2">Start Date</label>
                <input
                    type="date"
                    className="w-full glass rounded-lg px-4 py-2.5 text-white border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-smooth"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />
            </div>
            <div className="flex-1 min-w-[200px]">
                <label className="block text-sm font-medium text-gray-400 mb-2">End Date</label>
                <input
                    type="date"
                    className="w-full glass rounded-lg px-4 py-2.5 text-white border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-smooth"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />
            </div>
            <div className="flex-1 min-w-[200px]">
                <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                <select
                    className="w-full glass rounded-lg px-4 py-2.5 text-white border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none transition-smooth cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="" className="bg-slate-800">All Categories</option>
                    <option value="Electronics" className="bg-slate-800">Electronics</option>
                    <option value="Clothing" className="bg-slate-800">Clothing</option>
                    <option value="Books" className="bg-slate-800">Books</option>
                </select>
            </div>
            <button
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-smooth shadow-lg hover:shadow-xl"
                onClick={handleApply}
            >
                Apply Filters
            </button>
            <button
                className="px-6 py-2.5 glass text-gray-300 font-medium rounded-lg hover:bg-white/10 transition-smooth border border-white/10"
                onClick={handleReset}
            >
                Reset
            </button>
        </div>
    )
}

export default Filters
