import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

export default function Analytics() {
  const [range, setRange] = useState('6months')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [chartType, setChartType] = useState('bar')

  useEffect(() => {
    fetchSalesData(range)
  }, [range])

  const fetchSalesData = async (selectedRange) => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(`/api/analytics/sales?range=${selectedRange}`)
      setData(response.data)
    } catch (err) {
      console.error('Error fetching sales data:', err)
      setError('Failed to load sales data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRangeChange = (e) => {
    setRange(e.target.value)
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3 rounded-lg shadow-lg border border-indigo-500">
          <p className="font-semibold">{payload[0].payload.month}</p>
          <p className="text-indigo-300">
            Sales: ${payload[0].value.toLocaleString()}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Sales Analytics</h1>
      </div>

      {/* Controls Section */}
      <div className="glass rounded-xl p-6 space-y-4">
        {/* Range Selector */}
        <div className="flex items-center gap-6">
          <span className="text-slate-700 font-semibold">Time Period:</span>
          <label className="flex items-center gap-2 cursor-pointer hover:bg-indigo-50 px-3 py-2 rounded-lg transition-colors">
            <input
              type="radio"
              value="6months"
              checked={range === '6months'}
              onChange={handleRangeChange}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-slate-700 font-medium">Last 6 Months</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer hover:bg-indigo-50 px-3 py-2 rounded-lg transition-colors">
            <input
              type="radio"
              value="1year"
              checked={range === '1year'}
              onChange={handleRangeChange}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-slate-700 font-medium">Last 1 Year</span>
          </label>
        </div>

        {/* Chart Type Selector */}
        <div className="flex items-center gap-3 pt-2">
          <span className="text-slate-700 font-semibold">Chart Type:</span>
          <button
            onClick={() => setChartType('bar')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              chartType === 'bar'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Bar Chart
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              chartType === 'line'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Line Chart
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="glass rounded-xl p-12 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-600 font-medium">Loading sales data...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="glass rounded-xl p-6 bg-red-50 border border-red-200">
          <p className="text-red-600 font-medium">{error}</p>
          <button
            onClick={() => fetchSalesData(range)}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Chart Section */}
      {!loading && !error && data.length > 0 && (
        <div className="glass rounded-xl p-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-2">
            Sales Revenue Trend
          </h2>
          <p className="text-slate-600 mb-6">
            {range === '6months' ? 'Last 6 Months' : 'Last 12 Months'} · {data.length} months of data
          </p>
          
          <div className="w-full" style={{ height: '400px' }}>
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart
                  data={data}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="circle"
                  />
                  <Bar
                    dataKey="sales"
                    fill="#3b82f6"
                    name="Sales Revenue"
                    radius={[8, 8, 0, 0]}
                    isAnimationActive={true}
                  />
                </BarChart>
              ) : (
                <LineChart
                  data={data}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="line"
                  />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#3b82f6"
                    name="Sales Revenue"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 5 }}
                    activeDot={{ r: 7 }}
                    isAnimationActive={true}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Stats Footer */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
              <p className="text-slate-600 text-sm font-medium">Total Revenue</p>
              <p className="text-2xl font-bold text-indigo-600 mt-1">
                ${data.reduce((sum, d) => sum + d.sales, 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-slate-600 text-sm font-medium">Average Monthly</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ${(data.reduce((sum, d) => sum + d.sales, 0) / data.length).toLocaleString(undefined, {
                  maximumFractionDigits: 0
                })}
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-slate-600 text-sm font-medium">Peak Month</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">
                ${Math.max(...data.map(d => d.sales)).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* No Data State */}
      {!loading && !error && data.length === 0 && (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-slate-600 font-medium text-lg">No sales data available for this period.</p>
        </div>
      )}
    </div>
  )
}
