# CLAUDE.md — Compass

> Memoria del proyecto. Léelo entero antes de hacer nada en cada sesión.
> Es la fuente de verdad sobre qué es Compass, cómo se construye y en qué punto estamos.

---

## 0. Cómo trabajar en este repo (instrucciones para el agente)

- **Idioma:** habla siempre en español con el desarrollador.
- **Perfil del dev:** controla bien React, TypeScript, Express y GitHub. Es nuevo o flojo en: arquitectura hexagonal, MongoDB, GCP/Cloud Run, IA/agentes (LangChain/LangGraph), embeddings y React Native. Cuando toques esas áreas, **explica el porqué**, no solo el cómo. El objetivo del proyecto es que él aprenda todo el stack entendiéndolo, no que tú lo hagas rápido por él.
- **Ritmo:** este es un proyecto de aprendizaje progresivo por fases. No te adelantes a fases futuras ni metas tecnología antes de que la fase la pida. Cada pieza entra cuando una necesidad real la justifica.
- **Riesgo conocido del dev:** tiende a dispersarse y a no terminar. Por eso: una cosa a la vez, cada fase termina con algo que funciona y se puede enseñar. Si se desvía hacia "y si añadimos X", recuérdale amablemente el alcance de la fase actual.
- **Antes de programar algo nuevo:** explica brevemente el plan, espera validación, luego construye.
- **No sobre-ingenierices.** En fases tempranas, código simple y claro. La arquitectura limpia llega en la Fase 2 a propósito, refactorizando — no desde el día uno.
- **Mantén este archivo vivo:** cuando se complete un hito o una fase, actualiza la sección "Estado actual" más abajo.

---

## 1. Qué es Compass

Un **segundo cerebro accionable para viajeros de larga duración**, que arranca enfocado en un viaje concreto: **Ulan Bator → Serbia** por tierra (Kazajistán, Uzbekistán, Georgia, Armenia, Turquía, Grecia…).

El problema que resuelve no es "tomar notas". El dev ya acumula notas de sobra y no las convierte en acción. Compass hace lo contrario a sus apps fallidas: **fuerza el paso de la posibilidad a la acción.**

### El usuario (importa para cada decisión de producto)
- Celíaco estricto → comer seguro sin gluten cruzando Asia Central es un problema real y serio.
- "Coleccionista de posibilidades": mantiene listas enormes (214 habilidades, libros, canciones) y **las somete a sorteo** para decidir qué hacer. Esa mecánica de sorteo es la firma del producto.
- Le cuesta decidir ("me gustan demasiadas cosas") y a veces terminar.
- Disciplinado en hábitos (medita, calistenia, ritmos circadianos, bici).
- Le satisface enseñar/ayudar y crear. Tiene fotografía de viaje en Instagram y un blog abandonado (2 artículos).

### Qué hace Compass, en concreto
Registra en qué etapa del viaje estás y qué necesitas resolver hoy (comida segura, dónde dormir, qué ver). En vez de darte 40 opciones, **filtra y prioriza** — y con la mecánica de **sorteo** elige por ti cuando no sabes decidir. Captura notas/fotos sobre la marcha y, al cerrar una etapa, **te devuelve un borrador de post/artículo** ya redactado a partir de lo vivido (alimenta el blog que nunca termina).

---

## 2. Stack objetivo

El proyecto existe para aprender y poner a prueba todo esto:

- **Frontend:** React + TypeScript (Vite). Más adelante React Native / Expo.
- **Backend:** Node.js + Express + TypeScript.
- **Datos:** MongoDB Atlas. Más adelante Atlas Vector Search (embeddings).
- **Arquitectura:** hexagonal (puertos y adaptadores) + POO. Se introduce refactorizando en la Fase 2.
- **Infra:** GCP / Cloud Run, Docker, GitHub Actions (CI/CD).
- **IA / agentes:** Anthropic SDK / OpenAI SDK, LangChain, LangGraph. (Google ADK opcional como comparativa.)
- **Migración:** Angular 16 → React, como ejercicio aislado opcional al final.

---

## 3. Roadmap por fases

Cada fase entrega algo funcionando y desplegable/enseñable. El viaje es a >1 año vista, así que hay tiempo de hacerlo bien; el ritmo es de proyecto paralelo (~8 meses).

| Fase | Objetivo | Entrega | Stack que entra |
|------|----------|---------|-----------------|
| **0** | Esqueleto visible | App React navegable + mecánica de sorteo sobre datos mock | React, TS, Vite |
| **1** | Persistencia | Full-stack: el frontend habla con una API real y los datos persisten | Express, MongoDB Atlas |
| **2** | Arquitectura | Mismo comportamiento, refactor a hexagonal con dominio testeado | Hexagonal, POO, tests |
| **3** | Despliegue | Compass en una URL pública, deploy automático en cada push | GCP, Cloud Run, Docker, GitHub Actions |
| **4** | Primera IA | Evalúa si un plato es seguro para celíacos (1 llamada, vía puerto) | Anthropic/OpenAI SDK |
| **5** | Memoria semántica | Búsqueda semántica sobre tus notas ("qué apunté sobre X") | Embeddings, Atlas Vector Search, RAG |
| **6** | El agente | Flujo capturar → razonar → priorizar → redactar borrador de post | LangGraph, LangChain |
| **7** | Móvil | Compass en el teléfono, captura rápida y consulta offline | React Native, Expo |
| **8** | (opcional) Migración | Un módulo del panel migrado de Angular a React | Angular 16 |

