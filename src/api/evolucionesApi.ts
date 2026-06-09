import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5077'

const api = axios.create({ baseURL: BASE })

export interface Evolucion {
  id: number
  idHistoriaClinica: number
  idDoctor: number
  nombrePaciente: string
  nombreDoctor: string
  especialidadDoctor: string
  fecha: string
  diagnostico: string
  tratamiento: string
  notas: string
  activo: boolean
}

export interface HistoriaClinica {
  id: number
  idPaciente: number
  nombrePaciente: string
  fechaApertura: string
  alergias: string
  antecedentesFamiliares: string
  antecedentesPersonales: string
  activo: boolean
}

export interface HistorialResponse {
  historias: HistoriaClinica[]
  evoluciones: Evolucion[]
}

export interface CrearEvolucionPayload {
  idHistoriaClinica: number
  idDoctor: number
  fecha: string
  diagnostico: string
  tratamiento: string
  notas: string
  activo: boolean
}

export const obtenerHistorial = (pacienteId: number) =>
  api.get<HistorialResponse>(`/api/historial/paciente/${pacienteId}`)

export const crearEvolucion = (data: CrearEvolucionPayload) =>
  api.post<Evolucion>('/api/evoluciones', data)

export const obtenerEvolucion = (id: number) =>
  api.get<Evolucion>(`/api/evoluciones/${id}`)
