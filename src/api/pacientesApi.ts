import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5077'

const api = axios.create({ baseURL: BASE })

// PacienteDTO del backend (propiedades en PascalCase → camelCase por ASP.NET)
export interface Paciente {
  id: number
  nombres: string
  apellidos: string
  numeroDeDocumento: string
  telefono?: string
  email: string
  direccion?: string
  activo: boolean
}

export const obtenerPacientesActivos = () =>
  api.get<Paciente[]>('/api/pacientes/activos')
