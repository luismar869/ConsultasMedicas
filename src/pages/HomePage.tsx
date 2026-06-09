import { Link } from 'react-router'
import { CalendarDays, ClipboardList } from 'lucide-react'

export function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Sistema de Gestión Clínica</h1>
        <p className="text-muted-foreground">Administra citas médicas e historiales clínicos de pacientes</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/citas"
          className="group rounded-xl border border-border bg-card p-6 hover:border-primary transition-colors space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-3">
              <CalendarDays className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">Citas médicas</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Registra, consulta, edita y cancela citas médicas. Filtra por fecha, paciente o estado.
          </p>
        </Link>

        <Link
          to="/historial"
          className="group rounded-xl border border-border bg-card p-6 hover:border-primary transition-colors space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-3">
              <ClipboardList className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">Historial clínico</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Consulta el historial completo de evoluciones de cada paciente y agrega nuevos registros.
          </p>
        </Link>
      </div>
    </div>
  )
}
