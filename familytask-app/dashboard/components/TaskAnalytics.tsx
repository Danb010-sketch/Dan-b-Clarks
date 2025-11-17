'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function TaskAnalytics() {
  const data = [
    { name: 'Mon', completed: 1200, pending: 800 },
    { name: 'Tue', completed: 1900, pending: 600 },
    { name: 'Wed', completed: 3000, pending: 400 },
    { name: 'Thu', completed: 2780, pending: 500 },
    { name: 'Fri', completed: 1890, pending: 700 },
    { name: 'Sat', completed: 2390, pending: 300 },
    { name: 'Sun', completed: 3490, pending: 200 },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Task Completion Trends</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={2} />
          <Line type="monotone" dataKey="pending" stroke="#ef4444" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

