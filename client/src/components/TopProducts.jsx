import { Link } from 'react-router-dom'

const TopProducts = ({ products }) => {
    if (!products || products.length === 0) {
        return (
            <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Top Products</h2>
                <div className="text-center py-8 text-gray-400">No products found</div>
            </div>
        )
    }

    return (
        <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Top Products</h2>
                <Link to="/dashboard/products" className="text-sm text-blue-400 hover:text-blue-300 transition-smooth">
                    View all
                </Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-white/10">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Product</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Category</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Sales</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Revenue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-smooth">
                                <td className="py-3 px-4 text-sm font-semibold text-white">{product.name}</td>
                                <td className="py-3 px-4 text-sm text-gray-300">{product.category}</td>
                                <td className="py-3 px-4 text-sm text-gray-400">{product.sales} sales</td>
                                <td className="py-3 px-4 text-sm font-bold text-emerald-400">
                                    ${product.revenue.toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TopProducts
