import { Link } from 'react-router-dom'

const RecentOrders = ({ orders }) => {
    if (!orders || orders.length === 0) {
        return (
            <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Recent Orders</h2>
                <div className="text-center py-8 text-gray-400">No orders found</div>
            </div>
        )
    }

    const getStatusColor = (status) => {
        const colors = {
            completed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            pending: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
            processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            cancelled: 'bg-red-500/20 text-red-400 border-red-500/30'
        }
        return colors[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }

    return (
        <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Recent Orders</h2>
                <Link to="/dashboard/orders" className="text-sm text-blue-400 hover:text-blue-300 transition-smooth">
                    View all
                </Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Order ID</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Customer</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Product</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Amount</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-smooth">
                                <td className="py-3 px-4">
                                    <span className="text-sm font-mono text-blue-400">#{order.id}</span>
                                </td>
                                <td className="py-3 px-4 text-sm text-white">{order.customer}</td>
                                <td className="py-3 px-4 text-sm text-gray-300">{order.products}</td>
                                <td className="py-3 px-4 text-sm font-semibold text-white">
                                    ${order.amount.toLocaleString()}
                                </td>
                                <td className="py-3 px-4">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-sm text-gray-400">{order.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default RecentOrders
