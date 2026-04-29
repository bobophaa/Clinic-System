import { useNavigate } from 'react-router-dom'
import { doctors, patients, appointments, billings } from '../../data/mockData'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  // Stats
  const totalDoctors      = doctors.length
  const activeDoctors     = doctors.filter(d => d.is_active).length
  const totalPatients     = patients.length
  const totalAppointments = appointments.length
  const pendingAppts      = appointments.filter(a => a.status === 'pending').length
  const totalRevenue      = billings.filter(b => b.payment_status === 'paid')
                                    .reduce((sum, b) => sum + b.total_amount, 0)

  const statusColor = (status) => {
    if (status === 'confirmed') return 'bg-blue-100 text-blue-700'
    if (status === 'pending')   return 'bg-yellow-100 text-yellow-700'
    if (status === 'completed') return 'bg-green-100 text-green-700'
    if (status === 'cancelled') return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-blue-800 text-white px-6 py-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🏥</span>
          <span className="font-bold text-lg">Clinic System</span>
          <span className="ml-4 text-blue-200 text-sm">Admin Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-blue-200">👋 {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-1.5 rounded-lg transition"
          >
            ចាកចេញ
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-2xl font-bold text-blue-800 mb-6">
          📊 ទិដ្ឋភាពរួម
        </h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
            <p className="text-sm text-gray-500">វេជ្ជបណ្ឌិតសរុប</p>
            <p className="text-3xl font-bold text-blue-700">{totalDoctors}</p>
            <p className="text-xs text-green-500 mt-1">សកម្ម {activeDoctors} នាក់</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-purple-500">
            <p className="text-sm text-gray-500">អ្នកជំងឺសរុប</p>
            <p className="text-3xl font-bold text-purple-700">{totalPatients}</p>
            <p className="text-xs text-gray-400 mt-1">បានចុះឈ្មោះ</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-yellow-500">
            <p className="text-sm text-gray-500">ការណាត់ជួបសរុប</p>
            <p className="text-3xl font-bold text-yellow-600">{totalAppointments}</p>
            <p className="text-xs text-yellow-500 mt-1">រង់ចាំ {pendingAppts} ករណី</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
            <p className="text-sm text-gray-500">ចំណូលសរុប</p>
            <p className="text-3xl font-bold text-green-600">${totalRevenue}</p>
            <p className="text-xs text-gray-400 mt-1">បានបង់ប្រាក់</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Doctor List */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">👨‍⚕️ វេជ្ជបណ្ឌិត</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-left">
                  <th className="py-2 px-3 rounded-l">ឈ្មោះ</th>
                  <th className="py-2 px-3">ជំនាញ</th>
                  <th className="py-2 px-3 rounded-r">ស្ថានភាព</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(doc => (
                  <tr key={doc.id} className="border-t">
                    <td className="py-2 px-3 font-medium">{doc.name}</td>
                    <td className="py-2 px-3 text-gray-500">{doc.specialization}</td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${doc.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {doc.is_active ? 'សកម្ម' : 'អសកម្ម'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recent Appointments */}
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-bold text-gray-700 mb-4">📅 ការណាត់ជួបថ្មីៗ</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-left">
                  <th className="py-2 px-3 rounded-l">អ្នកជំងឺ</th>
                  <th className="py-2 px-3">កាលបរិច្ឆេទ</th>
                  <th className="py-2 px-3 rounded-r">ស្ថានភាព</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(appt => (
                  <tr key={appt.id} className="border-t">
                    <td className="py-2 px-3 font-medium">អ្នកជំងឺ #{appt.patient_id}</td>
                    <td className="py-2 px-3 text-gray-500">{appt.date}</td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(appt.status)}`}>
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  )
}