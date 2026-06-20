import { useState } from 'react';
import type { CosaPosible, CategoriaCosa } from '../domain/types';
import { CategoriaCosa as Cat } from '../domain/types';

type CosaData = Omit<CosaPosible, 'id'>;

interface Props {
  inicial?: CosaData;
  onGuardar: (data: CosaData) => void;
  onCancelar: () => void;
}

const CATEGORIAS: { valor: CategoriaCosa; etiqueta: string }[] = [
  { valor: Cat.Sitio, etiqueta: 'Sitio' },
  { valor: Cat.Comida, etiqueta: 'Comida' },
  { valor: Cat.Foto, etiqueta: 'Foto' },
  { valor: Cat.Persona, etiqueta: 'Persona' },
  { valor: Cat.Experiencia, etiqueta: 'Experiencia' },
];

export function CosaPosibleForm({ inicial, onGuardar, onCancelar }: Props) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? '');
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? '');
  const [categoria, setCategoria] = useState<CategoriaCosa>(inicial?.categoria ?? Cat.Sitio);
  const [sinGluten, setSinGluten] = useState(inicial?.sinGluten ?? false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return;
    onGuardar({
      nombre: nombre.trim(),
      descripcion: descripcion.trim() || undefined,
      categoria,
      sinGluten: categoria === Cat.Comida ? sinGluten : undefined,
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label className="form-label">Nombre</label>
        <input
          className="form-input"
          type="text"
          placeholder="ej. Gran Bazar de Estambul"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          autoFocus
        />
      </div>
      <div className="form-field">
        <label className="form-label">
          Descripción <span className="form-opt">(opcional)</span>
        </label>
        <input
          className="form-input"
          type="text"
          placeholder="Notas rápidas…"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label className="form-label">Categoría</label>
        <select
          className="form-select"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value as CategoriaCosa)}
        >
          {CATEGORIAS.map(({ valor, etiqueta }) => (
            <option key={valor} value={valor}>{etiqueta}</option>
          ))}
        </select>
      </div>
      {categoria === Cat.Comida && (
        <label className="form-checkbox-row">
          <input
            type="checkbox"
            checked={sinGluten}
            onChange={(e) => setSinGluten(e.target.checked)}
          />
          <span>Sin gluten confirmado</span>
        </label>
      )}
      <div className="form-actions">
        <button type="button" className="btn-ghost" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          {inicial ? 'Guardar cambios' : 'Añadir'}
        </button>
      </div>
    </form>
  );
}
