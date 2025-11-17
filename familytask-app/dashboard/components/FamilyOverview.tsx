'use client'

export default function FamilyOverview() {
  const recentFamilies = [
    { id: 1, name: 'The Johnson Family', members: 4, tasksCompleted: 156, status: 'Active' },
    { id: 2, name: 'The Chen Family', members: 3, tasksCompleted: 203, status: 'Active' },
    { id: 3, name: 'The Rodriguez Family', members: 5, tasksCompleted: 98, status: 'Active' },
    { id: 4, name: 'The Smith Family', members: 4, tasksCompleted: 312, status: 'Active' },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Families</h2>
      <div className="space-y-4">
        {recentFamilies.map((family) => (
          <div key={family.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div>
              <h3 className="font-semibold text-gray-800">{family.name}</h3>
              <p className="text-sm text-gray-500">{family.members} members • {family.tasksCompleted} tasks completed</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              {family.status}
            </span>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full py-2 text-primary-600 hover:bg-primary-50 rounded-lg font-medium">
        View All Families →
      </button>
    </div>
  )
}

