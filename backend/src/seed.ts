import { setServers } from 'node:dns/promises';
setServers(['1.1.1.1', '8.8.8.8']);

import { conectarDB } from './infrastructure/mongodb/db';
import { EtapaModel } from './infrastructure/mongodb/EtapaModel';

const datosIniciales = [
  {
    numero: 3,
    ciudad: 'Almatý',
    pais: 'Kazajistán',
    cosasPosibles: [
      { nombre: 'Café Nargiz — menú sin gluten confirmado', descripcion: 'Lo recomendó una celíaca alemana en el hostel.', categoria: 'comida', sinGluten: true },
      { nombre: 'Big Almaty Lake al amanecer', descripcion: 'Lago glaciar a 2500m. Ir antes de las 8h para evitar el tráfico.', categoria: 'sitio' },
      { nombre: 'Parque Panfilov y catedral de madera', categoria: 'sitio' },
      { nombre: 'Foto: reflejos del lago al atardecer', descripcion: 'La luz cae perfecta hacia las 18h desde el mirador oeste.', categoria: 'foto' },
      { nombre: 'Bazar Zeleny — sección de especias', descripcion: 'Comino negro kazajo, preguntar siempre si hay gluten oculto.', categoria: 'sitio' },
      { nombre: 'Kanat, fotógrafo local de montaña', descripcion: 'Le conocí en el tren. Me dijo que me podía llevar a Charyn.', categoria: 'persona' },
      { nombre: 'Lagman sin soja (versión kazaja con arroz)', descripcion: 'Pedir explícitamente sin salsa de soja.', categoria: 'comida', sinGluten: true },
      { nombre: 'Escalar Kok-Tobe con la bici de alquiler', categoria: 'experiencia' },
    ],
  },
  {
    numero: 5,
    ciudad: 'Taskent',
    pais: 'Uzbekistán',
    cosasPosibles: [
      { nombre: 'Plov en Besh Qozon — sin trigo confirmado', descripcion: 'El auténtico plov uzbeko es arroz puro. Este local lo confirma.', categoria: 'comida', sinGluten: true },
      { nombre: 'Metro de Tashkent — estación Kosmonavtlar', descripcion: 'El metro más bonito de Asia Central. Mosaicos espaciales soviéticos.', categoria: 'sitio' },
      { nombre: 'Foto: luz de tarde en Hazrat Imam Square', descripcion: 'La madrasa azul con luz lateral hacia las 16h.', categoria: 'foto' },
      { nombre: 'Bazar Chorsu — vuelta completa sin comprar nada', descripcion: 'Solo mirar y orientarse. Para volver a comprar al día siguiente.', categoria: 'sitio' },
      { nombre: 'Dilorom, guía de la galería de arte', descripcion: 'Me dio su contacto para una visita privada antes de abrir.', categoria: 'persona' },
      { nombre: 'Probar el chuchvara (dumpling uzbeko) — preguntar por la masa', descripcion: 'A veces llevan harina de trigo. Verificar ingredientes.', categoria: 'comida', sinGluten: false },
      { nombre: 'Meditar en el jardín del parque Amir Timur al amanecer', categoria: 'experiencia' },
    ],
  },
];

async function seed() {
  await conectarDB();
  const total = await EtapaModel.countDocuments();
  if (total > 0) {
    console.log(`Ya hay ${total} etapas en la BD. Seed omitido.`);
    process.exit(0);
  }
  await EtapaModel.insertMany(datosIniciales);
  console.log('Seed completado: Almatý y Taskent insertadas.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Error en seed:', err);
  process.exit(1);
});
