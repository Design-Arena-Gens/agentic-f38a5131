'use client'

import { useState } from 'react'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'

interface School {
  id: number
  name: string
  address: string
  studentsCount: number
  teachersCount: number
  manager: string
}

export default function SchoolsInfo() {
  const [schools, setSchools] = useState<School[]>([
    { id: 1, name: 'ابتدائية النور', address: 'شارع الحرية', studentsCount: 350, teachersCount: 25, manager: 'أحمد محمد' },
    { id: 2, name: 'ابتدائية الأمل', address: 'شارع السلام', studentsCount: 420, teachersCount: 30, manager: 'فاطمة علي' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({ name: '', address: '', studentsCount: 0, teachersCount: 0, manager: '' })
  const [editingId, setEditingId] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setSchools(schools.map(s => s.id === editingId ? { ...formData, id: editingId } : s))
      setEditingId(null)
    } else {
      setSchools([...schools, { ...formData, id: Date.now() }])
    }
    setFormData({ name: '', address: '', studentsCount: 0, teachersCount: 0, manager: '' })
    setShowForm(false)
  }

  const handleEdit = (school: School) => {
    setFormData(school)
    setEditingId(school.id)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذه المدرسة؟')) {
      setSchools(schools.filter(s => s.id !== id))
    }
  }

  const filteredSchools = schools.filter(s =>
    s.name.includes(searchTerm) || s.address.includes(searchTerm)
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">معلومات الابتدائيات</h2>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setFormData({ name: '', address: '', studentsCount: 0, teachersCount: 0, manager: '' })
          }}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaPlus /> إضافة مدرسة
        </button>
      </div>

      <div className="mb-4">
        <div className="relative">
          <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث عن مدرسة..."
            className="w-full pr-10 pl-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="اسم المدرسة"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="العنوان"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="عدد الطلاب"
              value={formData.studentsCount}
              onChange={(e) => setFormData({ ...formData, studentsCount: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="عدد المعلمين"
              value={formData.teachersCount}
              onChange={(e) => setFormData({ ...formData, teachersCount: parseInt(e.target.value) })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="المدير"
              value={formData.manager}
              onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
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
                setFormData({ name: '', address: '', studentsCount: 0, teachersCount: 0, manager: '' })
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
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">اسم المدرسة</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">العنوان</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">عدد الطلاب</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">عدد المعلمين</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">المدير</th>
              <th className="px-6 py-3 text-right text-gray-700 font-semibold">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredSchools.map((school) => (
              <tr key={school.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">{school.name}</td>
                <td className="px-6 py-4">{school.address}</td>
                <td className="px-6 py-4">{school.studentsCount}</td>
                <td className="px-6 py-4">{school.teachersCount}</td>
                <td className="px-6 py-4">{school.manager}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(school)}
                      className="text-blue-600 hover:text-blue-800 p-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(school.id)}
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
