'use client'

import { useState } from 'react'
import { FaUserTie, FaSchool, FaFileAlt, FaUsers, FaCalendarAlt, FaChartLine, FaEnvelope, FaBell } from 'react-icons/fa'
import ManagersInfo from './ManagersInfo'
import SchoolsInfo from './SchoolsInfo'
import Reports from './Reports'
import ManagerTracking from './ManagerTracking'
import SubmissionTables from './SubmissionTables'
import Productivity from './Productivity'
import EmailSystem from './EmailSystem'
import Appointments from './Appointments'

interface DashboardProps {
  username: string
}

type Section = 'home' | 'managers' | 'schools' | 'reports' | 'tracking' | 'submissions' | 'productivity' | 'email' | 'appointments'

export default function Dashboard({ username }: DashboardProps) {
  const [activeSection, setActiveSection] = useState<Section>('home')

  const menuItems = [
    { id: 'managers' as Section, label: 'معلومات المديرين', icon: FaUserTie, color: 'bg-blue-500' },
    { id: 'schools' as Section, label: 'معلومات الابتدائيات', icon: FaSchool, color: 'bg-green-500' },
    { id: 'reports' as Section, label: 'تقارير المفتشية', icon: FaFileAlt, color: 'bg-purple-500' },
    { id: 'tracking' as Section, label: 'متابعة المدراء', icon: FaUsers, color: 'bg-orange-500' },
    { id: 'submissions' as Section, label: 'جداول الإرسال', icon: FaCalendarAlt, color: 'bg-pink-500' },
    { id: 'productivity' as Section, label: 'حساب المردودية', icon: FaChartLine, color: 'bg-indigo-500' },
    { id: 'email' as Section, label: 'إرسال رسائل Gmail', icon: FaEnvelope, color: 'bg-red-500' },
    { id: 'appointments' as Section, label: 'المواعيد والاجتماعات', icon: FaBell, color: 'bg-yellow-500' },
  ]

  const renderSection = () => {
    switch (activeSection) {
      case 'managers':
        return <ManagersInfo />
      case 'schools':
        return <SchoolsInfo />
      case 'reports':
        return <Reports />
      case 'tracking':
        return <ManagerTracking />
      case 'submissions':
        return <SubmissionTables />
      case 'productivity':
        return <Productivity />
      case 'email':
        return <EmailSystem />
      case 'appointments':
        return <Appointments />
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">مرحباً بك في نظام المفتش</h2>
            <p className="text-gray-600 text-lg">اختر أحد الأقسام من الأزرار أعلاه للبدء</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-effect rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-primary">نظام المفتش</h1>
            <div className="text-right">
              <p className="text-gray-600">مرحباً،</p>
              <p className="text-xl font-semibold text-primary">{username}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`card-hover glass-effect rounded-xl p-6 text-center transition-all ${
                activeSection === item.id ? 'ring-4 ring-primary' : ''
              }`}
            >
              <div className={`${item.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <item.icon className="text-white text-2xl" />
              </div>
              <p className="text-gray-800 font-semibold">{item.label}</p>
            </button>
          ))}
        </div>

        <div className="glass-effect rounded-2xl shadow-2xl p-6 min-h-[400px]">
          {renderSection()}
        </div>
      </div>
    </div>
  )
}
