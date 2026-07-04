export interface ResultadoGluten {
  seguro: boolean;
  nivel: 'seguro' | 'dudoso' | 'peligroso';
  explicacion: string;
}

export interface IGlutenEvaluador {
  evaluar(plato: string, descripcion?: string): Promise<ResultadoGluten>;
}
