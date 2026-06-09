import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'
import { EstadoCitaLabel, type Cita } from '../../api/citasApi'

interface Props {
  citas: Cita[]
  onEditar: (cita: Cita) => void
  onCancelar: (cita: Cita) => void
}

const ESTADO_BADGE: Record<number, string> = {
  1: 'bg-yellow-500/20 text-yellow-400',  // Pendiente
  2: 'bg-blue-500/20 text-blue-400',      // Confirmada
  3: 'bg-red-500/20 text-red-400',        // Cancelada
  4: 'bg-green-500/20 text-green-400',    // Completada
  5: 'bg-zinc-500/20 text-zinc-400',      // No asistió
}

export function ListaCitas({ citas, onEditar, onCancelar }: Props) {
  const [filtroFecha, setFiltroFecha] = useState('')
  const [filtroPaciente, setFiltroPaciente] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')

  const filtradas = citas.filter(c => {
    const matchFecha = !filtroFecha || c.fechaHora.startsWith(filtroFecha)
    const matchPaciente = !filtroPaciente ||
      c.nombrePaciente.toLowerCase().includes(filtroPaciente.toLowerCase())
    const matchEstado = !filtroEstado || String(c.estado) === filtroEstado
    return matchFecha && matchPaciente && matchEstado
  })

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap gap-3">
        <input
          type="date"
          value={filtroFecha}
          onChange={e => setFiltroFecha(e.target.value)}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="text"
          value={filtroPaciente}
          onChange={e => setFiltroPaciente(e.target.value)}
          placeholder="Filtrar por paciente"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <select
          value={filtroEstado}
          onChange={e => setFiltroEstado(e.target.value)}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Todos los estados</option>
          <option value="1">Pendiente</option>
          <option value="2">Confirmada</option>
          <option value="3">Cancelada</option>
          <option value="4">Completada</option>
          <option value="5">No asistió</option>
        </select>
      </div>

      {/* Tabla */}
      {filtradas.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-8">
          No hay citas que coincidan con los filtros.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Paciente</th>
                <th className="px-4 py-3 text-left font-medium">Fecha y hora</th>
                <th className="px-4 py-3 text-left font-medium">Motivo</th>
                <th className="px-4 py-3 text-left font-medium">Médico</th>
                <th className="px-4 py-3 text-left font-medium">Estado</th>
                <th className="px-4 py-3 text-left font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtradas.map(cita => (
                <tr key={cita.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">{cita.nombrePaciente}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(cita.fechaHora).toLocaleString('es-ES')}
                  </td>
                  <td className="px-4 py-3 max-w-xs truncate">{cita.motivo}</td>
                  <td className="px-4 py-3">{cita.nombreDoctor}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${ESTADO_BADGE[cita.estado] ?? ''}`}>
                      {EstadoCitaLabel[cita.estado] ?? cita.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => onEditar(cita)}
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      {cita.estado !== 3 && (
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => onCancelar(cita)}
                          title="Cancelar cita"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
