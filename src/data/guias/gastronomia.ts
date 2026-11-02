import type { GuiaPage } from './types';

export const gastronomia: GuiaPage[] = [
  {
    slug: 'restaurantes-cerca',
    grupo: 'E',
    prioridad: 'P0',
    grupoTitulo: 'Comer y beber',
    titulo: 'Restaurantes cerca del Puente de los Suspiros, Barranco, Lima',
    descripcion: 'Guía práctica de restaurantes cerca del Puente de los Suspiros, Barranco: cocinas, cevicherías, menús del día y cómo elegir. Sin pagos ni comisiones.',
    h1: 'Restaurantes cerca del Puente de los Suspiros',
    entradilla: 'Si buscas dónde comer cerca del Puente de los Suspiros, esta es una orientación del casco histórico de Barranco y de la Bajada de Baños. Aquí se concentran cevicherías, tabernas, menús del día y cocina contemporánea. El Tío Mario, en Jr. Zepita 214, es una referencia de comida peruana tradicional junto al circuito del puente. Esta guía es informativa y no recibe pagos ni comisiones.',
    actualizado: '2026-11-02',
    imagen: '/images/bajada-de-banos.jpg',
    imagenAlt: 'Calle del casco histórico de Barranco que desciende por la Bajada de Baños hacia el Puente de los Suspiros',
    secciones: [
      {
        id: 'cocinas-y-categorias',
        h2: 'Qué cocinas y categorías se concentran en el barrio',
        bloques: [
          { tipo: 'parrafo', html: 'El centro histórico de Barranco y la <strong>Bajada de Baños</strong> reúnen buena parte de la oferta gastronómica del distrito. La Municipalidad de Barranco presenta la gastronomía como una de las rutas del barrio, y en sus calles conviven propuestas muy distintas entre sí. Antes de elegir, conviene distinguir qué tipo de cocina buscas y a qué hora piensas sentarte a la mesa.' },
          { tipo: 'lista', items: [
            'Cocina peruana tradicional: platos criollos y de fondo, pensados para una comida completa.',
            'Mariscos y cevicherías: ceviche, tiradito y arroz con mariscos, habituales al mediodía.',
            'Tabernas y bares: ambiente relajado, con opciones para picar y beber por la tarde o la noche.',
            'Menús del día: propuestas accesibles, frecuentes en el almuerzo de días laborables.',
            'Cocina contemporánea: cartas de autor y platos más elaborados dentro del casco histórico.'
          ]},
          { tipo: 'tarjetas', items: [
            { titulo: 'Ceviche', texto: 'Pescado fresco curado en jugo de limón con ají, cebolla y sal. Se sirve tradicionalmente al mediodía, cuando el pescado está más fresco.' },
            { titulo: 'Tiradito', texto: 'Láminas de pescado en salsa de ají amarillo o rocoto, de origen limeño y de sabor más suave que el ceviche.' },
            { titulo: 'Causa limeña', texto: 'Masa de papa amarilla con ají amarillo, rellena de pollo, atún o mariscos, servida fría como entrada.' },
            { titulo: 'Cocina criolla', texto: 'Guisos y platos de fondo de la tradición peruana, ideales para una comida sentada y sin prisa.' }
          ]}
        ]
      },
      {
        id: 'elegir-segun-momento',
        h2: 'Cómo elegir según el momento del día',
        bloques: [
          { tipo: 'parrafo', html: 'En Barranco, la hora cambia mucho lo que vas a encontrar. Al mediodía se concentran los menús y las cevicherías; por la tarde predominan las cafeterías y las tabernas; y por la noche el barrio se llena de locales con ambiente. No existe un precio único entre establecimientos, así que compara opciones y revisa la carta visible antes de decidir.' },
          { tipo: 'tabla', encabezados: ['Momento', 'Qué suele haber', 'Consejo práctico'], filas: [
            ['Almuerzo', 'Cevicherías, menús del día y cocina criolla', 'Llega con tiempo: es la franja con más demanda'],
            ['Tarde', 'Cafeterías, tabernas y locales para picar', 'Buena pausa antes o después de cruzar el puente'],
            ['Noche', 'Bares, peñas y cocina contemporánea', 'Confirma horarios, en especial los fines de semana']
          ]},
          { tipo: 'aviso', html: '<strong>Presupuesto:</strong> esta guía no publica cifras ni precios. Los valores cambian por temporada y por local, así que revisa el menú visible y consulta directamente antes de pedir. Confirma siempre la ubicación y el horario vigente de cada establecimiento.' }
        ]
      },
      {
        id: 'el-tio-mario',
        h2: 'El Tío Mario y la comida peruana tradicional',
        bloques: [
          { tipo: 'parrafo', html: 'Junto al circuito del Puente de los Suspiros, en <strong>Jr. Zepita 214</strong>, se encuentra <strong>El Tío Mario</strong>, un establecimiento de comida peruana tradicional. Según su propio sitio oficial, está ubicado a pocos pasos del puente, lo que lo convierte en una referencia sencilla para quien busca un almuerzo criollo dentro del recorrido.' },
          { tipo: 'subtitulo', texto: 'Antes de ir' },
          { tipo: 'parrafo', html: 'Confirma su ubicación y su horario vigente antes de acudir, ya que pueden variar. Esta guía menciona el local solo como referencia informativa: no somos sus representantes, no gestionamos reservas y no recibimos pagos ni comisiones por esta mención.' }
        ]
      },
      {
        id: 'volver-al-recorrido',
        h2: 'Después de comer: volver al recorrido',
        bloques: [
          { tipo: 'parrafo', html: 'Comer en el casco histórico tiene una ventaja clara: terminas prácticamente dentro del circuito turístico. Desde las calles que rodean el puente puedes retomar la caminata sin grandes desplazamientos.' },
          { tipo: 'pasos', items: [
            { titulo: 'Ubica el Parque Municipal', texto: 'Es un punto de referencia central del barrio y está a pocas cuadras del puente.' },
            { titulo: 'Baja hacia la Bajada de Baños', texto: 'El sendero histórico pasa bajo el puente y conecta el centro con el sector costero.' },
            { titulo: 'Continúa hacia los miradores', texto: 'Desde allí puedes seguir caminando hacia el malecón y sus miradores.' },
            { titulo: 'Confirma el regreso', texto: 'Antes de terminar, verifica tu punto de retorno y las opciones de transporte disponibles.' }
          ]},
          { tipo: 'parrafo', html: 'Si quieres ampliar el paseo, esta guía tiene fichas sobre la <a href="/bajada-de-banos/">Bajada de Baños</a> y el <a href="/parque-municipal-barranco/">Parque Municipal de Barranco</a>, útiles para ordenar la visita después de comer.' }
        ]
      },
      {
        id: 'armar-el-pedido',
        h2: 'Cómo armar el pedido y compartir mesa',
        bloques: [
          { tipo: 'parrafo', html: 'En el casco histórico de Barranco muchas mesas se arman para compartir. Un orden habitual es empezar por una entrada fría —como una causa o un tiradito—, seguir con un plato de fondo y cerrar con un postre si queda espacio. Si vas en grupo, pedir varios platos al centro suele rendir más que pedir lo mismo para cada persona.' },
          { tipo: 'lista', items: [
            'Para empezar: causa limeña, tiradito o una entrada fría para abrir el apetito.',
            'Plato de fondo: ceviche, arroz con mariscos o un guiso criollo, según la carta del día.',
            'Acompañamientos: papa, choclo o arroz suelen venir incluidos en los platos de fondo.',
            'Para beber: chicha morada, limonada o agua, además de las opciones con alcohol.',
            'Para cerrar: un postre casero o un café si la comida fue abundante.'
          ]},
          { tipo: 'aviso', html: '<strong>Datos variables:</strong> las porciones, los ingredientes y la disponibilidad de cada plato cambian según el local y la temporada. Conviene verificar la carta y lo disponible directamente antes de pedir.' }
        ]
      },
      {
        id: 'menu-del-dia-o-carta',
        h2: 'Menú del día o carta: qué esperar',
        bloques: [
          { tipo: 'parrafo', html: 'En el barrio conviven dos formas de comer: el <strong>menú del día</strong>, más acotado y frecuente al mediodía, y la <strong>carta</strong>, que permite elegir platos sueltos a lo largo del servicio. El menú del día suele incluir una entrada, un fondo y una bebida, mientras que la carta da más libertad para combinar.' },
          { tipo: 'tabla', encabezados: ['Formato', 'Cómo funciona', 'Cuándo conviene'], filas: [
            ['Menú del día', 'Entrada, fondo y bebida en una propuesta cerrada', 'Almuerzos de días laborables'],
            ['Carta', 'Puedes elegir platos sueltos y combinarlos', 'Comidas más amplias o de fin de semana'],
            ['Para compartir', 'Varios platos al centro para toda la mesa', 'Grupos, familias y celebraciones']
          ]},
          { tipo: 'parrafo', html: 'La disponibilidad puede variar: algunos locales ofrecen el menú solo a ciertas horas y otros lo mantienen durante todo el servicio. Si te interesa un plato concreto, pregúntalo al llegar en lugar de darlo por hecho.' }
        ]
      }
    ],
    faq: [
      { q: '¿Dónde se concentran los restaurantes cerca del puente?', a: 'En el casco histórico de Barranco y, en especial, a lo largo de la Bajada de Baños, donde se reúnen cevicherías, tabernas y locales de cocina peruana.' },
      { q: '¿Hay cevicherías abiertas por la noche?', a: 'El ceviche suele servirse al mediodía. Por la noche son más habituales las tabernas y los locales de cocina criolla o contemporánea; confirma el horario de cada uno.' },
      { q: '¿El sitio recomienda algún restaurante?', a: 'No. Las menciones son informativas y no responden a pagos ni comisiones. Esta guía no gestiona reservas ni valora establecimientos.' },
      { q: '¿Dónde está El Tío Mario?', a: 'Según su propio sitio oficial, en Jr. Zepita 214, junto al circuito del Puente de los Suspiros, en Barranco. Confirma la ubicación y el horario vigente antes de ir.' },
      { q: '¿Hace falta reservar para comer cerca del puente?', a: 'Muchos locales atienden sin reserva, pero en las horas punta del almuerzo y los fines de semana puede haber espera. Si vas en grupo, conviene llegar con tiempo o consultar con el establecimiento.' },
      { q: '¿Hay opciones vegetarianas o sin mariscos?', a: 'La oferta varía según el local. Las cocinas criollas y contemporáneas suelen incluir entradas y platos sin carne; revisa la carta o pregunta directamente antes de pedir.' },
      { q: '¿Cuánto tiempo suele durar una comida en el barrio?', a: 'Un menú del día puede resolverse en menos de una hora, mientras que una comida de carta con entradas y postre ocupa más tiempo. Calcula según el resto de tu recorrido.' }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco · atractivos turísticos', texto: 'Presenta la gastronomía como una de las rutas del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'PROMPERÚ · ficha del Puente de los Suspiros', texto: 'Contexto del entorno patrimonial y del centro histórico de Barranco.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'MINCETUR · Inventario Nacional de Recursos Turísticos', texto: 'Registro del puente y de su entorno urbano.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Portal Oficial de Turismo del Perú', texto: 'Información general de destino y recomendaciones de viaje.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['bajada-de-banos', 'parque-municipal-barranco', 'cafeterias-y-desayunos', 'anticuchos-y-picarones'],
    tipo: 'guia'
  },
  {
    slug: 'cafeterias-y-desayunos',
    grupo: 'E',
    prioridad: 'P0',
    grupoTitulo: 'Comer y beber',
    titulo: 'Cafeterías y desayunos en Barranco, Lima: guía práctica',
    descripcion: 'Dónde desayunar en Barranco, Lima: qué buscar en cafeterías y panaderías antes de recorrer el Puente de los Suspiros. Datos prácticos y sin comisiones.',
    h1: 'Cafeterías y desayunos en Barranco',
    entradilla: 'Barranco es un barrio de cafés y de desayunos. Si vas a recorrer el Puente de los Suspiros por la mañana, empezar el día aquí tiene sentido: desayunas con calma y luego sales caminando hacia el circuito histórico. Café Floral, Pan Sal Aire y Ciclos Café son referencias del barrio; confirma ubicación y horario vigente. Esta guía no recibe pagos ni comisiones.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-madera.jpg',
    imagenAlt: 'Pasarela de madera del Puente de los Suspiros vista desde las calles del casco histórico de Barranco',
    secciones: [
      {
        id: 'por-que-desayunar-aqui',
        h2: 'Por qué desayunar en Barranco',
        bloques: [
          { tipo: 'parrafo', html: 'Empezar la jornada en el barrio permite desayunar sin prisa y salir a pie hacia el <strong>Puente de los Suspiros</strong>. El centro histórico y la Bajada de Baños concentran cafeterías y panaderías, así que no necesitas desplazarte en auto para la primera comida del día. La propia Municipalidad de Barranco presenta la gastronomía como una de las rutas del distrito.' },
          { tipo: 'lista', items: [
            'Desayuno temprano: menos gente y calles más tranquilas para caminar.',
            'Cerca del circuito: desayunas y empiezas el paseo en el mismo punto.',
            'Opciones variadas: desde café pasado y panes hasta jugos y platos salados.',
            'Ritmo flexible: puedes desayunar ligero o completo según el plan del día.'
          ]},
          { tipo: 'parrafo', html: 'Si después del puente quieres continuar con un almuerzo, esta guía incluye una ficha sobre los <a href="/restaurantes-cerca/">restaurantes cerca del puente</a> con categorías y consejos para elegir.' }
        ]
      },
      {
        id: 'que-buscar-desayuno',
        h2: 'Qué buscar en un desayuno antes del puente',
        bloques: [
          { tipo: 'parrafo', html: 'Un buen desayuno en Barranco combina algo de pan con café y, si el día es largo, una opción salada o un jugo. La clave es que te deje con energía suficiente para la caminata, sin pesadez.' },
          { tipo: 'tabla', encabezados: ['Tipo de desayuno', 'Suele incluir', 'Ideal para'], filas: [
            ['Ligero', 'Café pasado, pan y una porción dulce', 'Caminata corta de mañana'],
            ['Completo', 'Pan, huevos, jugo y café', 'Un día de recorrido más extenso'],
            ['Dulce', 'Bollería, tostadas y café con leche', 'Una pausa breve antes del paseo'],
            ['Salado', 'Pan con opciones de embutido o huevo', 'Quien prefiere empezar sin azúcar']
          ]},
          { tipo: 'aviso', html: '<strong>Confirma antes de ir:</strong> los horarios y las cartas de cada local pueden cambiar. Revisa la ubicación y el horario vigente directamente con el establecimiento; esta guía no publica precios ni menús.' }
        ]
      },
      {
        id: 'referencias-del-barrio',
        h2: 'Referencias de café y desayuno en Barranco',
        bloques: [
          { tipo: 'parrafo', html: 'El barrio cuenta con varios locales de café y desayuno reconocidos por visitantes y vecinos. Los mencionamos solo como referencias informativas, sin orden de preferencia y sin recibir pagos ni comisiones.' },
          { tipo: 'tarjetas', items: [
            { titulo: 'Café Floral', texto: 'Referencia de café en Barranco. Confirma su ubicación y su horario vigente antes de acudir.' },
            { titulo: 'Pan Sal Aire', texto: 'Opción del barrio asociada al pan y al desayuno. Verifica horarios actualizados.' },
            { titulo: 'Ciclos Café', texto: 'Cafetería del barrio citada como referencia de café. Comprueba ubicación y apertura.' }
          ]},
          { tipo: 'parrafo', html: 'Ninguna de estas menciones es una recomendación pagada ni una valoración editorial. Son puntos de partida para orientarte y luego decidir por tu cuenta.' }
        ]
      },
      {
        id: 'encadenar-desayuno-puente',
        h2: 'Encadenar desayuno, puente y Bajada de Baños',
        bloques: [
          { tipo: 'parrafo', html: 'Con un poco de orden, el desayuno se convierte en el arranque natural del recorrido por el barrio.' },
          { tipo: 'pasos', items: [
            { titulo: 'Desayuna en el barrio', texto: 'Elige un local en el centro histórico o cerca de la Bajada de Baños y confirma su apertura.' },
            { titulo: 'Camina hacia el puente', texto: 'El Puente de los Suspiros está a pocas cuadras del Parque Municipal de Barranco.' },
            { titulo: 'Cruza y admira el entorno', texto: 'Desde la pasarela se ve la quebrada de la Bajada de Baños y el conjunto histórico.' },
            { titulo: 'Baja por la Bajada de Baños', texto: 'El sendero histórico continúa bajo el puente hacia el sector costero del distrito.' }
          ]},
          { tipo: 'parrafo', html: 'Si buscas una caminata más larga, revisa la ficha sobre la <a href="/bajada-de-banos/">Bajada de Baños</a> y la de la <a href="/ermita-de-barranco/">Ermita de Barranco</a> para completar el paseo.' }
        ]
      },
      {
        id: 'consejos-practicos',
        h2: 'Consejos prácticos antes de desayunar',
        bloques: [
          { tipo: 'parrafo', html: 'Unos pocos detalles ayudan a que el desayuno encaje bien en el plan del día, en especial si después vas a caminar por el casco histórico y la Bajada de Baños.' },
          { tipo: 'lista', items: [
            'Confirma la hora de apertura: el horario varía entre locales y días.',
            'Revisa la ubicación: el centro histórico y la Bajada de Baños concentran la oferta.',
            'Pregunta por los ingredientes: si tienes alergias o preferencias, consulta antes de pedir.',
            'Calcula el tiempo: un desayuno tranquilo deja margen para el paseo por el puente.',
            'Revisa los medios de pago: las formas de pago varían entre locales.'
          ]},
          { tipo: 'parrafo', html: 'Estos consejos son orientativos. Esta guía no verifica la disponibilidad de mesas ni publica horarios: confirma la información directamente con cada establecimiento.' },
          { tipo: 'aviso', html: 'Las referencias de café y desayuno se ofrecen solo a título informativo. Este sitio no recibe pagos ni comisiones de los locales mencionados.' }
        ]
      },
      {
        id: 'pan-cafe-y-jugos',
        h2: 'Pan, café y jugos: sabores del desayuno de barrio',
        bloques: [
          { tipo: 'parrafo', html: 'El desayuno de barrio en Barranco se apoya en tres básicos: pan, café y fruta. El <strong>pan francés</strong> recién horneado y el café pasado son habituales, y a ellos se suman jugos preparados al momento. Muchos locales ajustan su carta según la temporada, así que la variedad puede cambiar de una semana a otra.' },
          { tipo: 'lista', items: [
            'Pan francés o bollos recién horneados, base de buena parte de los desayunos.',
            'Café pasado o café con leche, servido en distintas medidas.',
            'Jugos de fruta preparados al momento, según lo que haya en el día.',
            'Opciones dulces: tostadas, mermeladas y bollería.',
            'Alternativas sin café: infusiones, leche o bebidas frías.'
          ]},
          { tipo: 'aviso', html: '<strong>Datos variables:</strong> la variedad de panes, jugos y cafés cambia según el local y la temporada. Conviene verificar la carta y la disponibilidad del día antes de pedir.' }
        ]
      },
      {
        id: 'desayuno-y-plan-del-dia',
        h2: 'Encajar el desayuno con el plan del día',
        bloques: [
          { tipo: 'parrafo', html: 'El desayuno puede ser el arranque del recorrido o una pausa breve antes de seguir. La clave está en decidir cuánto tiempo quieres dedicarle y si vas a caminar después por el casco histórico.' },
          { tipo: 'pasos', items: [
            { titulo: 'Define el tipo de mañana', texto: 'Un día de recorrido largo pide un desayuno más completo que una visita breve.' },
            { titulo: 'Elige la zona', texto: 'El centro histórico y la Bajada de Baños concentran la oferta y quedan cerca del puente.' },
            { titulo: 'Confirma la apertura', texto: 'No todos los locales abren a la misma hora; verifícalo antes de salir.' },
            { titulo: 'Deja margen para el paseo', texto: 'Calcula el tiempo para cruzar el puente y bajar hacia el sector costero.' }
          ]},
          { tipo: 'parrafo', html: 'Si quieres enlazar el desayuno con el resto de la jornada, las fichas del <a href="/ruta-45-minutos/">recorrido de 45 minutos</a> y del <a href="/parque-municipal-barranco/">Parque Municipal de Barranco</a> ayudan a ordenar la mañana.' }
        ]
      }
    ],
    faq: [
      { q: '¿Por qué desayunar en Barranco y no en otro distrito?', a: 'Porque el desayuno queda dentro del mismo circuito que vas a recorrer: desayunas, caminas al puente y continúas hacia la Bajada de Baños sin desplazamientos largos.' },
      { q: '¿Qué se suele desayunar en el barrio?', a: 'Opciones de pan, café pasado, jugos y preparaciones dulces o saladas. Lo habitual es combinar pan con café y, si el día es largo, añadir algo salado.' },
      { q: '¿Las referencias de café son recomendaciones pagadas?', a: 'No. Son menciones informativas. Este sitio no recibe pagos ni comisiones ni publica valoraciones sobre los locales.' },
      { q: '¿A qué hora conviene desayunar?', a: 'Temprano es más tranquilo y te deja tiempo para recorrer el puente con calma. Confirma el horario de apertura del local que elijas.' },
      { q: '¿Se puede desayunar muy temprano en Barranco?', a: 'Depende del local: algunas cafeterías y panaderías abren temprano y otras recién a media mañana. Confirma la hora de apertura antes de salir.' },
      { q: '¿Hay desayunos salados además de dulces?', a: 'Sí. Además de bollería y tostadas, varios locales ofrecen opciones saladas con huevo o embutidos. La carta varía; consúltala al llegar.' },
      { q: '¿Se puede pagar con tarjeta o solo en efectivo?', a: 'Las formas de pago cambian entre locales. Conviene llevar algo de efectivo y confirmar la aceptación de tarjeta antes de pedir.' },
      { q: '¿Qué se puede desayunar si no tomo café?', a: 'Jugos de fruta, infusiones, leche o bebidas frías aparecen en muchas cartas. Pregunta por las alternativas sin café de cada local.' }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco · atractivos turísticos', texto: 'Ubica la gastronomía entre las rutas del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Portal Oficial de Turismo del Perú', texto: 'Información general de destino y recomendaciones de viaje.', href: 'https://www.peru.travel/es' },
      { titulo: 'PROMPERÚ · ficha del Puente de los Suspiros', texto: 'Contexto del centro histórico y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Municipalidad Distrital de Barranco · gob.pe', texto: 'Portal institucional del distrito de Barranco.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['restaurantes-cerca', 'bajada-de-banos', 'atardecer-y-cena', 'ruta-45-minutos'],
    tipo: 'guia'
  },
  {
    slug: 'anticuchos-y-picarones',
    grupo: 'E',
    prioridad: 'P1',
    grupoTitulo: 'Comer y beber',
    titulo: 'Anticuchos y picarones cerca del puente en Barranco, Lima',
    descripcion: 'Anticuchos y picarones cerca del Puente de los Suspiros, Barranco: qué son, cuándo encontrarlos y cómo elegir puestos tradicionales con criterio.',
    h1: 'Anticuchos y picarones cerca del puente',
    entradilla: 'Los anticuchos y los picarones son dos clásicos de la comida peruana que suelen aparecer por la tarde y por la noche en Barranco. Ambos tienen una preparación tradicional y se asocian a ferias y puestos de barrio. En El Tío Mario, junto al circuito del puente, la carta incluye anticuchos según el propio establecimiento. Esta guía es informativa y no recibe pagos ni comisiones.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-son',
        h2: 'Qué son los anticuchos y los picarones',
        bloques: [
          { tipo: 'parrafo', html: 'Los <strong>anticuchos</strong> son brochetas de corazón de res marinadas y cocinadas a la parrilla, servidas generalmente con papa y choclo. Los <strong>picarones</strong> son aros de masa de zapallo y camote fritos y bañados con miel de chancaca. Son dos preparaciones tradicionales de la cocina peruana con una presencia muy reconocible en las calles.' },
          { tipo: 'lista', items: [
            'Anticuchos: brochetas marinadas y a la parrilla, con papa y choclo como acompañamiento.',
            'Picarones: aros de masa de zapallo y camote, fritos y servidos con miel de chancaca.',
            'Miel de chancaca: endulzante tradicional de caña, típico de los picarones.',
            'Puesto tradicional: preparación a la vista, con parrilla o freidora a la mano.'
          ]},
          { tipo: 'aviso', html: '<strong>Sin datos inventados:</strong> esta guía no indica precios, horarios ni ubicaciones exactas de puestos. Confirma la ubicación y el horario vigente de cada lugar antes de ir.' }
        ]
      },
      {
        id: 'cuando-encontrarlos',
        h2: 'Cuándo suelen encontrarse',
        bloques: [
          { tipo: 'parrafo', html: 'Tanto los anticuchos como los picarones se asocian a la tarde y a la noche, y aparecen con frecuencia en ferias, fiestas del barrio y puestos tradicionales. La oferta puede variar según el día y la temporada, así que conviene informarse en el momento.' },
          { tipo: 'tabla', encabezados: ['Preparación', 'Momento habitual', 'Dónde se suele encontrar'], filas: [
            ['Anticuchos', 'Tarde y noche', 'Puestos tradicionales y ferias del barrio'],
            ['Picarones', 'Tarde y noche', 'Puestos de feria y ferias gastronómicas'],
            ['Ambos', 'Fines de semana y fiestas', 'Actividades y ferias del distrito']
          ]},
          { tipo: 'parrafo', html: 'En fechas festivas del barrio pueden aparecer puestos adicionales, mientras que en días laborables la oferta suele ser más reducida. Si tienes una idea concreta de lo que quieres probar, consulta en el momento para no quedarte con las ganas.' }
        ]
      },
      {
        id: 'el-tio-mario-anticuchos',
        h2: 'El Tío Mario y los anticuchos',
        bloques: [
          { tipo: 'parrafo', html: 'En <strong>Jr. Zepita 214</strong>, junto al circuito del Puente de los Suspiros, se encuentra <strong>El Tío Mario</strong>, un establecimiento de comida peruana tradicional. Según su propio sitio oficial, su ubicación es a pocos pasos del puente y su carta incluye anticuchos, entre otras preparaciones criollas.' },
          { tipo: 'subtitulo', texto: 'A tener en cuenta' },
          { tipo: 'parrafo', html: 'Confirma su ubicación y su horario vigente antes de acudir. Esta guía menciona el local solo como referencia informativa y no publica precios ni cartas completas, ya que pueden cambiar.' }
        ]
      },
      {
        id: 'elegir-puesto',
        h2: 'Cómo elegir un puesto con criterio',
        bloques: [
          { tipo: 'parrafo', html: 'Cuando compres anticuchos o picarones en la calle, hay señales sencillas que ayudan a elegir con tranquilidad.' },
          { tipo: 'pasos', items: [
            { titulo: 'Observa la rotación', texto: 'Un puesto con movimiento constante suele renovar mejor sus productos.' },
            { titulo: 'Revisa la higiene visible', texto: 'Fíjate en la limpieza del área de preparación y en el manejo de los alimentos.' },
            { titulo: 'Mira la preparación', texto: 'Que se cocine delante de ti es una buena señal de frescura y transparencia.' },
            { titulo: 'Pregunta con confianza', texto: 'Si tienes dudas sobre ingredientes o alergias, consulta antes de comprar.' }
          ]},
          { tipo: 'parrafo', html: 'Si además quieres una comida sentada, revisa la ficha de <a href="/restaurantes-cerca/">restaurantes cerca del Puente de los Suspiros</a> para comparar categorías y momentos del día.' }
        ]
      },
      {
        id: 'donde-probarlos',
        h2: 'Dónde probarlos en el barrio',
        bloques: [
          { tipo: 'parrafo', html: 'En Barranco, estas preparaciones aparecen tanto en locales establecidos como en puestos que se instalan de forma temporal. La oferta cambia con las fechas, así que conviene informarse en el momento.' },
          { tipo: 'tarjetas', items: [
            { titulo: 'Ferias del barrio', texto: 'Eventos temporales donde suelen coincidir anticuchos, picarones y otras preparaciones tradicionales. Confirma las fechas antes de ir.' },
            { titulo: 'Locales de comida criolla', texto: 'Establecimientos con carta peruana que pueden incluir anticuchos. Verifica la carta vigente y el horario.' },
            { titulo: 'Puestos de calle', texto: 'Puntos tradicionales de venta por la tarde y por la noche. Comprueba la ubicación y el horario vigente.' }
          ]},
          { tipo: 'aviso', html: 'La oferta de puestos cambia con facilidad. Esta guía no publica listados fijos ni precios: confirma la ubicación y el horario vigente de cada lugar.' },
          { tipo: 'parrafo', html: 'Si quieres combinar la calle con una comida sentada, la ficha de <a href="/restaurantes-cerca/">restaurantes cerca del puente</a> te ayuda a comparar categorías y momentos del día.' }
        ]
      },
      {
        id: 'como-se-preparan',
        h2: 'Cómo se preparan los anticuchos y los picarones',
        bloques: [
          { tipo: 'parrafo', html: 'Antes de llegar a la mesa, ambas preparaciones pasan por un proceso sencillo pero característico. El anticucho se marina con antelación y se cocina a la parrilla, mientras que el picarón se fríe en aceite caliente y se sirve bañado con miel.' },
          { tipo: 'lista', items: [
            'El marinado: el corazón de res reposa con ají, vinagre y especias antes de ensartarse.',
            'La parrilla: las brochetas se voltean hasta quedar cocidas por dentro y doradas por fuera.',
            'El aro de masa: la masa de zapallo y camote se moldea en forma de anillo.',
            'La fritura: el picarón se fríe en aceite caliente hasta tomar color.',
            'La miel: se baña con miel de chancaca, el endulzante tradicional de caña.'
          ]},
          { tipo: 'aviso', html: '<strong>Preparación variable:</strong> los ingredientes del marinado y del baño pueden variar entre puestos. Si tienes alergias o preferencias, pregunta antes de comprar.' }
        ]
      },
      {
        id: 'orden-y-combinaciones',
        h2: 'En qué orden probarlos y cómo combinarlos',
        bloques: [
          { tipo: 'parrafo', html: 'Si vas a probar los dos, un orden habitual es empezar por lo salado y terminar con lo dulce. Así el anticucho se disfruta primero y el picarón cierra con su toque de miel.' },
          { tipo: 'tabla', encabezados: ['Orden', 'Qué probar', 'Con qué acompañar'], filas: [
            ['Primero', 'Anticuchos recién salidos de la parrilla', 'Papa y choclo, incluidos en la porción'],
            ['Después', 'Picarones fritos al momento', 'Bañados con miel de chancaca'],
            ['Para beber', 'Chicha morada u otra bebida sin alcohol', 'Sirve para equilibrar el sabor']
          ]},
          { tipo: 'parrafo', html: 'Si prefieres una comida sentada en lugar de comer de pie, la ficha de <a href="/restaurantes-cerca/">restaurantes cerca del puente</a> y la de <a href="/bares-y-pisco/">bares y pisco en Barranco</a> ayudan a completar la noche.' }
        ]
      }
    ],
    faq: [
      { q: '¿Qué son exactamente los anticuchos?', a: 'Son brochetas de corazón de res marinadas y cocinadas a la parrilla, servidas tradicionalmente con papa y choclo.' },
      { q: '¿Y los picarones?', a: 'Son aros de masa de zapallo y camote fritos y bañados con miel de chancaca, un postre tradicional peruano.' },
      { q: '¿A qué hora suelen venderse?', a: 'Con frecuencia por la tarde y por la noche, en puestos tradicionales, ferias y fiestas del barrio. La oferta varía según el día.' },
      { q: '¿El Tío Mario sirve anticuchos?', a: 'Según su propio sitio oficial, su carta incluye anticuchos y otras preparaciones criollas. Confirma el horario y la ubicación vigentes antes de ir.' },
      { q: '¿Los anticuchos llevan solo carne?', a: 'La versión tradicional se prepara con corazón de res. En algunos puestos conviven otras brochetas, así que pregunta por los ingredientes si tienes preferencias.' },
      { q: '¿Los picarones se sirven con algo más que miel?', a: 'Lo habitual es bañarlos con miel de chancaca; algunos puestos ofrecen variantes del baño. Confirma la preparación en el momento.' },
      { q: '¿Se pueden pedir para llevar?', a: 'Muchos puestos permiten llevarlos. Los anticuchos se disfrutan mejor recién hechos y los picarones pierden textura con el tiempo; consulta en el puesto.' },
      { q: '¿Son aptos para quien no come picante?', a: 'El anticucho lleva un marinado con ají, pero el nivel de picante varía. Pregunta al puesto si puedes ajustar la salsa antes de pedir.' }
    ],
    fuentes: [
      { titulo: 'PROMPERÚ · ficha del Puente de los Suspiros', texto: 'Contexto del barrio y de su centro histórico.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Municipalidad de Barranco · atractivos turísticos', texto: 'Rutas del distrito, incluida la gastronómica.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'MINCETUR · Inventario Nacional de Recursos Turísticos', texto: 'Registro del puente y de su entorno urbano.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Wikidata · Q42846429', texto: 'Identificador de entidad y coordenadas del puente.', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['restaurantes-cerca', 'bares-y-pisco', 'bajada-de-banos', 'plazuela-chabuca-granda'],
    tipo: 'guia'
  },
  {
    slug: 'bares-y-pisco',
    grupo: 'E',
    prioridad: 'P2',
    grupoTitulo: 'Comer y beber',
    titulo: 'Bares y pisco en Barranco: guía de la noche bohemia de Lima',
    descripcion: 'Bares y pisco en Barranco, Lima: qué es el pisco sour, tipos de locales nocturnos y consejos de seguridad para cerrar la noche junto al puente.',
    h1: 'Bares y pisco en Barranco por la noche',
    entradilla: 'Barranco es un distrito de vida nocturna y ambiente bohemio, y buena parte de esa energía se concentra en sus bares y tabernas. Tras ver el Puente de los Suspiros al atardecer, el barrio ofrece opciones para cerrar la noche: desde bares de cócteles hasta peñas de música criolla. Esta guía es informativa, no menciona locales concretos y no recibe pagos ni comisiones.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'barranco-de-noche',
        h2: 'Barranco, un barrio bohemio de noche',
        bloques: [
          { tipo: 'parrafo', html: 'Barranco fue balneario de verano de Lima en el siglo XIX y, más tarde, barrio bohemio de artistas. Esa herencia sigue presente en su vida nocturna, con calles animadas alrededor del centro histórico y de la Bajada de Baños. El atardecer sobre el puente suele ser el punto de partida natural para la noche.' },
          { tipo: 'lista', items: [
            'Bares de cócteles: locales con preparaciones de autor y ambiente más cuidado.',
            'Tabernas: espacios informales para beber y picar algo.',
            'Peñas de música criolla: encuentros con música peruana en vivo.',
            'Cafés con horario extendido: una alternativa tranquila al inicio de la noche.'
          ]},
          { tipo: 'parrafo', html: 'La música criolla ocupa un lugar especial en esa vida nocturna. La memoria de Chabuca Granda y de su vals dedicado al puente sigue presente en el distrito, y el barrio cuenta con peñas y espacios de música criolla cuya programación varía según la fecha.' }
        ]
      },
      {
        id: 'pisco-y-pisco-sour',
        h2: 'Qué es el pisco y qué es el pisco sour',
        bloques: [
          { tipo: 'parrafo', html: 'El <strong>pisco</strong> es un destilado de uva peruano. Con él se prepara el <strong>pisco sour</strong>, un cóctel que combina pisco, jugo de limón, jarabe de goma, clara de huevo y amargo de angostura. Es una de las bebidas más asociadas al país y suele estar presente en las cartas de los bares del barrio.' },
          { tipo: 'tarjetas', items: [
            { titulo: 'Pisco', texto: 'Destilado de uva de origen peruano, base de varios cócteles tradicionales.' },
            { titulo: 'Pisco sour', texto: 'Cóctel de pisco con jugo de limón, jarabe, clara de huevo y amargo de angostura.' },
            { titulo: 'Chicha morada', texto: 'Bebida sin alcohol elaborada con maíz morado, presente como alternativa en muchas cartas.' }
          ]}
        ]
      },
      {
        id: 'cerrar-la-noche',
        h2: 'Cómo cerrar la tarde-noche',
        bloques: [
          { tipo: 'parrafo', html: 'Después de ver el puente y disfrutar del atardecer, el barrio ofrece un plan sencillo para continuar. La idea es moverse a pie por el centro histórico, que concentra buena parte de la oferta nocturna.' },
          { tipo: 'tabla', encabezados: ['Momento', 'Plan sugerido', 'Nota práctica'], filas: [
            ['Atardecer', 'Ver el puente y el entorno', 'Llega temprano para ubicarte'],
            ['Primera noche', 'Cena ligera o taberna', 'Confirma horarios de apertura'],
            ['Más tarde', 'Bar de cócteles o peña', 'Verifica si hay música en vivo']
          ]},
          { tipo: 'aviso', html: '<strong>Consumo responsable:</strong> si bebes alcohol, hazlo con moderación y no conduzcas. Esta guía no promueve el consumo en exceso ni la venta a menores de edad.' }
        ]
      },
      {
        id: 'seguridad-y-regreso',
        h2: 'Seguridad y regreso en taxi o aplicación',
        bloques: [
          { tipo: 'parrafo', html: 'De noche conviene anticipar el regreso y mantener las precauciones habituales en una zona concurrida.' },
          { tipo: 'pasos', items: [
            { titulo: 'Solicita movilidad por aplicación', texto: 'Pide tu taxi o servicio desde una zona iluminada y espera en un punto visible.' },
            { titulo: 'Comparte tu ubicación', texto: 'Avisa a alguien de confianza tu destino y el vehículo que tomarás.' },
            { titulo: 'Cuida tus pertenencias', texto: 'Mantén a la vista tu teléfono y tus objetos personales en las zonas más llenas.' },
            { titulo: 'Vuelve acompañado si es posible', texto: 'Caminar de regreso con otras personas reduce riesgos, en especial cuando es tarde.' }
          ]},
          { tipo: 'parrafo', html: 'Si prefieres una noche más tranquila, revisa la ficha de la <a href="/visita-de-noche/">visita nocturna</a> y la de <a href="/atardecer-y-cena/">atardecer y cena</a> para valorar otras opciones.' }
        ]
      },
      {
        id: 'consumo-responsable',
        h2: 'Consumo responsable y alternativas',
        bloques: [
          { tipo: 'parrafo', html: 'No hace falta beber alcohol para disfrutar de la noche de Barranco. El barrio ofrece alternativas para quien prefiere empezar con calma o cerrar la jornada sin cócteles.' },
          { tipo: 'lista', items: [
            'Opciones sin alcohol: la chicha morada y otras bebidas tradicionales aparecen en muchas cartas.',
            'Cenar antes de salir: una comida ligera permite continuar la noche con más tranquilidad.',
            'Locales tranquilos: las tabernas y los cafés con horario extendido son una alternativa más calmada.',
            'Fijar una hora de salida: si el plan es corto, conviene acordar cuándo regresar.'
          ]},
          { tipo: 'parrafo', html: 'La vida nocturna de Barranco es parte de su identidad bohemia y puede disfrutarse con moderación, respetando el descanso de los vecinos del barrio.' },
          { tipo: 'aviso', html: 'Esta guía no menciona locales concretos ni publica cartas, precios o valoraciones. Confirma la información directamente y evita conducir si has bebido alcohol.' }
        ]
      },
      {
        id: 'cocteles-y-sin-alcohol',
        h2: 'Otros cócteles peruanos y opciones sin alcohol',
        bloques: [
          { tipo: 'parrafo', html: 'El <strong>pisco sour</strong> es el cóctel de pisco más conocido del Perú, pero no es el único. En las cartas del barrio también aparecen otras mezclas a base de pisco, y quien no bebe alcohol encuentra alternativas igual de tradicionales.' },
          { tipo: 'tarjetas', items: [
            { titulo: 'Pisco sour', texto: 'Cóctel de pisco con limón, jarabe, clara de huevo y amargo de angostura: el más reconocido del país.' },
            { titulo: 'Chilcano', texto: 'Otra preparación a base de pisco, generalmente con jengibre y limón. Aparece en muchas cartas del barrio.' },
            { titulo: 'Sin alcohol', texto: 'La chicha morada, las limonadas y las infusiones son opciones frecuentes para quien prefiere no beber.' }
          ]},
          { tipo: 'aviso', html: '<strong>Datos variables:</strong> las cartas y los precios cambian con el tiempo y entre locales. Conviene verificar la carta vigente antes de pedir.' }
        ]
      },
      {
        id: 'elegir-bar-y-etiqueta',
        h2: 'Cómo elegir un bar y algunas pautas de etiqueta',
        bloques: [
          { tipo: 'parrafo', html: 'Elegir dónde pasar la noche en Barranco depende de lo que busques: un ambiente tranquilo para conversar o uno con música en vivo. Unos minutos de observación antes de entrar ayudan a decidir.' },
          { tipo: 'lista', items: [
            'Revisa la carta en la entrada: da una idea del tipo de local y de su propuesta.',
            'Confirma si hay música en vivo: no todos los locales la programan a diario.',
            'Pregunta el horario de cierre: varía entre locales y días de la semana.',
            'Define un punto de encuentro: útil si el grupo se separa en las calles más concurridas.',
            'Ten a mano un plan de regreso: acordar el transporte antes de salir facilita la vuelta.'
          ]},
          { tipo: 'aviso', html: 'Los horarios, la programación musical y la disponibilidad de mesas son datos cambiantes. Conviene verificar con cada local antes de acudir.' }
        ]
      }
    ],
    faq: [
      { q: '¿Qué es el pisco?', a: 'Es un destilado de uva peruano. Con él se preparan cócteles como el pisco sour, muy presentes en las cartas de los bares.' },
      { q: '¿Qué lleva un pisco sour?', a: 'Pisco, jugo de limón, jarabe de goma, clara de huevo y amargo de angostura. Es uno de los cócteles más asociados al Perú.' },
      { q: '¿El sitio recomienda bares concretos?', a: 'No. Esta guía describe categorías de locales y no menciona nombres de bares. Las menciones son informativas y no responden a pagos.' },
      { q: '¿Es seguro recorrer el barrio de noche?', a: 'Es una zona concurrida, pero conviene usar movilidad por aplicación, esperar en lugares iluminados y cuidar tus pertenencias. Anticipa el regreso.' },
      { q: '¿Hay opciones sin alcohol en los bares del barrio?', a: 'Sí. Muchas cartas incluyen chicha morada, limonadas e infusiones, además de cócteles sin alcohol. Pregunta al local por las alternativas.' },
      { q: '¿Qué diferencia hay entre pisco y pisco sour?', a: 'El pisco es el destilado de uva; el pisco sour es el cóctel preparado con pisco, limón, jarabe, clara de huevo y amargo de angostura.' },
      { q: '¿A qué hora suelen abrir los bares del barrio?', a: 'La mayoría concentra su actividad por la tarde y la noche. Los horarios varían según el local y el día, así que conviene confirmarlos antes de salir.' },
      { q: '¿Se puede entrar con menores de edad?', a: 'La venta y el consumo de alcohol están reservados a mayores de edad. Si vas con menores, elige locales y franjas horarias adecuadas y consulta las normas del establecimiento.' }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco · atractivos turísticos', texto: 'Contexto bohemio y cultural del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad Distrital de Barranco · campaña del puente', texto: 'Información oficial sobre el Puente de los Suspiros y su entorno.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'PROMPERÚ · ficha del Puente de los Suspiros', texto: 'Contexto patrimonial y del barrio.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Portal Oficial de Turismo del Perú', texto: 'Recomendaciones generales de viaje para el destino.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['anticuchos-y-picarones', 'visita-de-noche', 'atardecer-y-cena', 'restaurantes-cerca'],
    tipo: 'guia'
  }
];
