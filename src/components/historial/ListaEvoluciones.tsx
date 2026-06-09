import { CalendarDays, Stethoscope, User } from 'lucide-react'
import type { Evolucion } from '../../api/evolucionesApi'

interface Props {
  evoluciones: Evolucion[]
}

export function ListaEvoluciones({ evoluciones }: Props) {
  if (evoluciones.length === 0) {
    return (
      <p className="text-center text-sm text-muted-foreground py-8">
        Este paciente no tiene evoluciones registradas.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {evoluciones.map(ev => (
        <div key={ev.id} className="rounded-lg border border-border bg-card p-4 space-y-3">
          {/* Cabecera: fecha + médico */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {new Date(ev.fecha).toLocaleDateString('es-ES', { dateStyle: 'full' })}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {ev.nombreDoctor}
              {ev.especialidadDoctor && (
                <span className="text-xs text-muted-foreground">— {ev.especialidadDoctor}</span>
              )}
            </span>
          </div>

          {/* Diagnóstico y tratamiento */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground mb-1">
                <Stethoscope className="h-3 w-3" />
                Diagnóstico
              </div>
              <p className="text-sm">{ev.diagnostico}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Tratamiento</p>
              <p className="text-sm">{ev.tratamiento}</p>
            </div>
          </div>

          {/* Notas */}
          {ev.notas && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Notas adicionales</p>
              <p className="text-sm text-muted-foreground">{ev.notas}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
