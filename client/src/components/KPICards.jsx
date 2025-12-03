const KPICards = ({ kpis }) => {
    if (!kpis) return null

    const cards = [
        {
            title: 'Total Revenue',
            value: `$${kpis.revenue.value.toLocaleString()}`,
            change: kpis.revenue.change,
            trend: kpis.revenue.trend,
            icon: 'payments',
            iconClass: 'text-emerald-500',
            bgClass: 'bg-emerald-50'
        },
        {
            title: 'Active Users',
            value: kpis.users.value.toLocaleString(),
            change: kpis.users.change,
            trend: kpis.users.trend,
            icon: 'group',
            iconClass: 'text-blue-500',
            bgClass: 'bg-blue-50'
        },
        {
            title: 'Total Orders',
            value: kpis.orders.value.toLocaleString(),
            change: kpis.orders.change,
            trend: kpis.orders.trend,
            icon: 'shopping_cart',
            iconClass: 'text-purple-500',
            bgClass: 'bg-purple-50'
        },
        {
            title: 'Page Views',
            value: kpis.pageViews.value.toLocaleString(),
            change: kpis.pageViews.change,
            trend: kpis.pageViews.trend,
            icon: 'visibility',
            iconClass: 'text-cyan-500',
            bgClass: 'bg-cyan-50'
        }
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
                >
                    <div className="flex items-start justify-between mb-6 gap-4">
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-slate-500 mb-2 font-medium">{card.title}</p>
                            <h3 className="text-2xl font-bold text-slate-900 break-words">{card.value}</h3>
                        </div>
                        <div className={`${card.bgClass} ${card.iconClass} rounded-lg p-3 group-hover:scale-110 transition-all duration-200 flex items-center justify-center flex-shrink-0`}>
                            <span className="material-icons text-2xl">{card.icon}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                        <span className={`flex items-center text-sm font-semibold gap-1 ${card.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                            }`}>
                            <span className="material-icons text-sm">
                                {card.trend === 'up' ? 'trending_up' : 'trending_down'}
                            </span>
                            {Math.abs(card.change)}%
                        </span>
                        <span className="text-sm text-slate-500">vs last month</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default KPICards
