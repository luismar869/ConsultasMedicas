import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5077'

const api = axios.create({ baseURL: BASE })

// Enum EstadoCita (coincide con el backend C#)
export const EstadoCita = {
  Pendiente: 1,
  Confirmada: 2,
  Cancelada: 3,
  Completada: 4,
  NoAsistio: 5,
} as const

export type EstadoCitaType = typeof EstadoCita[keyof typeof EstadoCita]

export const EstadoCitaLabel: Record<number, string> = {
  1: 'Pendiente',
  2: 'Confirmada',
  3: 'Cancelada',
  4: 'Completada',
  5: 'No asistió',
}

// DTO de respuesta del backend
export interface Cita {
  id: number
  idDoctor: number
  fechaHora: string
  motivo: string
  estado: EstadoCitaType
  notas: string
  nombrePaciente: string
  nombreDoctor: string
}

// DTO para crear cita (POST /api/citas)
export interface CrearCitaPayload {
  fechaHora: string
  motivo: string
  estado: EstadoCitaType
  notas: string
  idPaciente: number
  idDoctor: number
}

// DTO para actualizar cita (PUT /api/citas/{id})
export interface ActualizarCitaPayload {
  id: number
  fechaHora: string
  motivo: string
  estado: EstadoCitaType
  notas: string
  idDoctor: number
}

export const obtenerCitas = () => api.get<Cita[]>('/api/citas')
export const obtenerCita = (id: number) => api.get<Cita>(`/api/citas/${id}`)
export const crearCita = (data: CrearCitaPayload) => api.post<Cita>('/api/citas', data)
export const actualizarCita = (id: number, data: ActualizarCitaPayload) =>
  api.put<Cita>(`/api/citas/${id}`, data)
export const cancelarCita = (id: number) => api.delete(`/api/citas/${id}`)
