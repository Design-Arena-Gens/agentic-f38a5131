'use client'

import { useState } from 'react'
import { FaPaperPlane, FaInbox, FaEnvelope } from 'react-icons/fa'

interface Email {
  id: number
  to: string
  subject: string
  body: string
  sentAt: string
  status: 'sent' | 'draft'
}

export default function EmailSystem() {
  const [emails, setEmails] = useState<Email[]>([
    {
      id: 1,
      to: 'ahmad@school.edu',
      subject: 'دعوة لاجتماع المديرين',
      body: 'السلام عليكم، نرجو حضوركم لاجتماع المديرين...',
      sentAt: '2024-01-20 10:30',
      status: 'sent'
    },
  ])
  const [activeTab, setActiveTab] = useState<'compose' | 'sent'>('compose')
  const [formData, setFormData] = useState({
    to: '',
    subject: '',
    body: ''
  })

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault()
    const newEmail: Email = {
      id: Date.now(),
      ...formData,
      sentAt: new Date().toLocaleString('ar-EG'),
      status: 'sent'
    }
    setEmails([newEmail, ...emails])
    setFormData({ to: '', subject: '', body: '' })
    alert('تم إرسال الرسالة بنجاح!')
  }

  const handleSaveDraft = () => {
    const draft: Email = {
      id: Date.now(),
      ...formData,
      sentAt: new Date().toLocaleString('ar-EG'),
      status: 'draft'
    }
    setEmails([draft, ...emails])
    setFormData({ to: '', subject: '', body: '' })
    alert('تم حفظ المسودة!')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">نظام البريد الإلكتروني - Gmail</h2>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('compose')}
          className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 transition ${
            activeTab === 'compose'
              ? 'bg-red-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <FaEnvelope /> إنشاء رسالة
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 transition ${
            activeTab === 'sent'
              ? 'bg-red-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <FaInbox /> الرسائل المرسلة ({emails.length})
        </button>
      </div>

      {activeTab === 'compose' && (
        <div className="bg-white border rounded-lg p-6">
          <form onSubmit={handleSendEmail} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2 font-semibold">إلى:</label>
              <input
                type="email"
                value={formData.to}
                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                placeholder="البريد الإلكتروني للمستلم"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <p className="text-sm text-gray-500 mt-1">يمكنك إدخال عدة عناوين مفصولة بفاصلة</p>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">الموضوع:</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="موضوع الرسالة"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">الرسالة:</label>
              <textarea
                value={formData.body}
                onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                placeholder="اكتب رسالتك هنا..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                rows={10}
                required
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg flex items-center gap-2 transition font-semibold"
              >
                <FaPaperPlane /> إرسال عبر Gmail
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition"
              >
                حفظ كمسودة
              </button>
            </div>
          </form>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>ملاحظة:</strong> لإرسال الرسائل فعلياً عبر Gmail، يجب ربط النظام بحساب Gmail الخاص بك من خلال Google API.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'sent' && (
        <div className="space-y-4">
          {emails.map((email) => (
            <div key={email.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{email.subject}</h3>
                  <p className="text-sm text-gray-600">إلى: {email.to}</p>
                </div>
                <div className="text-left">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    email.status === 'sent'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {email.status === 'sent' ? 'مُرسل' : 'مسودة'}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{email.sentAt}</p>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 whitespace-pre-wrap">{email.body}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
