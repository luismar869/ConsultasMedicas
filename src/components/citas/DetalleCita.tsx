import { EstadoCitaLabel } from '../../api/citasApi'
import type { Cita } from '../../api/citasApi'

interface Props {
  cita: Cita
}

const ESTADO_COLOR: Record<number, string> = {
  1: 'text-yellow-400',
  2: 'text-blue-400',
  3: 'text-red-400',
  4: 'text-green-400',
  5: 'text-zinc-400',
}

export function DetalleCita({ cita }: Props) {
  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Paciente</span>
        <span>{cita.nombrePaciente}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Médico</span>
        <span>{cita.nombreDoctor}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Fecha y hora</span>
        <span>{new Date(cita.fechaHora).toLocaleString('es-ES')}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Estado</span>
        <span className={`font-medium ${ESTADO_COLOR[cita.estado] ?? ''}`}>
          {EstadoCitaLabel[cita.estado] ?? cita.estado}
        </span>
      </div>
      <div className="pt-2">
        <span className="text-muted-foreground block mb-1">Motivo</span>
        <p className="rounded-md bg-muted/30 p-2">{cita.motivo}</p>
      </div>
      {cita.notas && (
        <div>
          <span className="text-muted-foreground block mb-1">Notas</span>
          <p className="rounded-md bg-muted/30 p-2">{cita.notas}</p>
        </div>
      )}
    </div>
  )
}
