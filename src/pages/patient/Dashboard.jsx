import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  doctors,
  patients,
  appointments,
  medicalRecords,
  prescriptions,
  getAppointmentsByPatient,
} from '../../data/mockData'

export default function PatientDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  // Patient ដែល login គឺ id=1
  const myPatient = patients.find(p => p.name === 'Chan Molika')
  const myAppointments = getAppointmentsByPatient(myPatient?.id)
  const myRecords = medicalRecords.filter(r => r.patient_id === myPatient?.id)

  // Book Appointment State
  const [showForm, setShowForm]     = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate]     = useState('')
  const [selectedTime, setSelectedTime]     = useState('')
  const [notes, setNotes]           = useState('')
  const [success, setSuccess]       = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  const handleBook = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      alert('សូមបំពេញព័ត៌មានឱ្យពេញលេញ!')
      return
    }
    setSuccess(true)
    setShowForm(false)
    setSelectedDoctor('')
    setSelectedDate('')
    setSelectedTime('')
    setNotes('')
  }

  const statusColor = (status) => {
    if (status === 'confirmed') return 'bg-blue-100 text-blue-700'
    if (status === 'pending')   return 'bg-yellow-100 text-yellow-700'
    if (status === 'completed') return 'bg-green-100 text-green-700'
    if (status === 'cancelled') return 'bg-red-100 text-red-700'
  }

  const statusKhmer = (status) => {
    if (status === 'confirmed') return 'បានបញ្ជាក់'
    if (status === 'pending')   return 'រង់ចាំ'
    if (status === 'completed') return 'រួចរាល់'
    if (status === 'cancelled') return 'បានលុបចោល'
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏥</span>
          <span className="font-bold text-lg">Clinic System</span>
          <span className="ml-4 text-purple-200 text-sm">Patient Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-purple-200">👋 {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-purple-600 hover:bg-purple-500 text-white text-sm px-4 py-1.5 rounded-lg transition"
          >
            ចាកចេញ
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-5xl mx-auto">

        {/* Title */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-purple-800">
              🧑 សូមស្វាគមន៍ {myPatient?.name}
            </h1>
            <p className="text-gray-500 text-sm">
              ភេទ: {myPatient?.gender} | ទូរស័ព្ទ: {myPatient?.phone} | អាសយដ្ឋាន: {myPatient?.address}
            </p>
          </div>
          <button
            onClick={() => { setShowForm(true); setSuccess(false) }}
            className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-5 py-2 rounded-lg transition font-medium"
          >
            + ណាត់ជួបថ្មី
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 mb-4 text-sm">
            ✅ បានណាត់ជួបដោយជោគជ័យ! សូមរង់ចាំការបញ្ជាក់ពីគ្លីនិក។
          </div>
        )}

        {/* Book Appointment Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow p-6 mb-6 border border-purple-100">
            <h2 className="text-lg font-bold text-purple-700 mb-4">📅 ណាត់ជួបថ្មី</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  វេជ្ជបណ្ឌិត
                </label>
                <select
                  value={selectedDoctor}
                  onChange={e => setSelectedDoctor(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">-- ជ្រើសរើសវេជ្ជបណ្ឌិត --</option>
                  {doctors.filter(d => d.is_active).map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  កាលបរិច្ឆេទ
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ម៉ោង
                </label>
                <select
                  value={selectedTime}
                  onChange={e => setSelectedTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">-- ជ្រើសរើសម៉ោង --</option>
                  {['08:00','08:30','09:00','09:30','10:00','10:30','11:00','14:00','14:30','15:00'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  កំណត់ចំណាំ
                </label>
                <input
                  type="text"
                  placeholder="ឧ. គ្រុនក្តៅ ឈឺក្បាល..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleBook}
                className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-6 py-2 rounded-lg transition font-medium"
              >
                បញ្ជាក់ណាត់ជួប
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm px-6 py-2 rounded-lg transition"
              >
                បោះបង់
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* My Appointments */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              📅 ការណាត់ជួបរបស់ខ្ញុំ
            </h2>
            {myAppointments.length === 0 ? (
              <p className="text-gray-400 text-sm">គ្មានការណាត់ជួប</p>
            ) : (
              <div className="space-y-3">
                {myAppointments.map(appt => {
                  const doc = doctors.find(d => d.id === appt.doctor_id)
                  return (
                    <div key={appt.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-700">👨‍⚕️ {doc?.name}</p>
                          <p className="text-xs text-gray-400">{doc?.specialization}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            📅 {appt.date} ⏰ {appt.time}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">💬 {appt.notes}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(appt.status)}`}>
                          {statusKhmer(appt.status)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Medical Records */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              📋 កំណត់ហេតុវេជ្ជសាស្ត្រ
            </h2>
            {myRecords.length === 0 ? (
              <p className="text-gray-400 text-sm">គ្មានកំណត់ហេតុ</p>
            ) : (
              myRecords.map(record => {
                const myPrescriptions = prescriptions.filter(
                  p => p.medical_record_id === record.id
                )
                const doc = doctors.find(d => d.id === record.doctor_id)
                return (
                  <div key={record.id} className="border rounded-lg p-4 mb-3">
                    <p className="font-semibold text-gray-700">👨‍⚕️ {doc?.name}</p>
                    <p className="text-sm text-gray-500 mt-1">រោគសញ្ញា: {record.symptoms}</p>
                    <p className="text-sm text-gray-500">រោគវិនិច្ឆ័យ: {record.diagnosis}</p>
                    <p className="text-sm text-gray-500">កំណត់ចំណាំ: {record.notes}</p>
                    {myPrescriptions.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-purple-700 mb-1">💊 វេជ្ជបញ្ជា:</p>
                        {myPrescriptions.map(p => (
                          <div key={p.id} className="bg-purple-50 rounded px-3 py-1 text-xs text-gray-600 mb-1">
                            {p.medicine_name} — {p.dosage} — {p.frequency} — {p.duration_days} ថ្ងៃ
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>

        </div>
      </div>
    </div>
  )
}