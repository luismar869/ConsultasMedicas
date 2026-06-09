import { useState, useEffect, useCallback } from 'react'
import {
  obtenerCitas,
  crearCita,
  actualizarCita,
  cancelarCita,
  EstadoCita,
  type Cita,
  type CrearCitaPayload,
  type ActualizarCitaPayload,
} from '../api/citasApi'

export type { Cita, CrearCitaPayload, ActualizarCitaPayload }
export { EstadoCita }

export function useCitas() {
  const [citas, setCitas] = useState<Cita[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await obtenerCitas()
      setCitas(res.data)
    } catch {
      setError('No se pudieron cargar las citas.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { cargar() }, [cargar])

  const crear = async (data: CrearCitaPayload) => {
    setLoading(true)
    setError(null)
    try {
      const res = await crearCita(data)
      setCitas(prev => [...prev, res.data])
      return res.data
    } catch (err: unknown) {
      const status = (err as { response?: { status: number } })?.response?.status
      if (status === 409) {
        setError('Ya existe una cita para ese paciente en esa fecha y hora.')
      } else {
        setError('No se pudo guardar la cita. Verifica los datos e intenta de nuevo.')
      }
      throw err
    } finally {
      setLoading(false)
    }
  }

  const actualizar = async (id: number, data: ActualizarCitaPayload) => {
    setLoading(true)
    setError(null)
    try {
      const res = await actualizarCita(id, data)
      setCitas(prev => prev.map(c => c.id === id ? res.data : c))
      return res.data
    } catch {
      setError('No se pudo actualizar la cita.')
      throw new Error('error')
    } finally {
      setLoading(false)
    }
  }

  const cancelar = async (id: number) => {
    setLoading(true)
    setError(null)
    try {
      await cancelarCita(id)
      setCitas(prev =>
        prev.map(c => c.id === id ? { ...c, estado: EstadoCita.Cancelada } : c)
      )
    } catch {
      setError('No se pudo cancelar la cita.')
      throw new Error('error')
    } finally {
      setLoading(false)
    }
  }

  return { citas, loading, error, cargar, crear, actualizar, cancelar, setError }
}
