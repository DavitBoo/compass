import { Sun, Moon } from 'lucide-react';

interface Props {
  dark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ dark, onToggle }: Props) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label="Cambiar tema">
      {dark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{dark ? 'Claro' : 'Oscuro'}</span>
    </button>
  );
}
