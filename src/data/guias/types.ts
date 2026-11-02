// Contrato de datos de las páginas temáticas (guías) en español.
// Cada guía se sirve en /<slug>/ mediante la ruta dinámica src/pages/[slug].astro.
export type Prioridad = 'P0' | 'P1' | 'P2';
export type Grupo = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type GuiaBloque =
  | { tipo: 'parrafo'; html: string }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'pasos'; items: { titulo: string; texto: string }[] }
  | { tipo: 'tabla'; encabezados: string[]; filas: string[][] }
  | { tipo: 'aviso'; html: string }
  | { tipo: 'tarjetas'; items: { titulo: string; texto: string }[] };

export interface GuiaSeccion {
  id: string;
  h2: string;
  bloques: GuiaBloque[];
}

export interface GuiaFuente {
  titulo: string;
  texto?: string;
  href: string;
}

export interface GuiaFaq {
  q: string;
  a: string;
}

export interface GuiaPage {
  /** Ruta final: /<slug>/ */
  slug: string;
  grupo: Grupo;
  prioridad: Prioridad;
  /** Etiqueta visible del grupo (migas de pan e índice). */
  grupoTitulo: string;
  /** <title> del documento. */
  titulo: string;
  /** <meta name="description">. */
  descripcion: string;
  /** Único H1 de la página. */
  h1: string;
  /** Párrafo de entrada (admite <strong> y <a> internos). */
  entradilla: string;
  /** Fecha de última revisión editorial, formato ISO (YYYY-MM-DD). */
  actualizado: string;
  /** Imagen local existente (opcional). */
  imagen?: string;
  imagenAlt?: string;
  secciones: GuiaSeccion[];
  faq?: GuiaFaq[];
  fuentes: GuiaFuente[];
  /** Slugs de guías relacionadas para el enlazado interno. */
  relacionadas: string[];
  /** 'atraccion' añade marcado TouristAttraction; 'guia' solo Article/WebPage. */
  tipo: 'guia' | 'atraccion';
}
