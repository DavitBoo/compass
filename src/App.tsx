import { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { CompassProvider } from './context/CompassContext';
import { ThemeToggle } from './components/ThemeToggle';
import { ListaEtapas } from './views/ListaEtapas';
import { DetalleEtapa } from './views/DetalleEtapa';

type Vista =
  | { tipo: 'lista' }
  | { tipo: 'detalle'; etapaId: string };

export default function App() {
  const [dark, setDark] = useState(false);
  const [vista, setVista] = useState<Vista>({ tipo: 'lista' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <CompassProvider>
      <div className="app">
        <header className="topbar">
          <button
            className="brand brand-btn"
            onClick={() => setVista({ tipo: 'lista' })}
            aria-label="Ir a inicio"
          >
            <div className="brand-dot">
              <Compass size={16} strokeWidth={2.5} />
            </div>
            <span className="brand-name">Compass</span>
          </button>

          <ThemeToggle dark={dark} onToggle={() => setDark((d) => !d)} />
        </header>

        <main className="main">
          {vista.tipo === 'lista' && (
            <ListaEtapas onVerDetalle={(id) => setVista({ tipo: 'detalle', etapaId: id })} />
          )}
          {vista.tipo === 'detalle' && (
            <DetalleEtapa
              etapaId={vista.etapaId}
              onVolver={() => setVista({ tipo: 'lista' })}
            />
          )}
        </main>
      </div>
    </CompassProvider>
  );
}
