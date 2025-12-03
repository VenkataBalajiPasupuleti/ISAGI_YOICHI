import React from 'react'

const CustomersPage = () => {
    const customers = [
        { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1 (555) 123-4567', country: 'USA', joinDate: 'Jan 15, 2024', status: 'Active' },
        { id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 234-5678', country: 'Canada', joinDate: 'Feb 20, 2024', status: 'Active' },
        { id: 3, name: 'Michael Chen', email: 'm.chen@email.com', phone: '+1 (555) 345-6789', country: 'USA', joinDate: 'Mar 10, 2024', status: 'Inactive' },
        { id: 4, name: 'Emily Rodriguez', email: 'emily.r@email.com', phone: '+1 (555) 456-7890', country: 'Mexico', joinDate: 'Apr 05, 2024', status: 'Active' },
        { id: 5, name: 'David Kim', email: 'david.kim@email.com', phone: '+1 (555) 567-8901', country: 'USA', joinDate: 'May 12, 2024', status: 'Active' },
        { id: 6, name: 'Lisa Wang', email: 'lisa.wang@email.com', phone: '+1 (555) 678-9012', country: 'Canada', joinDate: 'Jun 08, 2024', status: 'Active' },
    ]

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active':
                return 'bg-green-100 text-green-800'
            case 'Inactive':
                return 'bg-gray-100 text-gray-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Customers</h1>
                <p className="text-slate-600">View and manage customer information</p>
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Name</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Email</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Phone</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Country</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Join Date</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((customer) => (
                                <tr key={customer.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{customer.name}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{customer.email}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{customer.phone}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{customer.country}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{customer.joinDate}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(customer.status)}`}>
                                            {customer.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700 font-medium mb-1">Total Customers</p>
                    <p className="text-2xl font-bold text-blue-900">{customers.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 font-medium mb-1">Active</p>
                    <p className="text-2xl font-bold text-green-900">{customers.filter(c => c.status === 'Active').length}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                    <p className="text-sm text-purple-700 font-medium mb-1">Inactive</p>
                    <p className="text-2xl font-bold text-purple-900">{customers.filter(c => c.status === 'Inactive').length}</p>
                </div>
            </div>
        </div>
    )
}

export default CustomersPage
