import { useState, useEffect } from 'react'
import { Button } from '../ui/button'
import { ErrorAlert } from '../common/ErrorAlert'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { fechaNoEsFutura } from '../../utils/validaciones'
import { obtenerDoctoresActivos, type Doctor } from '../../api/doctoresApi'
import type { CrearEvolucionPayload } from '../../api/evolucionesApi'

interface Props {
  idHistoriaClinica: number
  onSubmit: (data: CrearEvolucionPayload) => Promise<void>
  onCancel: () => void
  loading: boolean
}

export function NuevaEvolucion({ idHistoriaClinica, onSubmit, onCancel, loading }: Props) {
  const [doctores, setDoctores] = useState<Doctor[]>([])
  const [loadingDoctores, setLoadingDoctores] = useState(true)
  const [formError, setFormError] = useState<string | null>(null)

  const [form, setForm] = useState({
    idDoctor: 0,
    fecha: '',
    diagnostico: '',
    tratamiento: '',
    notas: '',
  })

  useEffect(() => {
    obtenerDoctoresActivos()
      .then(r => setDoctores(r.data))
      .catch(() => setFormError('No se pudo cargar la lista de doctores.'))
      .finally(() => setLoadingDoctores(false))
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'idDoctor' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    if (!form.idDoctor) return setFormError('Selecciona un médico.')
    if (!form.fecha) return setFormError('La fecha es requerida.')
    if (!fechaNoEsFutura(form.fecha)) return setFormError('La fecha de evolución no puede ser futura.')
    if (!form.diagnostico.trim()) return setFormError('El diagnóstico es obligatorio.')
    if (!form.tratamiento.trim()) return setFormError('El tratamiento es obligatorio.')

    await onSubmit({
      idHistoriaClinica,
      idDoctor: form.idDoctor,
      fecha: new Date(form.fecha).toISOString(),
      diagnostico: form.diagnostico,
      tratamiento: form.tratamiento,
      notas: form.notas,
      activo: true,
    })
  }

  if (loadingDoctores) return <LoadingSpinner text="Cargando médicos..." />

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && <ErrorAlert message={formError} onClose={() => setFormError(null)} />}

      {/* Médico */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Médico responsable</label>
        <select
          name="idDoctor"
          value={form.idDoctor}
          onChange={handleChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          required
        >
          <option value={0}>Selecciona un médico</option>
          {doctores.map(d => (
            <option key={d.id} value={d.id}>
              {d.nombres} {d.apellidos}
            </option>
          ))}
        </select>
      </div>

      {/* Fecha */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Fecha de evolución</label>
        <input
          type="date"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      {/* Diagnóstico */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Diagnóstico</label>
        <textarea
          name="diagnostico"
          value={form.diagnostico}
          onChange={handleChange}
          rows={2}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          required
        />
      </div>

      {/* Tratamiento */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Tratamiento</label>
        <textarea
          name="tratamiento"
          value={form.tratamiento}
          onChange={handleChange}
          rows={2}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          required
        />
      </div>

      {/* Notas */}
      <div className="space-y-1">
        <label className="text-sm font-medium">
          Notas <span className="text-muted-foreground">(opcional)</span>
        </label>
        <textarea
          name="notas"
          value={form.notas}
          onChange={handleChange}
          rows={2}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar evolución'}
        </Button>
      </div>
    </form>
  )
}
