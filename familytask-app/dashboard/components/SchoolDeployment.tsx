'use client'

export default function SchoolDeployment() {
  const schools = [
    {
      id: 1,
      name: 'Lincoln Elementary School',
      district: 'Springfield School District',
      students: 1234,
      engagement: 87,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Washington Middle School',
      district: 'Springfield School District',
      students: 856,
      engagement: 92,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Roosevelt High School',
      district: 'Springfield School District',
      students: 2100,
      engagement: 78,
      status: 'Active',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">School Deployments</h2>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 font-medium">
            + Add School
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Schools</p>
            <p className="text-2xl font-bold text-gray-800">234</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-2xl font-bold text-gray-800">45,678</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Avg. Engagement</p>
            <p className="text-2xl font-bold text-gray-800">85.7%</p>
          </div>
        </div>
        <div className="space-y-4">
          {schools.map((school) => (
            <div key={school.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{school.name}</h3>
                  <p className="text-sm text-gray-500">{school.district}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {school.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Students</p>
                  <p className="text-xl font-semibold text-gray-800">{school.students.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Engagement Rate</p>
                  <p className="text-xl font-semibold text-gray-800">{school.engagement}%</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg font-medium">
                  View Dashboard
                </button>
                <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                  Export Data
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

