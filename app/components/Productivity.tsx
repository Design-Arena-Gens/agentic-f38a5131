'use client'

import { useState } from 'react'
import { FaCalculator, FaChartBar } from 'react-icons/fa'

interface ProductivityData {
  managerName: string
  tasksCompleted: number
  totalTasks: number
  visitsDone: number
  reportsSubmitted: number
  month: string
}

export default function Productivity() {
  const [data, setData] = useState<ProductivityData[]>([
    {
      managerName: 'أحمد محمد',
      tasksCompleted: 18,
      totalTasks: 20,
      visitsDone: 5,
      reportsSubmitted: 4,
      month: '2024-01'
    },
    {
      managerName: 'فاطمة علي',
      tasksCompleted: 22,
      totalTasks: 25,
      visitsDone: 6,
      reportsSubmitted: 5,
      month: '2024-01'
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    managerName: '',
    tasksCompleted: 0,
    totalTasks: 0,
    visitsDone: 0,
    reportsSubmitted: 0,
    month: ''
  })

  const calculateProductivity = (tasksCompleted: number, totalTasks: number): number => {
    if (totalTasks === 0) return 0
    return Math.round((tasksCompleted / totalTasks) * 100)
  }

  const calculateOverallScore = (item: ProductivityData): number => {
    const taskScore = calculateProductivity(item.tasksCompleted, item.totalTasks)
    const visitScore = item.visitsDone * 10
    const reportScore = item.reportsSubmitted * 15
    return Math.round((taskScore + visitScore + reportScore) / 3)
  }

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-blue-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setData([...data, formData])
    setFormData({
      managerName: '',
      tasksCompleted: 0,
      totalTasks: 0,
      visitsDone: 0,
      reportsSubmitted: 0,
      month: ''
    })
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">حساب المردودية</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaCalculator /> إضافة بيانات
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="اسم المدير"
              value={formData.managerName}
              onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="month"
              value={formData.month}
              onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="المهام المنجزة"
              value={formData.tasksCompleted}
              onChange={(e) => setFormData({ ...formData, tasksCompleted: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="إجمالي المهام"
              value={formData.totalTasks}
              onChange={(e) => setFormData({ ...formData, totalTasks: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="عدد الزيارات"
              value={formData.visitsDone}
              onChange={(e) => setFormData({ ...formData, visitsDone: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="التقارير المقدمة"
              value={formData.reportsSubmitted}
              onChange={(e) => setFormData({ ...formData, reportsSubmitted: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-4">
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
              حفظ
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setFormData({
                  managerName: '',
                  tasksCompleted: 0,
                  totalTasks: 0,
                  visitsDone: 0,
                  reportsSubmitted: 0,
                  month: ''
                })
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, index) => {
          const taskProductivity = calculateProductivity(item.tasksCompleted, item.totalTasks)
          const overallScore = calculateOverallScore(item)

          return (
            <div key={index} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FaChartBar className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.managerName}</h3>
                  <p className="text-sm text-gray-600">{item.month}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">نسبة إنجاز المهام:</span>
                  <span className={`font-bold ${getScoreColor(taskProductivity)}`}>{taskProductivity}%</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${taskProductivity}%` }}
                  />
                </div>

                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">المهام المنجزة:</span>
                    <span className="font-semibold">{item.tasksCompleted} / {item.totalTasks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الزيارات:</span>
                    <span className="font-semibold">{item.visitsDone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">التقارير:</span>
                    <span className="font-semibold">{item.reportsSubmitted}</span>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-semibold">المردودية الإجمالية:</span>
                    <span className={`text-2xl font-bold ${getScoreColor(overallScore)}`}>{overallScore}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
