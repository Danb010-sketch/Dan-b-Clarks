'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import DashboardStats from '@/components/DashboardStats'
import TaskAnalytics from '@/components/TaskAnalytics'
import FamilyOverview from '@/components/FamilyOverview'
import SchoolDeployment from '@/components/SchoolDeployment'

export default function Dashboard() {
  const [activeView, setActiveView] = useState('overview')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          {activeView === 'overview' && (
            <div className="space-y-6">
              <DashboardStats />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TaskAnalytics />
                <FamilyOverview />
              </div>
            </div>
          )}
          {activeView === 'schools' && <SchoolDeployment />}
          {activeView === 'analytics' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Advanced Analytics</h2>
              <p className="text-gray-600">Detailed analytics and reporting features coming soon.</p>
            </div>
          )}
          {activeView === 'settings' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4">Settings</h2>
              <p className="text-gray-600">Application settings and configuration.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

