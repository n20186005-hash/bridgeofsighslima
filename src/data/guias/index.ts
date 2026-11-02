// Registro único de las 40 guías temáticas en español.
// Agrega los grupos A–F y expone utilidades de consulta para la portada,
// la ruta dinámica y el enlazado interno.
import type { GuiaPage, Grupo } from './types';
import { historia } from './historia';
import { visita } from './visita';
import { transporte } from './transporte';
import { atracciones } from './atracciones';
import { cultura } from './cultura';
import { gastronomia } from './gastronomia';
import { rutas } from './rutas';

export type { GuiaPage, GuiaSeccion, GuiaBloque, GuiaFuente, Prioridad, Grupo } from './types';

export const grupos: { letra: Grupo; titulo: string; descripcion: string }[] = [
  { letra: 'A', titulo: 'Historia y cultura', descripcion: 'El puente, su construcción, su restauración de 2026 y su huella musical.' },
  { letra: 'B', titulo: 'Antes de ir', descripcion: 'Horarios, mejor momento, fotografía, visita nocturna, niños, accesibilidad y clima.' },
  { letra: 'C', titulo: 'Cómo llegar', descripcion: 'Rutas desde Miraflores, el Centro de Lima, el aeropuerto, el Metropolitano y opciones de estacionamiento.' },
  { letra: 'D', titulo: 'Lugares del entorno', descripcion: 'Bajada de Baños, Ermita, parques, miradores, museos, arte urbano y malecón.' },
  { letra: 'E', titulo: 'Comer y beber', descripcion: 'Restaurantes, cafeterías, desayunos, anticuchos, picarones, bares y pisco.' },
  { letra: 'F', titulo: 'Rutas y planes', descripcion: 'Recorridos de 45 minutos, medio día, día completo, atardecer, arte y familias.' }
];

export const guias: GuiaPage[] = [
  ...historia,
  ...visita,
  ...transporte,
  ...atracciones,
  ...cultura,
  ...gastronomia,
  ...rutas
];

const porSlug = new Map(guias.map((g) => [g.slug, g]));

export function getGuia(slug: string): GuiaPage | undefined {
  return porSlug.get(slug);
}

export function guiasPorGrupo(letra: Grupo): GuiaPage[] {
  return guias.filter((g) => g.grupo === letra);
}
