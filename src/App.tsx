import { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { ThemeToggle } from './components/ThemeToggle';
import { EtapaCard } from './components/EtapaCard';
import { etapasMock } from './data/mocks';

export default function App() {
  const [dark, setDark] = useState(false);
  const [etapaIdx, setEtapaIdx] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const etapa = etapasMock[etapaIdx];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-dot">
            <Compass size={16} strokeWidth={2.5} />
          </div>
          <span className="brand-name">Compass</span>
        </div>

        <nav className="etapa-nav">
          {etapasMock.map((e, i) => (
            <button
              key={e.id}
              className={`etapa-nav-btn ${i === etapaIdx ? 'etapa-nav-btn--active' : ''}`}
              onClick={() => setEtapaIdx(i)}
            >
              {e.ciudad}
            </button>
          ))}
        </nav>

        <ThemeToggle dark={dark} onToggle={() => setDark((d) => !d)} />
      </header>

      <main className="main">
        <EtapaCard key={etapa.id} etapa={etapa} />
      </main>
    </div>
  );
}
