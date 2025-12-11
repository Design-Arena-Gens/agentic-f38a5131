'use client'

import { useState, useEffect } from 'react'
import { FaPlus, FaBell, FaCalendarAlt, FaTrash, FaEdit } from 'react-icons/fa'

interface Appointment {
  id: number
  title: string
  date: string
  time: string
  location: string
  type: 'meeting' | 'visit' | 'conference'
  notes: string
  notificationSent?: boolean
}

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      title: 'اجتماع المديرين الشهري',
      date: '2024-02-15',
      time: '10:00',
      location: 'مكتب المفتشية',
      type: 'meeting',
      notes: 'مناقشة الخطة السنوية'
    },
    {
      id: 2,
      title: 'زيارة ميدانية - ابتدائية النور',
      date: '2024-02-10',
      time: '09:00',
      location: 'ابتدائية النور',
      type: 'visit',
      notes: 'متابعة الأداء'
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    type: 'meeting' as 'meeting' | 'visit' | 'conference',
    notes: ''
  })
  const [notifications, setNotifications] = useState<string[]>([])

  useEffect(() => {
    const checkAppointments = () => {
      const now = new Date()
      const upcomingAppointments = appointments.filter(apt => {
        const appointmentDate = new Date(`${apt.date}T${apt.time}`)
        const timeDiff = appointmentDate.getTime() - now.getTime()
        const daysDiff = timeDiff / (1000 * 3600 * 24)

        return daysDiff <= 1 && daysDiff > 0 && !apt.notificationSent
      })

      if (upcomingAppointments.length > 0) {
        const newNotifications = upcomingAppointments.map(apt =>
          `تذكير: لديك ${apt.type === 'meeting' ? 'اجتماع' : apt.type === 'visit' ? 'زيارة' : 'مؤتمر'} "${apt.title}" في ${apt.date} الساعة ${apt.time}`
        )
        setNotifications(newNotifications)

        // Mark as notified
        setAppointments(appointments.map(apt =>
          upcomingAppointments.find(ua => ua.id === apt.id)
            ? { ...apt, notificationSent: true }
            : apt
        ))
      }
    }

    checkAppointments()
    const interval = setInterval(checkAppointments, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [appointments])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setAppointments(appointments.map(apt =>
        apt.id === editingId ? { ...formData, id: editingId } : apt
      ))
      setEditingId(null)
    } else {
      setAppointments([...appointments, { ...formData, id: Date.now() }])
    }
    setFormData({ title: '', date: '', time: '', location: '', type: 'meeting', notes: '' })
    setShowForm(false)
  }

  const handleEdit = (appointment: Appointment) => {
    setFormData(appointment)
    setEditingId(appointment.id)
    setShowForm(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا الموعد؟')) {
      setAppointments(appointments.filter(apt => apt.id !== id))
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'meeting': return 'اجتماع'
      case 'visit': return 'زيارة'
      case 'conference': return 'مؤتمر'
      default: return type
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800'
      case 'visit': return 'bg-green-100 text-green-800'
      case 'conference': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`)
    const dateB = new Date(`${b.date}T${b.time}`)
    return dateA.getTime() - dateB.getTime()
  })

  return (
    <div>
      {notifications.length > 0 && (
        <div className="mb-6 space-y-2">
          {notifications.map((notification, index) => (
            <div key={index} className="bg-yellow-50 border-r-4 border-yellow-400 p-4 rounded-lg flex items-start gap-3">
              <FaBell className="text-yellow-600 text-xl mt-1 animate-pulse" />
              <div className="flex-1">
                <p className="text-yellow-800 font-semibold">{notification}</p>
              </div>
              <button
                onClick={() => setNotifications(notifications.filter((_, i) => i !== index))}
                className="text-yellow-600 hover:text-yellow-800"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">المواعيد والاجتماعات</h2>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setFormData({ title: '', date: '', time: '', location: '', type: 'meeting', notes: '' })
          }}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaPlus /> إضافة موعد
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 space-y-4">
          <input
            type="text"
            placeholder="عنوان الموعد"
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
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="meeting">اجتماع</option>
              <option value="visit">زيارة</option>
              <option value="conference">مؤتمر</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="المكان"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <textarea
            placeholder="ملاحظات"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />
          <div className="flex gap-4">
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">
              {editingId ? 'تحديث' : 'حفظ'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
                setFormData({ title: '', date: '', time: '', location: '', type: 'meeting', notes: '' })
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedAppointments.map((appointment) => {
          const appointmentDate = new Date(`${appointment.date}T${appointment.time}`)
          const now = new Date()
          const isPast = appointmentDate < now
          const isUpcoming = (appointmentDate.getTime() - now.getTime()) / (1000 * 3600 * 24) <= 3

          return (
            <div
              key={appointment.id}
              className={`bg-white border-2 rounded-lg p-6 hover:shadow-lg transition ${
                isUpcoming && !isPast ? 'border-yellow-400' : 'border-gray-200'
              } ${isPast ? 'opacity-60' : ''}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{appointment.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(appointment.type)}`}>
                    {getTypeLabel(appointment.type)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(appointment)}
                    className="text-blue-600 hover:text-blue-800 p-2"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(appointment.id)}
                    className="text-red-600 hover:text-red-800 p-2"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-gray-700">
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-gray-500" />
                  <span>{appointment.date} - {appointment.time}</span>
                </div>
                <p><strong>المكان:</strong> {appointment.location}</p>
                {appointment.notes && (
                  <div className="bg-gray-50 p-3 rounded-lg mt-3">
                    <p className="text-sm">{appointment.notes}</p>
                  </div>
                )}
              </div>

              {isUpcoming && !isPast && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 p-3 rounded-lg flex items-center gap-2">
                  <FaBell className="text-yellow-600" />
                  <span className="text-sm text-yellow-800 font-semibold">موعد قريب!</span>
                </div>
              )}

              {isPast && (
                <div className="mt-4 text-center text-sm text-gray-500">
                  انتهى هذا الموعد
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