**Regla anti-dispersión:** si en cualquier punto aparece aburrimiento o ganas de empezar otra cosa, la respuesta NO es añadir features nuevas — es desplegar lo que haya y enseñárselo a alguien.

---

## 4. Sistema de diseño

Dirección cerrada con el dev tras varias iteraciones (rechazó lo terroso/artesanal y lo retro). **ADN: fintech limpio, estilo Monzo/Revolut.**

- **Color — una pareja que dialoga:** violeta `#5B21E8` (principal, estructura) + coral `#FF5C39` (contrapunto, energía/acción). Sobre superficies limpias.
- **Tipografía con carácter:** display grande y con peso (General Sans / Switzer, weight ~760, tracking negativo) para titulares como el nombre de la etapa; Inter para cuerpo e interfaz; mono para datos.
- **Forma:** esquinas redondeadas y amables (radio de tarjeta ~20px). Superficies limpias, **sin texturas**. Una sola sombra suave para elevar.
- **Dos modos** (claro y oscuro) calibrados por separado — en oscuro el violeta sube a `#7C3AED` y el coral a `#FF7A5C` para no apagarse. No es el claro invertido.
- **Animación discreta y física:** transiciones 120–180ms, botón que se hunde al pulsar (`scale 0.97`). Única excepción con personalidad: la animación del **sorteo** (tipo ruleta breve antes de fijar la elección).
- **Iconos:** usar Lucide (lucide-react), no emojis.

Los valores exactos están en **`tokens.css`** (en este mismo repo). La referencia visual viva está en **`design-system.html`** — ábrela en el navegador para ver paleta, tipografía y componentes en ambos modos. `tokens.css` es la fuente de verdad de los valores.

---

## 5. FASE 0 — lo que toca ahora

**Objetivo:** ver Compass en pantalla cuanto antes, sin backend. Datos en memoria/mock. Es el terreno conocido del dev (React + TS), pero hecho con intención de estructura limpia desde el front.

### Alcance (y NO más que esto)
- Proyecto React + TypeScript con **Vite**.
- Integrar `tokens.css` como base de estilos (variables CSS) + configurar las fuentes (General Sans + Inter).
- Modelar en TypeScript los tipos del dominio mínimo: `Etapa` (una ciudad/parada) y `CosaPosible` (algo que hacer ahí: sitio, plato seguro sin gluten, persona, foto pendiente). Definir un enum/categoría para el tipo de cosa posible.
- Datos **mock** en memoria: un par de etapas con varias cosas posibles cada una.
- **Pantalla principal:** la tarjeta de una etapa (estilo el componente ya diseñado) mostrando sus cosas posibles, con chips por categoría.
- **Mecánica de sorteo:** botón que, entre las cosas posibles de la etapa (o filtradas por categoría), elige una al azar, con la pequeña animación de ruleta. Es la firma del producto: cuidarla.
- Toggle de modo claro/oscuro (ya que los tokens lo soportan).

### Entrega de la Fase 0
App navegable en local (`npm run dev`), con una o dos etapas mock y el sorteo funcionando y animado. Cero persistencia todavía (recargar resetea) — eso es a propósito; la persistencia es la Fase 1 y crear ese "dolor" motiva el salto.

### Estructura sugerida (mantenerla simple)
- Separar ya `components/` (UI), `domain/` (tipos + lógica pura como el sorteo) y `data/` (mocks). Esto deja el terreno preparado para la hexagonal de la Fase 2 sin sobre-ingeniería ahora.
- La lógica del sorteo va en `domain/`, pura y testeable, no enredada en el componente.

### Cómo arrancar la sesión
1. Lee este archivo entero.
2. Confirma con el dev que vais a por la Fase 0.
3. Propón el plan concreto (comandos, estructura de archivos) y espera validación antes de crear.
4. Construye, arranca el server, y que el dev vea la pantalla.

---

## 6. Estado actual

