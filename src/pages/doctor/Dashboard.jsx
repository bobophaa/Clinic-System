import { useNavigate } from 'react-router-dom'
import { doctors, patients, appointments, medicalRecords, prescriptions } from '../../data/mockData'

export default function DoctorDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  // Doctor ដែល login គឺ doctor id=1
  const myDoctor = doctors.find(d => d.name.includes('Sok Dara'))
  const myAppointments = appointments.filter(a => a.doctor_id === myDoctor?.id)

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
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
      <nav className="bg-green-700 text-white px-6 py-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏥</span>
          <span className="font-bold text-lg">Clinic System</span>
          <span className="ml-4 text-green-200 text-sm">Doctor Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-green-200">👋 {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-green-600 hover:bg-green-500 text-white text-sm px-4 py-1.5 rounded-lg transition"
          >
            ចាកចេញ
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-2xl font-bold text-green-800 mb-2">
          👨‍⚕️ សូមស្វាគមន៍ {myDoctor?.name}
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          ជំនាញ: {myDoctor?.specialization} | ទូរស័ព្ទ: {myDoctor?.phone}
        </p>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
            <p className="text-sm text-gray-500">ការណាត់ជួបសរុប</p>
            <p className="text-3xl font-bold text-green-700">{myAppointments.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-yellow-500">
            <p className="text-sm text-gray-500">រង់ចាំ</p>
            <p className="text-3xl font-bold text-yellow-600">
              {myAppointments.filter(a => a.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
            <p className="text-sm text-gray-500">បានបញ្ជាក់</p>
            <p className="text-3xl font-bold text-blue-600">
              {myAppointments.filter(a => a.status === 'confirmed').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-purple-500">
            <p className="text-sm text-gray-500">រួចរាល់</p>
            <p className="text-3xl font-bold text-purple-600">
              {myAppointments.filter(a => a.status === 'completed').length}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* My Appointments */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              📅 ការណាត់ជួបរបស់ខ្ញុំ
            </h2>
            {myAppointments.length === 0 ? (
              <p className="text-gray-400 text-sm">គ្មានការណាត់ជួប</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-left">
                    <th className="py-2 px-3 rounded-l">អ្នកជំងឺ</th>
                    <th className="py-2 px-3">កាលបរិច្ឆេទ</th>
                    <th className="py-2 px-3">ម៉ោង</th>
                    <th className="py-2 px-3 rounded-r">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody>
                  {myAppointments.map(appt => {
                    const patient = patients.find(p => p.id === appt.patient_id)
                    return (
                      <tr key={appt.id} className="border-t">
                        <td className="py-2 px-3 font-medium">{patient?.name}</td>
                        <td className="py-2 px-3 text-gray-500">{appt.date}</td>
                        <td className="py-2 px-3 text-gray-500">{appt.time}</td>
                        <td className="py-2 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(appt.status)}`}>
                            {statusKhmer(appt.status)}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>

          {/* Medical Records */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              📋 កំណត់ហេតុវេជ្ជសាស្ត្រ
            </h2>
            {medicalRecords.length === 0 ? (
              <p className="text-gray-400 text-sm">គ្មានកំណត់ហេតុ</p>
            ) : (
              medicalRecords.map(record => {
                const patient = patients.find(p => p.id === record.patient_id)
                const myPrescriptions = prescriptions.filter(p => p.medical_record_id === record.id)
                return (
                  <div key={record.id} className="border rounded-lg p-4 mb-3">
                    <p className="font-semibold text-gray-700">🧑 {patient?.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      រោគសញ្ញា: {record.symptoms}
                    </p>
                    <p className="text-sm text-gray-500">
                      រោគវិនិច្ឆ័យ: {record.diagnosis}
                    </p>
                    <p className="text-sm text-gray-500">
                      កំណត់ចំណាំ: {record.notes}
                    </p>
                    {myPrescriptions.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-green-700 mb-1">💊 វេជ្ជបញ្ជា:</p>
                        {myPrescriptions.map(p => (
                          <div key={p.id} className="bg-green-50 rounded px-3 py-1 text-xs text-gray-600 mb-1">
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