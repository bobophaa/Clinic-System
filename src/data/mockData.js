// ── USERS ──────────────────────────────────────────────
export const users = [
  { id: 1, name: 'Admin User',        email: 'admin@clinic.com',        role: 'admin' },
  { id: 2, name: 'Dr. Sok Dara',      email: 'doctor@clinic.com',       role: 'doctor' },
  { id: 3, name: 'Chan Molika',       email: 'patient@clinic.com',      role: 'patient' },
  { id: 4, name: 'Leap Sreynich',     email: 'receptionist@clinic.com', role: 'receptionist' },
]

// ── DOCTORS ────────────────────────────────────────────
export const doctors = [
  { id: 1, name: 'Dr. Sok Dara',    specialization: 'Internal Medicine', phone: '012-111-111', is_active: true },
  { id: 2, name: 'Dr. Chea Vanna',  specialization: 'Pediatrics',        phone: '012-222-222', is_active: true },
  { id: 3, name: 'Dr. Lim Sophea',  specialization: 'Cardiology',        phone: '012-333-333', is_active: false },
]

// ── PATIENTS ───────────────────────────────────────────
export const patients = [
  { id: 1, name: 'Chan Molika',   phone: '011-100-001', gender: 'female', date_of_birth: '1995-03-12', address: 'Phnom Penh' },
  { id: 2, name: 'Pov Ratha',     phone: '011-100-002', gender: 'male',   date_of_birth: '1988-07-25', address: 'Siem Reap' },
  { id: 3, name: 'Keo Bopha',     phone: '011-100-003', gender: 'female', date_of_birth: '2000-01-05', address: 'Kandal' },
  { id: 4, name: 'Heng Piseth',   phone: '011-100-004', gender: 'male',   date_of_birth: '1975-11-30', address: 'Phnom Penh' },
]

// ── APPOINTMENTS ───────────────────────────────────────
export const appointments = [
  { id: 1, patient_id: 1, doctor_id: 1, date: '2026-04-29', time: '08:00', status: 'confirmed',  notes: 'គ្រុនក្តៅ និងក្អក' },
  { id: 2, patient_id: 2, doctor_id: 2, date: '2026-04-29', time: '09:00', status: 'pending',    notes: 'ឈឺក្បាល' },
  { id: 3, patient_id: 3, doctor_id: 1, date: '2026-04-30', time: '10:00', status: 'completed',  notes: 'ពិនិត្យទូទៅ' },
  { id: 4, patient_id: 4, doctor_id: 3, date: '2026-04-30', time: '11:00', status: 'cancelled',  notes: 'ឈឺពោះ' },
  { id: 5, patient_id: 1, doctor_id: 2, date: '2026-05-01', time: '08:30', status: 'pending',    notes: 'ពិនិត្យឡើងវិញ' },
]

// ── MEDICAL RECORDS ────────────────────────────────────
export const medicalRecords = [
  { id: 1, appointment_id: 3, patient_id: 3, doctor_id: 1, diagnosis: 'គ្រុនផ្តាសាយ', symptoms: 'គ្រុនក្តៅ ក្អក ហត់នឿយ', notes: 'សម្រាក និងផឹកទឹកឱ្យបានច្រើន' },
]

// ── PRESCRIPTIONS ──────────────────────────────────────
export const prescriptions = [
  { id: 1, medical_record_id: 1, medicine_name: 'Paracetamol', dosage: '500mg', frequency: '៣ដងក្នុងមួយថ្ងៃ', duration_days: 5 },
  { id: 2, medical_record_id: 1, medicine_name: 'Vitamin C',   dosage: '1000mg', frequency: '១ដងក្នុងមួយថ្ងៃ', duration_days: 7 },
]

// ── BILLING ────────────────────────────────────────────
export const billings = [
  { id: 1, appointment_id: 3, patient_id: 3, consultation_fee: 20, total_amount: 35, payment_status: 'paid',   payment_method: 'cash' },
  { id: 2, appointment_id: 1, patient_id: 1, consultation_fee: 20, total_amount: 20, payment_status: 'unpaid', payment_method: null },
]

// ── HELPER FUNCTIONS ───────────────────────────────────
export const getPatientById  = (id) => patients.find(p => p.id === id)
export const getDoctorById   = (id) => doctors.find(d => d.id === id)
export const getAppointmentsByPatient = (pid) => appointments.filter(a => a.patient_id === pid)
export const getAppointmentsByDoctor  = (did) => appointments.filter(a => a.doctor_id === did)