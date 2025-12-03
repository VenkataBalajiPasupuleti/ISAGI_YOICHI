const Header = ({ onRefresh }) => {
    return (
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-6 border-b border-slate-200/50">
            <div className="flex-1 mb-4 sm:mb-0">
                <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-1">Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome back, Alex! Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                {/* Search Bar */}
                <div className="hidden lg:flex items-center gap-2 bg-white border border-slate-200/50 rounded-lg px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-blue-500/30 transition-all duration-300 shadow-sm">
                    <span className="material-icons text-slate-400 text-xl">search</span>
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="flex-1 bg-transparent border-none outline-none text-slate-900 placeholder-slate-500 text-sm"
                    />
                </div>

                {/* Action Buttons */}
                <button
                    onClick={onRefresh}
                    title="Refresh"
                    className="p-2 rounded-lg bg-white border border-slate-200/50 text-slate-600 hover:text-blue-600 hover:border-blue-200/50 transition-all duration-300 shadow-sm hover:shadow-md group"
                >
                    <span className="material-icons group-hover:rotate-180 transition-transform duration-500">
                        refresh
                    </span>
                </button>

                <button
                    title="Notifications"
                    className="p-2 rounded-lg bg-white border border-slate-200/50 text-slate-600 hover:text-blue-600 hover:border-blue-200/50 transition-all duration-300 shadow-sm hover:shadow-md relative group"
                >
                    <span className="material-icons">
                        notifications
                    </span>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>

                <button
                    title="Settings"
                    className="p-2 rounded-lg bg-white border border-slate-200/50 text-slate-600 hover:text-blue-600 hover:border-blue-200/50 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                    <span className="material-icons">
                        settings
                    </span>
                </button>
            </div>
        </header>
    )
}

export default Header
