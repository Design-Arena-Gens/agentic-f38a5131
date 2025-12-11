'use client'

import { useState } from 'react'

interface Submission {
  id: number
  title: string
  dueDate: string
  school: string
  status: string
  submittedDate?: string
}

export default function SubmissionTables() {
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 1,
      title: 'تقرير الحضور الشهري',
      dueDate: '2024-02-01',
      school: 'ابتدائية النور',
      status: 'مُرسل',
      submittedDate: '2024-01-28'
    },
    {
      id: 2,
      title: 'نتائج الامتحانات',
      dueDate: '2024-02-05',
      school: 'ابتدائية الأمل',
      status: 'متأخر',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    dueDate: '',
    school: '',
    status: '',
    submittedDate: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmissions([...submissions, { ...formData, id: Date.now() }])
    setFormData({ title: '', dueDate: '', school: '', status: '', submittedDate: '' })
    setShowForm(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مُرسل': return 'bg-green-100 text-green-800'
      case 'قيد الإرسال': return 'bg-blue-100 text-blue-800'
      case 'متأخر': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">جداول الإرسال</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg transition"
        >
          إضافة جدول إرسال
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="عنوان الإرسال"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="date"
              placeholder="موعد التسليم"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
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
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">الحالة</option>
              <option value="مُرسل">مُرسل</option>
              <option value="قيد الإرسال">قيد الإرسال</option>
              <option value="متأخر">متأخر</option>
            </select>
            <input
              type="date"
              placeholder="تاريخ الإرسال (اختياري)"
              value={formData.submittedDate}
              onChange={(e) => setFormData({ ...formData, submittedDate: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                setFormData({ title: '', dueDate: '', school: '', status: '', submittedDate: '' })
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">العنوان</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">موعد التسليم</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">المدرسة</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">تاريخ الإرسال</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((submission) => (
              <tr key={submission.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{submission.title}</td>
                <td className="px-6 py-4">{submission.dueDate}</td>
                <td className="px-6 py-4">{submission.school}</td>
                <td className="px-6 py-4">{submission.submittedDate || '-'}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(submission.status)}`}>
                    {submission.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
