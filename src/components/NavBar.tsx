import { NavLink } from 'react-router'
import { CalendarDays, ClipboardList, House } from 'lucide-react'

export const Navbar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary/20 text-primary'
        : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
    }`

  return (
    <nav className="bg-card border-b border-zinc-800 sticky top-0 z-10">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-bold text-primary hover:opacity-80 transition-opacity">
          Gestión Clínica
        </NavLink>

        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            <House className="h-4 w-4" />
            Inicio
          </NavLink>
          <NavLink to="/citas" className={linkClass}>
            <CalendarDays className="h-4 w-4" />
            Citas
          </NavLink>
          <NavLink to="/historial" className={linkClass}>
            <ClipboardList className="h-4 w-4" />
            Historial
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
