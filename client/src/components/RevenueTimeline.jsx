import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

/**
 * RevenueTimeline Component
 * Displays daily/monthly revenue trends using a smooth line chart
 * @param {Array} data - Timeline data with date and revenue fields
 */
const RevenueTimeline = ({ data }) => {
    if (!data || data.length === 0) return null

    return (
        <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth mb-8">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-1">Revenue Timeline</h2>
                <p className="text-sm text-gray-400">Daily revenue trend</p>
            </div>
            <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis 
                            dataKey="date" 
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                        />
                        <YAxis 
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                            label={{ value: 'Revenue ($)', angle: -90, position: 'insideLeft' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                border: '1px solid rgba(79, 70, 229, 0.3)',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            formatter={(value) => `$${parseFloat(value).toFixed(2)}`}
                        />
                        <Legend />
                        {/* Line chart with indigo color, smooth curve, and tooltip enabled */}
                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#4F46E5"
                            strokeWidth={3}
                            dot={{ fill: '#4F46E5', r: 4 }}
                            activeDot={{ r: 6 }}
                            isAnimationActive={true}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default RevenueTimeline
