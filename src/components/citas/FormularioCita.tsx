import { useState, useEffect } from 'react'
import { Button } from '../ui/button'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { obtenerPacientesActivos, type Paciente } from '../../api/pacientesApi'
import { obtenerDoctoresActivos, type Doctor } from '../../api/doctoresApi'
import { fechaNoEsPasada, motivoValido } from '../../utils/validaciones'
import { EstadoCita, type Cita, type CrearCitaPayload, type ActualizarCitaPayload } from '../../api/citasApi'

interface Props {
  cita?: Cita
  onSubmit: (data: CrearCitaPayload | ActualizarCitaPayload) => Promise<void>
  onCancel: () => void
  loading: boolean
}

const ESTADOS = [
  { value: EstadoCita.Pendiente, label: 'Pendiente' },
  { value: EstadoCita.Confirmada, label: 'Confirmada' },
  { value: EstadoCita.Cancelada, label: 'Cancelada' },
  { value: EstadoCita.Completada, label: 'Completada' },
  { value: EstadoCita.NoAsistio, label: 'No asistió' },
]

export function FormularioCita({ cita, onSubmit, onCancel, loading }: Props) {
  const [pacientes, setPacientes] = useState<Paciente[]>([])
  const [doctores, setDoctores] = useState<Doctor[]>([])
  const [loadingCatalogos, setLoadingCatalogos] = useState(true)
  const [formError, setFormError] = useState<string | null>(null)

  const [form, setForm] = useState({
    idPaciente: cita ? 0 : 0,          // solo editable al crear
    idDoctor: cita?.idDoctor ?? 0,
    fechaHora: cita?.fechaHora ? cita.fechaHora.slice(0, 16) : '',
    motivo: cita?.motivo ?? '',
    notas: cita?.notas ?? '',
    estado: cita?.estado ?? EstadoCita.Pendiente,
  })

  useEffect(() => {
    Promise.all([obtenerPacientesActivos(), obtenerDoctoresActivos()])
      .then(([resPac, resDoc]) => {
        setPacientes(resPac.data)
        setDoctores(resDoc.data)
      })
      .catch(() => setFormError('No se pudieron cargar los catálogos.'))
      .finally(() => setLoadingCatalogos(false))
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    const numFields = ['idPaciente', 'idDoctor', 'estado']
    setForm(prev => ({
      ...prev,
      [name]: numFields.includes(name) ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    if (!cita && !form.idPaciente) return setFormError('Selecciona un paciente.')
    if (!form.idDoctor) return setFormError('Selecciona un médico.')
    if (!motivoValido(form.motivo)) return setFormError('El motivo debe tener al menos 5 caracteres.')
    if (!form.fechaHora) return setFormError('La fecha y hora son requeridas.')
    if (!cita && !fechaNoEsPasada(form.fechaHora)) {
      return setFormError('La fecha de la cita no puede ser en el pasado.')
    }

    const fechaISO = new Date(form.fechaHora).toISOString()

    if (cita) {
      const payload: ActualizarCitaPayload = {
        id: cita.id,
        fechaHora: fechaISO,
        motivo: form.motivo,
        notas: form.notas,
        estado: form.estado,
        idDoctor: form.idDoctor,
      }
      await onSubmit(payload)
    } else {
      const payload: CrearCitaPayload = {
        fechaHora: fechaISO,
        motivo: form.motivo,
        notas: form.notas,
        estado: form.estado,
        idPaciente: form.idPaciente,
        idDoctor: form.idDoctor,
      }
      await onSubmit(payload)
    }
  }

  if (loadingCatalogos) return <LoadingSpinner text="Cargando catálogos..." />

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && <ErrorAlert message={formError} onClose={() => setFormError(null)} />}

      {/* Paciente — solo al crear */}
      {!cita && (
        <div className="space-y-1">
          <label className="text-sm font-medium">Paciente</label>
          <select
            name="idPaciente"
            value={form.idPaciente}
            onChange={handleChange}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            <option value={0}>Selecciona un paciente</option>
            {pacientes.map(p => (
              <option key={p.id} value={p.id}>
                {p.nombres} {p.apellidos}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Médico */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Médico asignado</label>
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

      {/* Fecha y hora */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Fecha y hora</label>
        <input
          type="datetime-local"
          name="fechaHora"
          value={form.fechaHora}
          onChange={handleChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      {/* Motivo */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Motivo</label>
        <textarea
          name="motivo"
          value={form.motivo}
          onChange={handleChange}
          rows={3}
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

      {/* Estado */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Estado</label>
        <select
          name="estado"
          value={form.estado}
          onChange={handleChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {ESTADOS.map(e => (
            <option key={e.value} value={e.value}>{e.label}</option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Guardando...' : cita ? 'Actualizar' : 'Crear cita'}
        </Button>
      </div>
    </form>
  )
}
