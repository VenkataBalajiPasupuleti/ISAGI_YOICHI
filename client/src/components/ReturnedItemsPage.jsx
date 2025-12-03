import React from 'react'

const ReturnedItemsPage = () => {
    const returns = [
        { id: 'RET-001', orderID: 'ORD-001', customer: 'John Smith', product: 'Wireless Headphones', reason: 'Defective', quantity: 1, date: 'Nov 30, 2024', status: 'Approved' },
        { id: 'RET-002', orderID: 'ORD-003', customer: 'Michael Chen', product: 'Laptop Stand', reason: 'Wrong Item', quantity: 1, date: 'Nov 28, 2024', status: 'Processed' },
        { id: 'RET-003', orderID: 'ORD-005', customer: 'David Kim', product: 'Webcam 1080p', reason: 'Not as Described', quantity: 1, date: 'Nov 26, 2024', status: 'Refunded' },
        { id: 'RET-004', orderID: 'ORD-002', customer: 'Sarah Johnson', product: 'USB-C Cable', reason: 'Changed Mind', quantity: 2, date: 'Nov 25, 2024', status: 'Pending' },
        { id: 'RET-005', orderID: 'ORD-004', customer: 'Emily Rodriguez', product: 'Mechanical Keyboard', reason: 'Damaged', quantity: 1, date: 'Nov 24, 2024', status: 'Approved' },
        { id: 'RET-006', orderID: 'ORD-006', customer: 'Lisa Wang', product: 'Monitor Mount', reason: 'Missing Parts', quantity: 2, date: 'Nov 23, 2024', status: 'Rejected' },
    ]

    const getStatusColor = (status) => {
        switch (status) {
            case 'Approved':
                return 'bg-green-100 text-green-800'
            case 'Processed':
                return 'bg-blue-100 text-blue-800'
            case 'Refunded':
                return 'bg-purple-100 text-purple-800'
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800'
            case 'Rejected':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Returned Items</h1>
                <p className="text-slate-600">Manage product returns and refunds</p>
            </div>

            {/* Returns Table */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Return ID</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Order ID</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Customer</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Product</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Reason</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Qty</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {returns.map((item) => (
                                <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-indigo-600">{item.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{item.orderID}</td>
                                    <td className="px-6 py-4 text-sm text-slate-900">{item.customer}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.product}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.reason}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.quantity}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{item.date}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700 font-medium mb-1">Total Returns</p>
                    <p className="text-2xl font-bold text-blue-900">{returns.length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-700 font-medium mb-1">Pending</p>
                    <p className="text-2xl font-bold text-yellow-900">{returns.filter(r => r.status === 'Pending').length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 font-medium mb-1">Approved</p>
                    <p className="text-2xl font-bold text-green-900">{returns.filter(r => r.status === 'Approved').length}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                    <p className="text-sm text-purple-700 font-medium mb-1">Refunded</p>
                    <p className="text-2xl font-bold text-purple-900">{returns.filter(r => r.status === 'Refunded').length}</p>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                    <p className="text-sm text-red-700 font-medium mb-1">Rejected</p>
                    <p className="text-2xl font-bold text-red-900">{returns.filter(r => r.status === 'Rejected').length}</p>
                </div>
            </div>
        </div>
    )
}

export default ReturnedItemsPage
