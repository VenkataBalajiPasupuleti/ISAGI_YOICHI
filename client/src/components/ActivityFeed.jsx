const getActivityIcon = (type) => {
    const icons = {
        user: 'person',
        order: 'shopping_cart',
        payment: 'credit_card',
        system: 'settings',
        inventory: 'inventory_2'
    }
    return icons[type] || 'description'
}

const getActivityTitle = (type) => {
    const titles = {
        user: 'New user registered',
        order: 'New order received',
        payment: 'Payment processed',
        system: 'System update',
        inventory: 'Low stock alert'
    }
    return titles[type] || 'Activity'
}

const getIconColor = (type) => {
    const colors = {
        user: 'text-blue-400 bg-blue-500/20',
        order: 'text-purple-400 bg-purple-500/20',
        payment: 'text-emerald-400 bg-emerald-500/20',
        system: 'text-orange-400 bg-orange-500/20',
        inventory: 'text-cyan-400 bg-cyan-500/20'
    }
    return colors[type] || 'text-gray-400 bg-gray-500/20'
}

const ActivityFeed = ({ activities }) => {
    if (!activities || activities.length === 0) {
        return (
            <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Activity Feed</h2>
                <div className="text-center py-8 text-gray-400">No recent activities</div>
            </div>
        )
    }

    return (
        <div className="glass rounded-xl p-6 hover:bg-white/10 transition-smooth">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Activity Feed</h2>
                <a href="#" className="text-sm text-blue-400 hover:text-blue-300 transition-smooth">
                    View all
                </a>
            </div>
            <div className="space-y-4">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-smooth">
                        <div className={`${getIconColor(activity.type)} rounded-lg p-2.5 flex-shrink-0`}>
                            <span className="material-icons text-xl">{getActivityIcon(activity.type)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-white mb-1">{getActivityTitle(activity.type)}</div>
                            <div className="text-sm text-gray-400 mb-1">{activity.description}</div>
                            <div className="text-xs text-gray-500">{activity.timeAgo}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ActivityFeed
