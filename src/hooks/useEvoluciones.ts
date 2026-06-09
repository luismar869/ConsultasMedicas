import { useState, useCallback } from 'react'
import {
  obtenerHistorial,
  crearEvolucion,
  type Evolucion,
  type HistoriaClinica,
  type CrearEvolucionPayload,
} from '../api/evolucionesApi'

export type { Evolucion, HistoriaClinica, CrearEvolucionPayload }

export function useEvoluciones() {
  const [evoluciones, setEvoluciones] = useState<Evolucion[]>([])
  const [historias, setHistorias] = useState<HistoriaClinica[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cargarHistorial = useCallback(async (pacienteId: number) => {
    setLoading(true)
    setError(null)
    setEvoluciones([])
    setHistorias([])
    try {
      const res = await obtenerHistorial(pacienteId)
      setHistorias(res.data.historias)
      setEvoluciones(res.data.evoluciones)
    } catch {
      setError('No se pudo cargar el historial del paciente.')
    } finally {
      setLoading(false)
    }
  }, [])

  const agregar = async (data: CrearEvolucionPayload) => {
    setLoading(true)
    setError(null)
    try {
      const res = await crearEvolucion(data)
      setEvoluciones(prev =>
        [res.data, ...prev].sort(
          (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
        )
      )
      return res.data
    } catch {
      setError('No se pudo guardar la evolución.')
      throw new Error('error')
    } finally {
      setLoading(false)
    }
  }

  return { evoluciones, historias, loading, error, cargarHistorial, agregar, setError }
}
