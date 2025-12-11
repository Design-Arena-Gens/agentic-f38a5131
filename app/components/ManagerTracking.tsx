'use client'

import { useState } from 'react'

interface Tracking {
  id: number
  managerName: string
  school: string
  lastVisit: string
  nextVisit: string
  performance: string
  notes: string
}

export default function ManagerTracking() {
  const [trackings, setTrackings] = useState<Tracking[]>([
    {
      id: 1,
      managerName: 'أحمد محمد',
      school: 'ابتدائية النور',
      lastVisit: '2024-01-10',
      nextVisit: '2024-02-10',
      performance: 'ممتاز',
      notes: 'أداء جيد، يحتاج إلى تحسين في التواصل'
    },
    {
      id: 2,
      managerName: 'فاطمة علي',
      school: 'ابتدائية الأمل',
      lastVisit: '2024-01-15',
      nextVisit: '2024-02-15',
      performance: 'جيد',
      notes: 'تطوير مستمر في الأداء'
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    managerName: '',
    school: '',
    lastVisit: '',
    nextVisit: '',
    performance: '',
    notes: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTrackings([...trackings, { ...formData, id: Date.now() }])
    setFormData({ managerName: '', school: '', lastVisit: '', nextVisit: '', performance: '', notes: '' })
    setShowForm(false)
  }

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'ممتاز': return 'text-green-600'
      case 'جيد': return 'text-blue-600'
      case 'مقبول': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">متابعة المدراء</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition"
        >
          إضافة متابعة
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
              type="text"
              placeholder="المدرسة"
              value={formData.school}
              onChange={(e) => setFormData({ ...formData, school: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="date"
              placeholder="آخر زيارة"
              value={formData.lastVisit}
              onChange={(e) => setFormData({ ...formData, lastVisit: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="date"
              placeholder="الزيارة القادمة"
              value={formData.nextVisit}
              onChange={(e) => setFormData({ ...formData, nextVisit: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              value={formData.performance}
              onChange={(e) => setFormData({ ...formData, performance: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">تقييم الأداء</option>
              <option value="ممتاز">ممتاز</option>
              <option value="جيد">جيد</option>
              <option value="مقبول">مقبول</option>
              <option value="ضعيف">ضعيف</option>
            </select>
          </div>
          <textarea
            placeholder="ملاحظات"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={4}
            required
          />
          <div className="flex gap-4">
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
              حفظ
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setFormData({ managerName: '', school: '', lastVisit: '', nextVisit: '', performance: '', notes: '' })
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trackings.map((tracking) => (
          <div key={tracking.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold">{tracking.managerName}</h3>
                <p className="text-gray-600">{tracking.school}</p>
              </div>
              <span className={`font-bold ${getPerformanceColor(tracking.performance)}`}>
                {tracking.performance}
              </span>
            </div>
            <div className="space-y-2 mb-4 text-gray-700">
              <p><strong>آخر زيارة:</strong> {tracking.lastVisit}</p>
              <p><strong>الزيارة القادمة:</strong> {tracking.nextVisit}</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700"><strong>ملاحظات:</strong> {tracking.notes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
