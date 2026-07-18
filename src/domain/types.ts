export const CategoriaCosa = {
  Comida: 'comida',
  Sitio: 'sitio',
  Persona: 'persona',
  Foto: 'foto',
  Experiencia: 'experiencia',
} as const;

export type CategoriaCosa = (typeof CategoriaCosa)[keyof typeof CategoriaCosa];

export interface CosaPosible {
  id: string;
  nombre: string;
  descripcion?: string;
  categoria: CategoriaCosa;
  sinGluten?: boolean;
}

export interface Etapa {
  id: string;
  numero: number;
  ciudad: string;
  pais: string;
  cosasPosibles: CosaPosible[];
}

export interface Nota {
  id: string;
  etapaId: string;
  texto: string;
  creadaEn: string;
}

export interface NotaConScore extends Nota {
  score: number;
}