- [x] Concepto de producto definido.
- [x] Stack y roadmap acordados.
- [x] Sistema de diseño cerrado (`tokens.css` + `design-system.html`).
- [x] **Fase 0 completa (ampliada).** App React + TS en Vite. Tipos de dominio, datos mock, sorteo animado, toggle claro/oscuro. Navegación por estado (`Vista` union type, sin router). CRUD completo en memoria vía `useReducer` + Context. Vistas: `ListaEtapas` y `DetalleEtapa`. Modales para crear/editar/borrar etapas y cosas posibles. Estructura: `domain/` · `data/` · `context/` · `views/` · `components/`. Corre con `npm run dev`.
- [x] **Fase 1 completa.** Full-stack con persistencia real. Backend Express + TypeScript en `backend/`: modelo Mongoose para `Etapa` y `CosaPosible` (con transformación `_id → id`), CRUD completo en `etapa.routes.ts`, conexión a MongoDB Atlas en `db.ts`. Frontend: `CompassContext` reescrito para llamar a la API real vía `fetch`; eliminados los mocks (`data/mocks.ts`) y el reducer (`domain/reducer.ts`). Los datos sobreviven al recargar.
- [x] **Fase 2 completa.** Refactor a arquitectura hexagonal. Backend reorganizado en tres capas: `domain/` (tipos + puerto `IEtapaRepository`), `application/` (`EtapaService` con inyección de dependencias), `infrastructure/` (adaptador MongoDB `EtapaMongoRepository` + adaptador HTTP `etapa.routes.ts`). 10 tests unitarios sobre `EtapaService` con repositorio en memoria (sin MongoDB, 279ms). Mismo comportamiento externo, estructura interna limpia.
- [x] **Fase 3 completa.** Despliegue: backend en Render (Node.js + Express, build TypeScript), frontend en Vercel (Vite estático). CI con GitHub Actions corre los 10 tests del backend en cada push a `main`. Variables de entorno: `MONGODB_URI` y `CORS_ORIGIN` en Render, `VITE_API_URL` en Vercel. Corregidos errores preexistentes de TypeScript en `EtapaModel.ts` y `seed.ts`.
  > **Nota:** el stack original del roadmap para esta fase era Docker + GCP Cloud Run + Artifact Registry. Se adaptó a Render + Vercel por restricción de presupuesto (GCP requiere billing activado aunque el free tier sea gratuito). Si en el futuro hay acceso a billing, vale la pena volver aquí y hacer la migración: añadir los `Dockerfile` para frontend (nginx) y backend (Node multi-stage), crear el Artifact Registry, configurar el workflow de Actions para hacer `docker build → push → gcloud run deploy`. Todo lo demás (hexagonal, puertos, variables de entorno) ya está listo para ese salto.
- [x] **Fase 4 completa.** Primera IA: evaluador de gluten vía puerto hexagonal. Nuevo puerto `IGlutenEvaluador` en `domain/`. Adaptador `GroqGlutenEvaluador` en `infrastructure/ai/` usando `groq-sdk` con modelo `llama-3.3-70b-versatile`. Endpoint `POST /api/evaluar-gluten` en `gluten.routes.ts`. Frontend: botón "¿Seguro?" en tarjetas de `categoria === 'comida'`; muestra resultado con nivel (`seguro`/`dudoso`/`peligroso`) y explicación en español.
  > **Nota:** el proveedor previsto era Anthropic (sin acceso a key) → se intentó Google Gemini (free tier con `limit: 0` en `gemini-2.0-flash`, `gemini-1.5-flash` deprecado en v1beta) → se optó por **Groq** (gratuito, 14.400 req/día, inferencia muy rápida). El puerto `IGlutenEvaluador` no cambió en ningún momento — el adaptador fue la única pieza que se intercambió.
- [x] **Fase 5 completa.** Memoria semántica sobre notas de texto libre. Nueva entidad `Nota` (`etapaId`, `texto`, `creadaEn`) en `domain/types.ts`. Puertos `IEmbeddingProvider` (`generarEmbedding`) e `INotaRepository` (`crear`, `buscarPorEtapa`, `buscarSimilares`). `NotaService` en `application/` genera el embedding vía el puerto antes de guardar o antes de buscar. Adaptador `VoyageEmbeddingProvider` en `infrastructure/ai/` (modelo `voyage-3-lite`, 512 dimensiones, llamada REST directa sin SDK). Adaptador `NotaMongoRepository` con modelo Mongoose `notas` (campo `embedding` oculto con `select: false` en `find()` normales) y `buscarSimilares` vía aggregation `$vectorSearch`. Índice `notas_vector_index` creado a mano en Atlas UI (similitud coseno, 512 dim) — paso manual, no automatizable por código. Endpoints: `POST/GET /api/etapas/:etapaId/notas`, `GET /api/notas/buscar?q=`. Frontend: sección "Notas de esta etapa" en `DetalleEtapa` + nueva vista `BusquedaNotas` (icono lupa en topbar) que muestra resultados con % de afinidad. 3 tests nuevos de `NotaService` con repo en memoria + `IEmbeddingProvider` fake (similitud por vector de palabras clave, sin llamar a Voyage). Probado end-to-end con Playwright: nota creada con un texto y encontrada buscando con palabras totalmente distintas (77% de afinidad), cero errores de consola.
  > **Nota:** Groq (proveedor de la Fase 4) no ofrece embeddings — de ahí Voyage AI, recomendado por Anthropic para RAG. Al configurar la key hubo dos confusiones: pegar una API key de MongoDB Atlas por error (rechazada con mensaje explícito de Voyage) y un prefijo mal copiado (`apa-` en vez de `pa-`); ambas se detectaron probando la key directamente con `curl` contra la API de Voyage antes de tocar el código del backend.
- [ ] Fases 6–8 pendientes. Siguiente: Fase 6 — el agente (LangGraph: capturar → razonar → priorizar → redactar borrador de post).

> Actualiza esta sección al cerrar cada hito.
