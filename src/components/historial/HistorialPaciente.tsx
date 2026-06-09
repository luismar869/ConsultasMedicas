import { useState, useEffect } from 'react'
import { PlusCircle, AlertCircle } from 'lucide-react'
import { Button } from '../ui/button'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { ErrorAlert } from '../common/ErrorAlert'
import { ListaEvoluciones } from './ListaEvoluciones'
import { NuevaEvolucion } from './NuevaEvolucion'
import { useEvoluciones } from '../../hooks/useEvoluciones'
import { obtenerPacientesActivos, type Paciente } from '../../api/pacientesApi'
import type { CrearEvolucionPayload } from '../../api/evolucionesApi'

export function HistorialPaciente() {
  const [pacientes, setPacientes] = useState<Paciente[]>([])
  const [loadingPacientes, setLoadingPacientes] = useState(true)
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState<number>(0)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const { evoluciones, historias, loading, error, cargarHistorial, agregar, setError } =
    useEvoluciones()

  useEffect(() => {
    obtenerPacientesActivos()
      .then(r => setPacientes(r.data))
      .catch(() => {})
      .finally(() => setLoadingPacientes(false))
  }, [])

  const handleSeleccionarPaciente = (id: number) => {
    setPacienteSeleccionado(id)
    setMostrarFormulario(false)
    if (id) cargarHistorial(id)
  }

  const handleAgregarEvolucion = async (data: CrearEvolucionPayload) => {
    await agregar(data)
    setMostrarFormulario(false)
  }

  // ID de la historia clínica del paciente (necesario para crear evoluciones)
  const idHistoriaClinica = historias.length > 0 ? historias[0].id : null

  const pacienteActual = pacientes.find(p => p.id === pacienteSeleccionado)

  return (
    <div className="space-y-6">
      {/* Selector de paciente */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Seleccionar paciente</label>
        {loadingPacientes ? (
          <LoadingSpinner text="Cargando pacientes..." />
        ) : (
          <select
            value={pacienteSeleccionado}
            onChange={e => handleSeleccionarPaciente(Number(e.target.value))}
            className="w-full max-w-sm rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value={0}>Selecciona un paciente</option>
            {pacientes.map(p => (
              <option key={p.id} value={p.id}>
                {p.nombres} {p.apellidos}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Historial */}
      {pacienteSeleccionado > 0 && (
        <div className="space-y-4">
          {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

          {/* Cabecera */}
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              Historial — {pacienteActual?.nombres} {pacienteActual?.apellidos}
            </h3>
            {!mostrarFormulario && !loading && (
              idHistoriaClinica ? (
                <Button size="sm" onClick={() => setMostrarFormulario(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Agregar evolución
                </Button>
              ) : (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <AlertCircle className="h-4 w-4" />
                  Sin historia clínica registrada
                </div>
              )
            )}
          </div>

          {/* Formulario nueva evolución */}
          {mostrarFormulario && idHistoriaClinica && (
            <div className="rounded-lg border border-border p-4">
              <h4 className="font-medium mb-4">Nueva evolución</h4>
              <NuevaEvolucion
                idHistoriaClinica={idHistoriaClinica}
                onSubmit={handleAgregarEvolucion}
                onCancel={() => setMostrarFormulario(false)}
                loading={loading}
              />
            </div>
          )}

          {/* Lista de evoluciones */}
          {loading && !mostrarFormulario ? (
            <LoadingSpinner text="Cargando historial..." />
          ) : (
            <ListaEvoluciones evoluciones={evoluciones} />
          )}
        </div>
      )}
    </div>
  )
}
