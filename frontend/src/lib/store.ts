// Tiny localStorage helpers. Because the site is static (no database),
// appointments and reservations are saved only in this browser.

export type Appointment = {
  ref: string
  firstName: string
  lastName: string
  phone: string
  gender: string
  birthDate: string
  barangay: string
  service: string
  preferredDate: string
  message: string
  status: 'Pending' | 'Approved' | 'Declined'
  createdAt: string
}

export type Reservation = {
  ref: string
  name: string
  phone: string
  barangay: string
  items: { id: string; qty: number }[]
  total: number
  createdAt: string
}

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
const write = (key: string, v: unknown) => localStorage.setItem(key, JSON.stringify(v))

export const makeRef = (prefix: string) =>
  prefix + '-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase()

const SEED_APPOINTMENTS: Appointment[] = [
  { ref: 'APT-DEMO1', firstName: 'Maria', lastName: 'Santos', phone: '0917 555 0142', gender: 'Female', birthDate: '1988-04-12', barangay: 'poblacion', service: 'Prenatal check-up', preferredDate: '2026-12-21', message: 'Second trimester check-up.', status: 'Pending', createdAt: '2026-12-16T09:12:00' },
  { ref: 'APT-DEMO2', firstName: 'Jose', lastName: 'Dela Cruz', phone: '0918 555 0199', gender: 'Male', birthDate: '1961-09-30', barangay: 'san-matias', service: 'Blood pressure monitoring', preferredDate: '2026-12-20', message: 'Refill of maintenance meds.', status: 'Approved', createdAt: '2026-12-15T14:40:00' },
  { ref: 'APT-DEMO3', firstName: 'Ana', lastName: 'Reyes', phone: '0927 555 0110', gender: 'Female', birthDate: '2019-02-03', barangay: 'sapa', service: 'Child immunization', preferredDate: '2026-12-22', message: 'Booster shot schedule.', status: 'Pending', createdAt: '2026-12-17T08:05:00' },
]

export const getAppointments = () => read<Appointment[]>('sthc-appointments', SEED_APPOINTMENTS)
export const saveAppointments = (list: Appointment[]) => write('sthc-appointments', list)
export const addAppointment = (a: Appointment) => saveAppointments([a, ...getAppointments()])

export const getReservations = () => read<Reservation[]>('sthc-reservations', [])
export const addReservation = (r: Reservation) => write('sthc-reservations', [r, ...getReservations()])

export const getSession = () => read<{ name: string; role: 'admin' | 'user' } | null>('sthc-session', null)
export const setSession = (s: { name: string; role: 'admin' | 'user' } | null) =>
  s ? write('sthc-session', s) : localStorage.removeItem('sthc-session')
