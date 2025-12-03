import React from 'react'

const ProductsPage = () => {
    const products = [
        { id: 1, name: 'Wireless Headphones', sku: 'WH-001', category: 'Electronics', price: '$89.99', stock: 150, status: 'In Stock' },
        { id: 2, name: 'USB-C Cable', sku: 'USB-002', category: 'Accessories', price: '$12.99', stock: 500, status: 'In Stock' },
        { id: 3, name: 'Laptop Stand', sku: 'LS-003', category: 'Office', price: '$34.99', stock: 45, status: 'Low Stock' },
        { id: 4, name: 'Mechanical Keyboard', sku: 'MK-004', category: 'Electronics', price: '$129.99', stock: 78, status: 'In Stock' },
        { id: 5, name: 'Monitor Mount', sku: 'MM-005', category: 'Office', price: '$24.99', stock: 0, status: 'Out of Stock' },
        { id: 6, name: 'Webcam 1080p', sku: 'WC-006', category: 'Electronics', price: '$59.99', stock: 92, status: 'In Stock' },
    ]

    const getStatusColor = (status) => {
        switch (status) {
            case 'In Stock':
                return 'bg-green-100 text-green-800'
            case 'Low Stock':
                return 'bg-yellow-100 text-yellow-800'
            case 'Out of Stock':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Products</h1>
                <p className="text-slate-600">Manage and view all products in your inventory</p>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Product Name</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">SKU</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Category</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Price</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Stock</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{product.name}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{product.sku}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">{product.price}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{product.stock}</td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(product.status)}`}>
                                            {product.status}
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
                    <p className="text-sm text-blue-700 font-medium mb-1">Total Products</p>
                    <p className="text-2xl font-bold text-blue-900">{products.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 font-medium mb-1">In Stock</p>
                    <p className="text-2xl font-bold text-green-900">{products.filter(p => p.status === 'In Stock').length}</p>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                    <p className="text-sm text-red-700 font-medium mb-1">Out of Stock</p>
                    <p className="text-2xl font-bold text-red-900">{products.filter(p => p.status === 'Out of Stock').length}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductsPage
