import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import RevenueTimeline from './RevenueTimeline'

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444']

const Charts = ({ revenueData, categoryData, timelineData }) => {
    if (!revenueData || !categoryData) return null

    return (
        <>
            {/* Revenue Timeline Line Chart */}
            {timelineData && <RevenueTimeline data={timelineData} />}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-white mb-1">Revenue Overview</h2>
                    <p className="text-sm text-gray-400">Monthly revenue and expenses</p>
                </div>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="month" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Legend />
                            <Bar dataKey="revenue" fill="#6366f1" radius={[8, 8, 0, 0]} />
                            <Bar dataKey="expenses" fill="#94a3b8" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-white mb-1">Sales by Category</h2>
                    <p className="text-sm text-gray-400">Product distribution</p>
                </div>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                                label={({ category, percentage }) => `${category} ${percentage}%`}
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
            </div>
            </>
    )
}

export default Charts
