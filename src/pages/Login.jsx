import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Mock users សម្រាប់ test
  const mockUsers = [
    { email: 'admin@clinic.com', password: '123456', role: 'admin' },
    { email: 'doctor@clinic.com', password: '123456', role: 'doctor' },
    { email: 'patient@clinic.com', password: '123456', role: 'patient' },
    { email: 'receptionist@clinic.com', password: '123456', role: 'receptionist' },
  ]

  const handleLogin = () => {
    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      setError('អុីម៉ែល ឬ លេខសម្ងាត់មិនត្រឹមត្រូវ!')
      return
    }

    // រក្សាទុក user នៅ localStorage
    localStorage.setItem('user', JSON.stringify(user))

    // Redirect តាម role
    if (user.role === 'admin') navigate('/admin/dashboard')
    else if (user.role === 'doctor') navigate('/doctor/dashboard')
    else if (user.role === 'patient') navigate('/patient/dashboard')
    else if (user.role === 'receptionist') navigate('/receptionist/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">

        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🏥</div>
          <h1 className="text-2xl font-bold text-blue-800">Clinic System</h1>
          <p className="text-gray-500 text-sm mt-1">ប្រព័ន្ធគ្រប់គ្រងគ្លីនិក</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            អុីម៉ែល
          </label>
          <input
            type="email"
            placeholder="example@clinic.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            លេខសម្ងាត់
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg py-2.5 transition duration-200"
        >
          ចូលប្រើប្រាស់
        </button>

        {/* Test accounts */}
        <div className="mt-6 bg-gray-50 rounded-lg p-4">
          <p className="text-xs font-semibold text-gray-500 mb-2">🔑 គណនី Test៖</p>
          <div className="space-y-1 text-xs text-gray-600">
            <p>👨‍💼 Admin — admin@clinic.com</p>
            <p>👨‍⚕️ Doctor — doctor@clinic.com</p>
            <p>🧑 Patient — patient@clinic.com</p>
            <p>💁 Receptionist — receptionist@clinic.com</p>
            <p className="text-gray-400 mt-1">លេខសម្ងាត់ទាំងអស់៖ 123456</p>
          </div>
        </div>

      </div>
    </div>
  )
}