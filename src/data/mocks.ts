import type { Etapa } from '../domain/types';
import { CategoriaCosa } from '../domain/types';

export const etapasMock: Etapa[] = [
  {
    id: 'almaty',
    numero: 3,
    ciudad: 'Almatý',
    pais: 'Kazajistán',
    cosasPosibles: [
      {
        id: 'a1',
        nombre: 'Café Nargiz — menú sin gluten confirmado',
        descripcion: 'Lo recomendó una celíaca alemana en el hostel.',
        categoria: CategoriaCosa.Comida,
        sinGluten: true,
      },
      {
        id: 'a2',
        nombre: 'Big Almaty Lake al amanecer',
        descripcion: 'Lago glaciar a 2500m. Ir antes de las 8h para evitar el tráfico.',
        categoria: CategoriaCosa.Sitio,
      },
      {
        id: 'a3',
        nombre: 'Parque Panfilov y catedral de madera',
        categoria: CategoriaCosa.Sitio,
      },
      {
        id: 'a4',
        nombre: 'Foto: reflejos del lago al atardecer',
        descripcion: 'La luz cae perfecta hacia las 18h desde el mirador oeste.',
        categoria: CategoriaCosa.Foto,
      },
      {
        id: 'a5',
        nombre: 'Bazar Zeleny — sección de especias',
        descripcion: 'Comino negro kazajo, preguntar siempre si hay gluten oculto.',
        categoria: CategoriaCosa.Sitio,
      },
      {
        id: 'a6',
        nombre: 'Kanat, fotógrafo local de montaña',
        descripcion: 'Le conocí en el tren. Me dijo que me podía llevar a Charyn.',
        categoria: CategoriaCosa.Persona,
      },
      {
        id: 'a7',
        nombre: 'Lagman sin soja (versión kazaja con arroz)',
        descripcion: 'Pedir explícitamente sin salsa de soja.',
        categoria: CategoriaCosa.Comida,
        sinGluten: true,
      },
      {
        id: 'a8',
        nombre: 'Escalar Kok-Tobe con la bici de alquiler',
        categoria: CategoriaCosa.Experiencia,
      },
    ],
  },
  {
    id: 'tashkent',
    numero: 5,
    ciudad: 'Taskent',
    pais: 'Uzbekistán',
    cosasPosibles: [
      {
        id: 't1',
        nombre: 'Plov en Besh Qozon — sin trigo confirmado',
        descripcion: 'El auténtico plov uzbeko es arroz puro. Este local lo confirma.',
        categoria: CategoriaCosa.Comida,
        sinGluten: true,
      },
      {
        id: 't2',
        nombre: 'Metro de Tashkent — estación Kosmonavtlar',
        descripcion: 'El metro más bonito de Asia Central. Mosaicos espaciales soviéticos.',
        categoria: CategoriaCosa.Sitio,
      },
      {
        id: 't3',
        nombre: 'Foto: luz de tarde en Hazrat Imam Square',
        descripcion: 'La madrasa azul con luz lateral hacia las 16h.',
        categoria: CategoriaCosa.Foto,
      },
      {
        id: 't4',
        nombre: 'Bazar Chorsu — vuelta completa sin comprar nada',
        descripcion: 'Solo mirar y orientarse. Para volver a comprar al día siguiente.',
        categoria: CategoriaCosa.Sitio,
      },
      {
        id: 't5',
        nombre: 'Dilorom, guía de la galería de arte',
        descripcion: 'Me dio su contacto para una visita privada antes de abrir.',
        categoria: CategoriaCosa.Persona,
      },
      {
        id: 't6',
        nombre: 'Probar el chuchvara (dumpling uzbeko) — preguntar por la masa',
        descripcion: 'A veces llevan harina de trigo. Verificar ingredientes.',
        categoria: CategoriaCosa.Comida,
        sinGluten: false,
      },
      {
        id: 't7',
        nombre: 'Meditar en el jardín del parque Amir Timur al amanecer',
        categoria: CategoriaCosa.Experiencia,
      },
    ],
  },
];
