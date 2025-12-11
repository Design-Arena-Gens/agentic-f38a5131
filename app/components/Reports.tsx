'use client'

import { useState } from 'react'
import { FaPlus, FaEye, FaDownload } from 'react-icons/fa'

interface Report {
  id: number
  title: string
  date: string
  type: string
  status: string
  content: string
}

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([
    { id: 1, title: 'تقرير الزيارة الأولى', date: '2024-01-15', type: 'زيارة ميدانية', status: 'مكتمل', content: 'تفاصيل التقرير...' },
    { id: 2, title: 'تقرير الأداء الشهري', date: '2024-01-20', type: 'أداء', status: 'قيد المراجعة', content: 'تفاصيل التقرير...' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [viewingReport, setViewingReport] = useState<Report | null>(null)
  const [formData, setFormData] = useState({ title: '', date: '', type: '', status: '', content: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setReports([...reports, { ...formData, id: Date.now() }])
    setFormData({ title: '', date: '', type: '', status: '', content: '' })
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">تقارير المفتشية</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaPlus /> إضافة تقرير
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <input
            type="text"
            placeholder="عنوان التقرير"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">نوع التقرير</option>
              <option value="زيارة ميدانية">زيارة ميدانية</option>
              <option value="أداء">أداء</option>
              <option value="إداري">إداري</option>
              <option value="تعليمي">تعليمي</option>
            </select>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">الحالة</option>
              <option value="مكتمل">مكتمل</option>
              <option value="قيد المراجعة">قيد المراجعة</option>
              <option value="مسودة">مسودة</option>
            </select>
          </div>
          <textarea
            placeholder="محتوى التقرير"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={6}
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
                setFormData({ title: '', date: '', type: '', status: '', content: '' })
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      {viewingReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-4">{viewingReport.title}</h3>
            <div className="space-y-2 mb-4">
              <p><strong>التاريخ:</strong> {viewingReport.date}</p>
              <p><strong>النوع:</strong> {viewingReport.type}</p>
              <p><strong>الحالة:</strong> {viewingReport.status}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="whitespace-pre-wrap">{viewingReport.content}</p>
            </div>
            <button
              onClick={() => setViewingReport(null)}
              className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report) => (
          <div key={report.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{report.title}</h3>
            <div className="space-y-1 text-gray-600 mb-4">
              <p>التاريخ: {report.date}</p>
              <p>النوع: {report.type}</p>
              <p>الحالة: <span className={`font-semibold ${report.status === 'مكتمل' ? 'text-green-600' : 'text-orange-600'}`}>{report.status}</span></p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewingReport(report)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <FaEye /> عرض
              </button>
              <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 transition">
                <FaDownload /> تحميل
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
