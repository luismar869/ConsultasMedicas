import { BrowserRouter, Routes, Route } from 'react-router'
import { Navbar } from './components/NavBar'
import { HomePage } from './pages/HomePage'
import { CitasPage } from './pages/CitasPage'
import { HistorialPage } from './pages/HistorialPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/citas" element={<CitasPage />} />
            <Route path="/historial" element={<HistorialPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
