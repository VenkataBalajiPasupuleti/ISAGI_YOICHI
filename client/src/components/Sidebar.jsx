import { FiHome, FiBox, FiUsers, FiShoppingBag, FiRotateCcw, FiBarChart2, FiFileText, FiSettings } from 'react-icons/fi'

const Sidebar = ({ activePage, setActivePage }) => {
    const navItems = [
        { id: 'dashboard', name: 'Dashboard', icon: FiHome },
        { id: 'products', name: 'Products', icon: FiBox },
        { id: 'customers', name: 'Customers', icon: FiUsers },
        { id: 'orders', name: 'Orders', icon: FiShoppingBag },
        { id: 'returned-items', name: 'Returned Items', icon: FiRotateCcw },
        { id: 'analytics', name: 'Analytics', icon: FiBarChart2 },
        { id: 'reports', name: 'Reports', icon: FiFileText },
        { id: 'settings', name: 'Settings', icon: FiSettings },
    ]

    return (
        /* Collapsible sidebar: hidden on small screens, fixed on md+ */
        <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[260px] bg-white/70 backdrop-blur-lg border-r border-slate-200/50 flex-col z-50">
            {/* Logo Header */}
            <div className="flex items-center gap-3 p-6 border-b border-slate-200/30">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    GEN
                </div>
                <span className="text-lg font-semibold text-slate-900">GEN_IQ</span>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 overflow-y-auto py-6 px-4">
                <ul className="space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activePage === item.id
                        return (
                            <li key={item.id}>
                                <button
                                    onClick={() => setActivePage(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                                        isActive
                                            ? 'bg-indigo-100 text-indigo-600 shadow-sm'
                                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                    }`}
                                >
                                    <Icon className="text-xl flex-shrink-0" />
                                    <span className="flex-1 font-medium text-left">{item.name}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar
