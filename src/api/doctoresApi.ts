import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5077'

const api = axios.create({ baseURL: BASE })

export interface Doctor {
  id: number
  nombres: string
  apellidos: string
  telefono: string
  email: string
  horarioAtencion: string
  activo: boolean
}

export const obtenerDoctoresActivos = () =>
  api.get<Doctor[]>('/api/doctores/activos')
