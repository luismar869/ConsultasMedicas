import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { Button } from '../components/ui/button'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { ErrorAlert } from '../components/common/ErrorAlert'
import { ListaCitas } from '../components/citas/ListaCitas'
import { FormularioCita } from '../components/citas/FormularioCita'
import { useCitas } from '../hooks/useCitas'
import { EstadoCita } from '../api/citasApi'
import type { Cita, CrearCitaPayload, ActualizarCitaPayload } from '../api/citasApi'

type Modal = { mode: 'crear' } | { mode: 'editar'; cita: Cita } | null

export function CitasPage() {
  const { citas, loading, error, crear, actualizar, cancelar, setError } = useCitas()
  const [modal, setModal] = useState<Modal>(null)
  const [confirmando, setConfirmando] = useState<Cita | null>(null)

  const handleSubmit = async (data: CrearCitaPayload | ActualizarCitaPayload) => {
    try {
      if (modal?.mode === 'editar') {
        await actualizar(modal.cita.id, data as ActualizarCitaPayload)
      } else {
        await crear(data as CrearCitaPayload)
      }
      setModal(null)
    } catch {
      // error ya seteado en el hook
    }
  }

  const handleConfirmarCancelacion = async () => {
    if (!confirmando) return
    try {
      await cancelar(confirmando.id)
    } catch {
      // error ya seteado
    }
    setConfirmando(null)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Citas médicas</h1>
          <p className="text-sm text-muted-foreground">Gestión de citas del sistema</p>
        </div>
        <Button onClick={() => setModal({ mode: 'crear' })}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Nueva cita
        </Button>
      </div>

      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

      {loading && citas.length === 0 ? (
        <LoadingSpinner text="Cargando citas..." />
      ) : (
        <ListaCitas
          citas={citas}
          onEditar={cita => setModal({ mode: 'editar', cita })}
          onCancelar={cita => setConfirmando(cita)}
        />
      )}

      {/* Modal crear/editar */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4">
              {modal.mode === 'crear' ? 'Nueva cita' : 'Editar cita'}
            </h2>
            <FormularioCita
              cita={modal.mode === 'editar' ? modal.cita : undefined}
              onSubmit={handleSubmit}
              onCancel={() => setModal(null)}
              loading={loading}
            />
          </div>
        </div>
      )}

      {/* Modal confirmación cancelación */}
      {confirmando && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-semibold">Cancelar cita</h2>
            <p className="text-sm text-muted-foreground">
              ¿Estás seguro de que deseas cancelar la cita de{' '}
              <strong>{confirmando.nombrePaciente}</strong>?
              Esta acción cambiará el estado a &quot;Cancelada&quot;.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setConfirmando(null)} disabled={loading}>
                No, mantener
              </Button>
              <Button variant="destructive" onClick={handleConfirmarCancelacion} disabled={loading}>
                {loading ? 'Cancelando...' : 'Sí, cancelar'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
