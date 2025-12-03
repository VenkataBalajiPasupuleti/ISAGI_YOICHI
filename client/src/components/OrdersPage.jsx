import React from 'react'

const OrdersPage = () => {
    const orders = [
        { id: 'ORD-001', customer: 'John Smith', product: 'Wireless Headphones', quantity: 2, total: '$179.98', date: 'Dec 01, 2024', status: 'Delivered' },
        { id: 'ORD-002', customer: 'Sarah Johnson', product: 'USB-C Cable', quantity: 5, total: '$64.95', date: 'Nov 30, 2024', status: 'Delivered' },
        { id: 'ORD-003', customer: 'Michael Chen', product: 'Laptop Stand', quantity: 1, total: '$34.99', date: 'Nov 29, 2024', status: 'In Transit' },
        { id: 'ORD-004', customer: 'Emily Rodriguez', product: 'Mechanical Keyboard', quantity: 3, total: '$389.97', date: 'Nov 28, 2024', status: 'Processing' },
        { id: 'ORD-005', customer: 'David Kim', product: 'Webcam 1080p', quantity: 1, total: '$59.99', date: 'Nov 27, 2024', status: 'Delivered' },
        { id: 'ORD-006', customer: 'Lisa Wang', product: 'Monitor Mount', quantity: 4, total: '$99.96', date: 'Nov 26, 2024', status: 'Cancelled' },
    ]

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered':
                return 'bg-green-100 text-green-800'
            case 'In Transit':
                return 'bg-blue-100 text-blue-800'
            case 'Processing':
                return 'bg-yellow-100 text-yellow-800'
            case 'Cancelled':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Orders</h1>
                <p className="text-slate-600">Track and manage all customer orders</p>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Order ID</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Customer</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Product</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Quantity</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Total</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-indigo-600">{order.id}</td>
                                    <td className="px-6 py-4 text-sm text-slate-900">{order.customer}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{order.product}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{order.quantity}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">{order.total}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{order.date}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700 font-medium mb-1">Total Orders</p>
                    <p className="text-2xl font-bold text-blue-900">{orders.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 font-medium mb-1">Delivered</p>
                    <p className="text-2xl font-bold text-green-900">{orders.filter(o => o.status === 'Delivered').length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-700 font-medium mb-1">Processing</p>
                    <p className="text-2xl font-bold text-yellow-900">{orders.filter(o => o.status === 'Processing' || o.status === 'In Transit').length}</p>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                    <p className="text-sm text-red-700 font-medium mb-1">Cancelled</p>
                    <p className="text-2xl font-bold text-red-900">{orders.filter(o => o.status === 'Cancelled').length}</p>
                </div>
            </div>
        </div>
    )
}

export default OrdersPage
