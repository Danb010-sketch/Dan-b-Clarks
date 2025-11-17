'use client'

export default function DashboardStats() {
  const stats = [
    {
      label: 'Total Families',
      value: '12,456',
      change: '+12.5%',
      icon: '👨‍👩‍👧‍👦',
      color: 'bg-blue-500',
    },
    {
      label: 'Active Users',
      value: '45,678',
      change: '+8.2%',
      icon: '👥',
      color: 'bg-green-500',
    },
    {
      label: 'Tasks Completed',
      value: '1,234,567',
      change: '+23.1%',
      icon: '✅',
      color: 'bg-purple-500',
    },
    {
      label: 'School Deployments',
      value: '234',
      change: '+5.3%',
      icon: '🏫',
      color: 'bg-orange-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl`}>
              {stat.icon}
            </div>
            <span className="text-sm font-semibold text-green-600">{stat.change}</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
          <p className="text-sm text-gray-500">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}

