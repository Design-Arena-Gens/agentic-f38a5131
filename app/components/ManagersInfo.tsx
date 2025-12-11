'use client'

import { useState } from 'react'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'

interface Manager {
  id: number
  name: string
  phone: string
  email: string
  school: string
  experience: string
}

export default function ManagersInfo() {
  const [managers, setManagers] = useState<Manager[]>([
    { id: 1, name: 'أحمد محمد', phone: '0123456789', email: 'ahmad@school.edu', school: 'ابتدائية النور', experience: '5 سنوات' },
    { id: 2, name: 'فاطمة علي', phone: '0987654321', email: 'fatima@school.edu', school: 'ابتدائية الأمل', experience: '8 سنوات' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', school: '', experience: '' })
  const [editingId, setEditingId] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setManagers(managers.map(m => m.id === editingId ? { ...formData, id: editingId } : m))
      setEditingId(null)
    } else {
      setManagers([...managers, { ...formData, id: Date.now() }])
    }
    setFormData({ name: '', phone: '', email: '', school: '', experience: '' })
    setShowForm(false)
  }

  const handleEdit = (manager: Manager) => {
    setFormData(manager)
    setEditingId(manager.id)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المدير؟')) {
      setManagers(managers.filter(m => m.id !== id))
    }
  }

  const filteredManagers = managers.filter(m =>
    m.name.includes(searchTerm) || m.school.includes(searchTerm)
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">معلومات المديرين</h2>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setFormData({ name: '', phone: '', email: '', school: '', experience: '' })
          }}
          className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaPlus /> إضافة مدير
        </button>
      </div>

      <div className="mb-4">
        <div className="relative">
          <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث عن مدير..."
            className="w-full pr-10 pl-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="الاسم الكامل"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="tel"
              placeholder="رقم الهاتف"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
              type="text"
              placeholder="سنوات الخبرة"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-4">
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
              {editingId ? 'تحديث' : 'حفظ'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
                setFormData({ name: '', phone: '', email: '', school: '', experience: '' })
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
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الاسم</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الهاتف</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">البريد</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">المدرسة</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الخبرة</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredManagers.map((manager) => (
              <tr key={manager.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{manager.name}</td>
                <td className="px-6 py-4">{manager.phone}</td>
                <td className="px-6 py-4">{manager.email}</td>
                <td className="px-6 py-4">{manager.school}</td>
                <td className="px-6 py-4">{manager.experience}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(manager)}
                      className="text-blue-600 hover:text-blue-800 p-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(manager.id)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
