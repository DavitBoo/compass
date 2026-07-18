// URL base del backend.
// En producción viene de VITE_API_URL (Vercel). En local queda vacía a propósito:
// así las llamadas salen como rutas relativas (/api/etapas) y las resuelve el proxy de Vite.
// Se quitan las barras finales para que `BASE_URL + '/api/...'` nunca genere '//api/...'.
export const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');
