import type { GuiaPage } from './types';

// Grupo F · Rutas y planes
export const rutas: GuiaPage[] = [
  {
    slug: 'ruta-45-minutos',
    grupo: 'F',
    prioridad: 'P0',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Ruta de 45 minutos por el Puente de los Suspiros (Barranco)',
    descripcion: 'Recorrido corto de 45 minutos por el puente, la Bajada de Baños y la Plazuela Chabuca Granda, con el orden de las paradas, tiempos estimados a pie y cómo volver.',
    h1: 'Ruta de 45 minutos: puente, Bajada de Baños y plazuela',
    entradilla:
      'Cuarenta y cinco minutos alcanzan para recorrer el núcleo del Puente de los Suspiros y su entorno inmediato. Este plan ordena las paradas, indica el tiempo estimado de cada tramo a pie y explica cómo volver o cómo alargar la ruta si te sobra tiempo. Los tiempos son orientativos y no están medidos sobre el terreno.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'plan',
        h2: 'El plan de 45 minutos paso a paso',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La ruta empieza en el <strong>Puente de los Suspiros</strong>, en Jr. Batallón 271, y continúa cuesta abajo por la <strong>Bajada de Baños</strong>, la quebrada que el puente cruza. Después regresa al barrio antiguo para cerrar en la <a href="/plazuela-chabuca-granda/">Plazuela Chabuca Granda</a>. Todo el recorrido se hace a pie, así que no necesitas transporte entre paradas.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Tramo', 'Qué haces', 'Traslado estimado', 'Permanencia estimada'],
            filas: [
              ['Puente de los Suspiros', 'Cruzas la pasarela de madera y observas la quebrada', 'Punto de inicio', '5 a 10 min'],
              ['Bajada de Baños', 'Bajas con calma por la quebrada hacia el mirador', '5 a 8 min', '10 a 15 min'],
              ['Plazuela Chabuca Granda', 'Descansas y haces fotos en un espacio pequeño', '4 a 6 min', '5 a 10 min'],
              ['Ermita de Barranco (exterior)', 'Observas la fachada desde la calle', '3 a 5 min', '3 a 5 min']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La suma de traslados y permanencias ronda los 45 minutos en un ritmo tranquilo. Si te detienes mucho a fotografiar, el recorrido completo puede acercarse a una hora. La Bajada de Baños tiene escalones y desniveles, de modo que el tramo de bajada y el de regreso son los que más tiempo consumen.'
          }
        ]
      },
      {
        id: 'paradas',
        h2: 'Las paradas y qué ver en cada una',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cada parada tiene una función clara dentro del recorrido corto. El orden sugerido va del puente hacia abajo y luego de vuelta al barrio antiguo, para terminar cerca de servicios y transporte.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Puente de los Suspiros', texto: 'Es la pasarela peatonal de madera sobre la quebrada, reabierta al paso en agosto de 2026 tras unos seis meses de conservación y reforzamiento. Cruza despacio y observa la estructura y la iluminación renovada.' },
              { titulo: 'Bajada de Baños', texto: 'Desciende por el eje de la quebrada. Tiene escalones y, con humedad o garúa, el piso puede resbalar; usa calzado con agarre.' },
              { titulo: 'Plazuela Chabuca Granda', texto: 'Espacio pequeño y tranquilo que recuerda a la compositora del vals «Puente de los Suspiros». Sirve como punto de descanso antes de volver.' },
              { titulo: 'Ermita de Barranco', texto: 'Está en trabajos de restauración desde junio de 2026. Inclúyela solo como observación exterior, desde la calle, sin pretender entrar.' }
            ]
          },
          {
            tipo: 'lista',
            items: [
              'Lleva agua, sobre todo si el día es de cielo despejado.',
              'El tramo con más desnivel es la Bajada de Baños; bájalo y súbelo sin prisa.',
              'El puente y la plazuela se recorren en pocos minutos; el tiempo se va en el descenso.'
            ]
          }
        ]
      },
      {
        id: 'volver',
        h2: 'Cómo volver y cómo alargar el recorrido',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para volver, sube de nuevo por la Bajada de Baños hasta el barrio antiguo y desde allí toma el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> o un taxi hacia Miraflores. Si llegaste caminando desde Miraflores, el regreso por el mismo eje es la opción más simple. Revisa la <a href="/como-llegar-desde-miraflores/">guía para llegar desde Miraflores</a> si necesitas orientar el trayecto.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Si tienes dos horas', texto: 'Enlaza con la <a href="/barranco-medio-dia/">media jornada en Barranco</a> y añade un museo o un almuerzo ligero.' },
              { titulo: 'Si buscas museos', texto: 'La <a href="/ruta-arte-y-museos/">ruta de arte y museos</a> amplía el plan cultural sin cambiar de barrio.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La ventaja de este plan es su flexibilidad: funciona como visita express y también como primera parte de recorridos más largos por el distrito.'
          }
        ]
      },
      {
        id: 'alternativas',
        h2: 'Qué hacer si algo está cerrado',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El puente puede cerrarse de forma temporal por mantenimiento y la Ermita no admite visita interior en la actualidad. Conviene tener a mano un plan alternativo para no quedarse sin recorrido.'
          },
          {
            tipo: 'lista',
            items: [
              'Si el puente está cerrado, recorre el barrio antiguo y el <a href="/parque-municipal-barranco/">parque municipal</a>, que no dependen de la pasarela.',
              'Si la Bajada de Baños está mojada o resbaladiza, evita bajar y limita el paseo a la parte alta.',
              'Si la Ermita sigue en obras, conformate con ver la fachada y continúa hacia la plazuela.'
            ]
          }
        ]
      },
      {
        id: 'practico',
        h2: 'Consejos prácticos',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Los horarios, los accesos y los posibles cierres por mantenimiento deben confirmarse antes de ir. No damos por hecho que el puente ni la Ermita estén abiertos el día de tu visita.'
          },
          {
            tipo: 'parrafo',
            html: 'La mejor franja para este recorrido corto suele ser la mañana o el final de la tarde, cuando hay más luz y menos calor. En época de garúa, entre mayo y octubre, espera cielo cubierto y humedad, y considera el <a href="/que-hacer-en-barranco-con-garua/">plan para días de garúa</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Calzado con suela antideslizante para la quebrada.',
              'Agua y una prenda ligera de abrigo para la humedad.',
              'Dinero en efectivo para compras pequeñas en el barrio.'
            ]
          }
        ]
      },
      {
        id: 'detalle-tramos',
        h2: 'Detalle de los tramos y el orden sugerido',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Aunque el recorrido parece lineal, conviene decidir el orden antes de empezar. La idea es no cruzar dos veces la misma zona cuesta arriba: primero el puente, luego el descenso por la quebrada y, al final, la parte alta del barrio. Así el tramo con más pendiente se hace una sola vez.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Punto de inicio', texto: 'Llega al puente por Jr. Batallón 271. Ubícate en la cabecera y cruza despacio, sin detenerte en mitad de la pasarela.' },
              { titulo: 'Descenso controlado', texto: 'Toma la Bajada de Baños y baja hasta el punto que te resulte cómodo. No hace falta llegar al final para cumplir la ruta.' },
              { titulo: 'Regreso por la parte alta', texto: 'Sube de nuevo y encamina hacia la plazuela por las calles del barrio antiguo, más llanas que la quebrada.' },
              { titulo: 'Cierre en la plazuela', texto: 'Termina junto a la Plazuela Chabuca Granda, a pocos pasos del puente, y desde ahí resuelve el regreso.' }
            ]
          }
        ]
      },
      {
        id: 'que-ver-alrededor',
        h2: 'Qué ver alrededor sin salir del plan',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En 45 minutos no cabe todo Barranco, pero sí algunos puntos que están a pocos pasos del puente. Son añadidos opcionales: si el reloj aprieta, se pueden saltar sin perder el sentido del recorrido.'
          },
          {
            tipo: 'lista',
            items: [
              'Fachada de la <a href="/ermita-de-barranco/">Ermita de Barranco</a>, solo por fuera mientras siguen las obras.',
              'Calles estrechas del barrio antiguo, con casonas y balcones.',
              'El <a href="/parque-municipal-barranco/">parque municipal</a>, como pausa breve antes de volver.',
              'Murales y arte urbano en calles cercanas al puente.'
            ]
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Si te sobra tiempo', texto: 'Suma una pausa de café en el barrio antiguo y cierra en la plazuela.' },
              { titulo: 'Si vas con cámara', texto: 'La <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> indica qué luz buscar en cada franja.' },
              { titulo: 'Si quieres alargar', texto: 'Enlaza con la <a href="/barranco-medio-dia/">media jornada</a> añadiendo un museo o un almuerzo.' }
            ]
          }
        ]
      },
      {
        id: 'errores-comunes',
        h2: 'Errores comunes en una ruta corta',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En recorridos breves es fácil perder minutos por decisiones pequeñas. Estos son los tropiezos más habituales y cómo evitarlos sin complicar el plan.'
          },
          {
            tipo: 'lista',
            items: [
              'Empezar por la quebrada y subirla con el sol fuerte: mejor deja el descenso para el tramo intermedio.',
              'Confiar en ir con calzado liso: los escalones de la Bajada de Baños piden suela con agarre.',
              'Quedarse sin efectivo para compras pequeñas: muchas tiendas del barrio trabajan con montos bajos.',
              'Planear el regreso sin revisar el transporte: el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> es la referencia más práctica.'
            ]
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuánto se tarda en recorrer el Puente de los Suspiros y su entorno?', a: 'Unos 45 minutos a paso tranquilo, sumando los traslados a pie y las permanencias en cada parada.' },
      { q: '¿Hace falta transporte entre las paradas?', a: 'No. El puente, la Bajada de Baños y la Plazuela Chabuca Granda se recorren a pie y están muy cerca entre sí.' },
      { q: '¿Se puede entrar a la Ermita de Barranco?', a: 'No por ahora. Está en trabajos de restauración desde junio de 2026, así que se observa solo por fuera, desde la calle.' },
      { q: '¿Qué hago si el puente está cerrado?', a: 'Puedes recorrer el barrio antiguo y el parque municipal, que no dependen de la pasarela, y volver a intentar el cruce otro día.' },
      { q: '¿Se puede hacer esta ruta con movilidad reducida?', a: 'Tal cual está planteada incluye el descenso por la quebrada. Si necesitas evitar escaleras, revisa la guía de ruta sin escaleras, que propone un recorrido con menos desnivel.' },
      { q: '¿Conviene hacer la ruta de noche?', a: 'Es posible, pero con menos luz y superficies que pueden estar húmedas. Para criterios nocturnos, consulta la guía de visita de noche.' },
      { q: '¿La ruta sirve si viajo con niños?', a: 'Sí, acortando el descenso por la quebrada. La ruta en familia adapta el recorrido a tramos cortos y descansos.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos del puente y de su entorno inmediato.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos turísticos del distrito para ordenar el recorrido.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente dentro del barrio.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Autoridad de Transporte Urbano (ATU)', texto: 'Referencia para el transporte público y las rutas hacia el distrito.', href: 'https://www.gob.pe/atu' }
    ],
    relacionadas: ['barranco-medio-dia', 'bajada-de-banos', 'plazuela-chabuca-granda', 'como-llegar-desde-miraflores'],
    tipo: 'guia'
  },
  {
    slug: 'barranco-medio-dia',
    grupo: 'F',
    prioridad: 'P0',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Barranco en medio día: plan de cuatro horas desde el puente',
    descripcion: 'Media jornada en Barranco tomando el Puente de los Suspiros como punto de partida: barrio antiguo, un museo o espacio cultural, almuerzo y regreso.',
    h1: 'Barranco en medio día: cuatro horas con el puente como inicio',
    entradilla:
      'Con unas cuatro horas puedes recorrer lo esencial de Barranco partiendo del Puente de los Suspiros: el barrio antiguo, un museo o espacio cultural, un almuerzo tranquilo y el regreso. Este plan reparte el tiempo por bloques e indica los traslados a pie. Los tiempos son estimaciones y conviene verificar horarios antes de ir.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'plan',
        h2: 'Reparto de la media jornada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La media jornada se organiza en cuatro bloques: puente y barrio antiguo, un espacio cultural, el almuerzo y el cierre. Así se aprovecha el barrio sin correr y se deja margen para imprevistos.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Bloque', 'Qué haces', 'Duración estimada'],
            filas: [
              ['Puente y quebrada', 'Cruzas el puente y bajas por la Bajada de Baños', '45 a 60 min'],
              ['Barrio antiguo', 'Calles, plazuela y observación exterior de la Ermita', '45 a 60 min'],
              ['Espacio cultural', 'Visitas el <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a> o un espacio de arte del barrio', '60 a 90 min'],
              ['Almuerzo y regreso', 'Comes en el barrio y vuelves al punto de partida', '60 a 90 min']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'El orden puede invertirse según la hora de llegada. Si empiezas cerca del mediodía, conviene almorzar primero y dejar el paseo para después.'
          }
        ]
      },
      {
        id: 'barrio-antiguo',
        h2: 'El barrio antiguo desde el puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Desde el puente, el barrio antiguo se recorre a pie sin un orden fijo. Barranco fue el balneario de verano de Lima en el siglo XIX y, desde comienzos del siglo XX, refugio de poetas, pintores y bohemios; ese paisaje de calles estrechas y casonas es el escenario de la media jornada.'
          },
          {
            tipo: 'lista',
            items: [
              'Puente de los Suspiros y su quebrada, como punto de partida.',
              'Plazuela Chabuca Granda y calles aledañas del barrio antiguo.',
              'Ermita de Barranco, solo por fuera mientras siguen las obras.',
              'Parque municipal, útil como punto de descanso.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Recorrer esta zona lleva alrededor de una hora a paso tranquilo. Si te interesa la parte documentada del distrito, la <a href="/historia/">guía de historia</a> aporta contexto antes o después del paseo.'
          }
        ]
      },
      {
        id: 'museo-cultura',
        h2: 'Un museo o espacio cultural a media mañana',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La media jornada gana con una parada cultural. La opción más cercana al puente es el <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a>, que se encuentra a menos de 15 minutos a pie según el propio museo. Para arte contemporáneo, el <a href="/mac-lima/">MAC Lima</a> queda algo más lejos y puede exigir un traslado corto.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Museo Pedro de Osma', texto: 'A menos de 15 minutos a pie del puente. Encaja bien a media mañana.' },
              { titulo: 'Espacios de arte y artesanía', texto: 'El barrio tiene galerías y tiendas; revisa la <a href="/dedalo-arte-artesania/">referencia de arte y artesanía</a> para orientarte.' },
              { titulo: 'MAC Lima', texto: 'Museo de arte contemporáneo. Requiere confirmar horarios y posible traslado corto.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios, precios y días de cierre de los museos y espacios culturales son datos variables y no están verificados en el momento de esta publicación. Confírmalos con cada establecimiento antes de ir.'
          }
        ]
      },
      {
        id: 'almuerzo',
        h2: 'Almuerzo en el barrio y regreso',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para almorzar, el barrio antiguo concentra la mayor oferta, con opciones que van desde menús hasta cartas más amplias. Si necesitas ideas, revisa la <a href="/restaurantes-cerca/">guía de restaurantes cerca</a>. Reserva si viajas en fin de semana o en temporada alta, aunque la disponibilidad cambia cada día.'
          },
          {
            tipo: 'lista',
            items: [
              'Almuerzo estimado: entre 60 y 90 minutos incluyendo el traslado a pie.',
              'Vuelve al punto de partida o dirígete a la parada de transporte más cómoda.',
              'Si te sobra tiempo, enlaza con la <a href="/barranco-dia-completo/">ruta de día completo</a>.'
            ]
          }
        ]
      },
      {
        id: 'logistica',
        h2: 'Logística: cómo llegar y cómo volver',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de este plan son estimaciones a pie y no están medidos sobre el terreno. Los horarios de museos, restaurantes y transporte deben confirmarse antes de ir, porque pueden variar sin aviso.'
          },
          {
            tipo: 'parrafo',
            html: 'Se llega al puente en transporte público o en taxi. Si vienes desde Miraflores, revisa la <a href="/como-llegar-desde-miraflores/">ruta desde Miraflores</a>; si vienes del centro, la <a href="/desde-centro-de-lima/">guía desde el centro de Lima</a>. Para el regreso, el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> es una referencia útil.'
          }
        ]
      },
      {
        id: 'franja-horaria',
        h2: 'Qué franja horaria elegir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La media jornada funciona mejor según la hora a la que empieces. Si arrancas por la mañana, aprovechas la luz y el barrio más tranquilo; si empiezas al mediodía, conviene almorzar primero y dejar el paseo para la tarde.'
          },
          {
            tipo: 'lista',
            items: [
              'Mañana: menos calor, más espacio en calles y plazas, mejor para fotos del barrio.',
              'Mediodía: momento de mayor movimiento gastronómico; reservar ayuda.',
              'Tarde: buena luz para el malecón, pero más gente en la quebrada.',
              'Evita empezar justo al caer la noche si quieres ver el barrio antiguo con detalle.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios de museos, locales y transporte son datos variables y no están verificados en el momento de esta publicación. Antes de fijar tu franja horaria, confirma las aperturas del día.'
          }
        ]
      },
      {
        id: 'variantes',
        h2: 'Variantes de la media jornada según tus intereses',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El mismo bloque de cuatro horas se puede reorientar sin cambiar de barrio. Elige la variante según lo que más te interese y ajusta las paradas.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Cultural', texto: 'Da más peso al museo y a las galerías; revisa la <a href="/ruta-arte-y-museos/">ruta de arte y museos</a>.' },
              { titulo: 'Gastronómica', texto: 'Alarga el almuerzo y suma una pausa de café; mira la <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a>.' },
              { titulo: 'Con niños', texto: 'Reduce los tramos y añade descansos; la <a href="/barranco-en-familia/">ruta en familia</a> marca el ritmo.' },
              { titulo: 'Fotográfica', texto: 'Ordena las paradas según la luz; la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> orienta los encuadres.' }
            ]
          }
        ]
      },
      {
        id: 'reparto-tiempo',
        h2: 'Cómo repartir el tiempo sin prisas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con cuatro horas hay margen, pero conviene asignar un tope a cada bloque para no quedarse sin tiempo al final. La referencia es simple: deja siempre el último tramo para el regreso, nunca para una visita larga.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Bloque', 'Tope sugerido', 'Nota'],
            filas: [
              ['Puente y quebrada', '45 a 60 min', 'El descenso consume más de lo que parece'],
              ['Museo o espacio cultural', '60 a 90 min', 'Confirma horarios antes'],
              ['Almuerzo', '60 min', 'Reserva en temporada alta'],
              ['Paseo del barrio y regreso', '45 min', 'Deja margen para el transporte']
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos son estimaciones a pie y no están medidos sobre el terreno. Ajusta los topes según tu ritmo y el del grupo; conviene verificar los horarios reales del día.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuántas horas necesita Barranco para una visita media jornada?', a: 'Unas cuatro horas permiten cubrir el puente, el barrio antiguo, un espacio cultural y el almuerzo con margen.' },
      { q: '¿Cuánto se camina del puente al Museo Pedro de Osma?', a: 'Menos de 15 minutos a pie, según el dato difundido por el propio museo.' },
      { q: '¿Se puede almorzar en el barrio antiguo?', a: 'Sí. La oferta se concentra en el barrio antiguo y va desde menús hasta cartas más amplias; conviene reservar en temporada alta.' },
      { q: '¿Hace falta tomar transporte durante la media jornada?', a: 'No para el núcleo del barrio. Solo si añades el MAC Lima u otro punto alejado puede convenir un traslado corto.' },
      { q: '¿Es mejor empezar por el museo o por el puente?', a: 'Ambos órdenes funcionan. Empezar por el puente deja el bloque cultural para la media mañana; empezar por el museo permite almorzar antes.' },
      { q: '¿Se puede hacer la media jornada solo a pie?', a: 'Sí para el núcleo del barrio. Solo necesitarías un traslado corto si añades el MAC Lima u otro punto más alejado.' },
      { q: '¿Cuánto se tarda del puente a la Plazuela Chabuca Granda?', a: 'Unos 4 a 6 minutos a pie, según las estimaciones de esta guía; la plazuela queda a pocos pasos del puente.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Punto de partida de la media jornada.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito para componer el recorrido.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del recurso cultural.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Autoridad de Transporte Urbano (ATU)', texto: 'Referencia para el transporte público hacia el distrito.', href: 'https://www.gob.pe/atu' }
    ],
    relacionadas: ['barranco-dia-completo', 'museo-pedro-de-osma', 'restaurantes-cerca', 'como-llegar-desde-miraflores'],
    tipo: 'guia'
  },
  {
    slug: 'barranco-dia-completo',
    grupo: 'F',
    prioridad: 'P1',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Barranco en un día completo: puente, museo, malecón y atardecer',
    descripcion: 'Día completo en Barranco: puente, barrio antiguo, Museo Pedro de Osma, comida, malecón de Barranco y atardecer, con tiempos estimados y cómo volver.',
    h1: 'Barranco en un día completo: del puente al atardecer',
    entradilla:
      'Un día completo permite ver Barranco con calma: empezar en el Puente de los Suspiros, recorrer el barrio antiguo, visitar el Museo Pedro de Osma, almorzar, bajar al malecón y cerrar con el atardecer. Este plan reparte la jornada por franjas e indica los traslados a pie. Los tiempos son estimaciones y no están medidos sobre el terreno.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-hero.jpg',
    imagenAlt: 'Vista del Puente de los Suspiros, pasarela de madera sobre la quebrada de la Bajada de Baños en Barranco, Lima',
    secciones: [
      {
        id: 'manana',
        h2: 'Mañana: puente y barrio antiguo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La jornada arranca en el <strong>Puente de los Suspiros</strong>, en Jr. Batallón 271. Cruzar la pasarela de madera reabierta en agosto de 2026 y bajar por la Bajada de Baños es una buena forma de empezar con el paisaje de la quebrada. Después, el barrio antiguo se recorre a pie sin prisa.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Franja', 'Actividad', 'Duración estimada'],
            filas: [
              ['Mañana temprano', 'Puente y Bajada de Baños', '60 min'],
              ['Media mañana', 'Barrio antiguo y plazuela', '60 a 90 min'],
              ['Mediodía', 'Museo Pedro de Osma', '60 a 90 min'],
              ['Tarde', 'Almuerzo y malecón', '120 a 150 min'],
              ['Atardecer', 'Mirador y cierre del día', '45 a 60 min']
            ]
          }
        ]
      },
      {
        id: 'mediodia',
        h2: 'Mediodía: Museo Pedro de Osma',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a> está a menos de 15 minutos a pie del puente, según el dato difundido por el propio museo. Encaja bien a mediodía y aporta la parte más tranquila de la jornada, antes del movimiento de la tarde.'
          },
          {
            tipo: 'aviso',
            html: 'Los horarios, precios y días de cierre del museo son datos variables y no están verificados en el momento de esta publicación. Confírmalos antes de ir, porque pueden cambiar por temporada o mantenimiento.'
          },
          {
            tipo: 'parrafo',
            html: 'Si el museo estuviera cerrado, puedes sustituirlo por los espacios de arte y artesanía del barrio, descritos en la <a href="/ruta-arte-y-museos/">ruta de arte y museos</a>.'
          }
        ]
      },
      {
        id: 'tarde',
        h2: 'Tarde: comida y malecón',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Después del recorrido cultural, toca comer. El barrio antiguo concentra la oferta gastronómica; revisa la <a href="/restaurantes-cerca/">guía de restaurantes cerca</a> para orientarte. Tras el almuerzo, el plan baja hacia el <a href="/malecon-de-barranco/">malecón de Barranco</a>, que ofrece vistas abiertas al mar.'
          },
          {
            tipo: 'lista',
            items: [
              'Almuerzo estimado: 90 minutos con calma.',
              'Traslado al malecón: variable según el punto de partida; a pie puede requerir 15 a 25 minutos.',
              'Si prefieres café, revisa la <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a> para una pausa.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'El malecón es un buen lugar para caminar sin objetivo concreto y esperar la mejor luz del día. Lleva una prenda de abrigo, porque al caer la tarde la humedad se nota.'
          }
        ]
      },
      {
        id: 'atardecer',
        h2: 'Atardecer en el malecón',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El atardecer es el cierre natural del día. Desde el malecón y sus miradores se ve cómo cae la luz sobre el mar y la costa. Si buscas ideas concretas, la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> detalla puntos y momentos. Para una versión centrada solo en este tramo, está la <a href="/atardecer-y-cena/">ruta de atardecer y cena</a>.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Luz de la tarde', texto: 'Los últimos minutos de sol suelen dar los tonos más cálidos sobre el mar.' },
              { titulo: 'Miradores', texto: 'Los miradores del malecón permiten ver la costa sin alejarte del barrio.' },
              { titulo: 'Si hay garúa', texto: 'Con cielo cubierto el atardecer se ve menos; el <a href="/que-hacer-en-barranco-con-garua/">plan para días de garúa</a> ofrece alternativas.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Hora exacta del atardecer, visibilidad y clima cambian cada día. Consulta fuentes de clima y horarios solares antes de planificar el cierre de la jornada; no presentamos estos datos como fijos.'
          }
        ]
      },
      {
        id: 'cierre',
        h2: 'Cierre del día y regreso',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Los horarios, accesos y cierres deben confirmarse antes de ir, especialmente al planificar un día entero.'
          },
          {
            tipo: 'parrafo',
            html: 'Para volver, dirígete al <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> o toma un taxi. Si vienes desde Miraflores, la <a href="/como-llegar-desde-miraflores/">ruta desde Miraflores</a> sirve para el regreso; si vienes del centro, revisa la <a href="/desde-centro-de-lima/">guía desde el centro de Lima</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Deja margen para la vuelta antes de que anochezca.',
              'Ten a mano el número de tu alojamiento por si necesitas indicaciones.',
              'Guarda agua y una prenda de abrigo para el tramo final junto al mar.'
            ]
          }
        ]
      },
      {
        id: 'arranque',
        h2: 'Cómo arrancar la mañana sin prisas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El día completo rinde más si la primera hora se dedica a ubicarse. Llegar al puente con calma, ver el entorno y decidir el orden de la jornada evita carreras después, cuando el barrio se llena.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Llega temprano', texto: 'Empieza en el puente por Jr. Batallón 271, antes de que aumente el tránsito del barrio.' },
              { titulo: 'Cruza y baja', texto: 'Recorre la pasarela y baja un tramo de la Bajada de Baños para ver la quebrada.' },
              { titulo: 'Decide el bloque cultural', texto: 'Confirma el horario del museo y ajusta la mañana a esa apertura.' },
              { titulo: 'Camina sin objetivo', texto: 'Dedica media hora a las calles del barrio antiguo antes de seguir.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El horario de apertura del museo y de los locales condiciona todo el reparto del día. Es un dato variable que conviene verificar antes de fijar la secuencia de la jornada.'
          }
        ]
      },
      {
        id: 'pausas',
        h2: 'Pausas, café y comidas durante el día',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un día entero exige pausas. El barrio antiguo ofrece cafeterías y restaurantes repartidos, de modo que siempre hay un lugar para descansar sin salir del recorrido. La <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a> y la <a href="/restaurantes-cerca/">guía de restaurantes cerca</a> pueden orientarte.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Media mañana', texto: 'Una pausa de café corta entre el barrio antiguo y el museo.' },
              { titulo: 'Almuerzo', texto: 'Bloque de 90 minutos con calma, mejor antes del tramo al malecón.' },
              { titulo: 'Tarde', texto: 'Si el plan incluye una copa, revisa la <a href="/bares-y-pisco/">guía de bares y pisco</a>.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'La disponibilidad, los horarios de cocina y las cartas de los locales son datos variables y no están verificados en el momento de esta publicación. Confirma antes de ir, sobre todo en temporada alta.'
          }
        ]
      },
      {
        id: 'variantes-dia',
        h2: 'Variantes del día según clima y energía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'No todos los días completos se viven igual. El clima y tu energía mandan igual que el reloj. Estas variantes permiten salvar la jornada sin renunciar a lo esencial.'
          },
          {
            tipo: 'lista',
            items: [
              'Con garúa: prioriza museo, galerías y cafeterías; deja la quebrada para el final y solo si el piso está seco.',
              'Con sol fuerte: adelanta el puente y la quebrada a primera hora y reserva el malecón para la tarde.',
              'Con poca energía: recorta el malecón y cierra el día en el barrio antiguo y su plazuela.',
              'Con más tiempo: suma los espacios de arte y artesanía del barrio antes del atardecer.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las condiciones meteorológicas cambian cada día y no pueden preverse con certeza. Los tiempos de esta jornada son estimaciones a pie y no están medidos sobre el terreno; conviene verificar el pronóstico y los accesos antes de salir.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuánto dura un día completo en Barranco?', a: 'Entre seis y ocho horas cubriendo puente, barrio antiguo, museo, almuerzo, malecón y atardecer, según el ritmo.' },
      { q: '¿Qué incluye la jornada completa?', a: 'Puente y Bajada de Baños por la mañana, el Museo Pedro de Osma a mediodía, almuerzo y malecón por la tarde y el atardecer como cierre.' },
      { q: '¿Se puede hacer todo a pie?', a: 'El núcleo del barrio sí; el tramo al malecón puede requerir 15 a 25 minutos a pie y no es obligatorio hacerlo caminando.' },
      { q: '¿Y si llueve o hay garúa?', a: 'Con garúa el atardecer se ve menos. Puedes seguir un plan con menos tiempo a la intemperie, como el descrito para días de garúa.' },
      { q: '¿Se puede hacer el día completo sin coche?', a: 'Sí, casi todo se recorre a pie y el resto se resuelve con taxi o transporte público; el tramo al malecón es el que puede requerir un traslado.' },
      { q: '¿Cuánto conviene dejar para el atardecer?', a: 'Unos 45 a 60 minutos, llegando antes de que caiga la luz para ubicarte en el malecón o un mirador.' },
      { q: '¿Qué hago si el museo está cerrado ese día?', a: 'Sustitúyelo por los espacios de arte y artesanía del barrio o por el MAC Lima, y ajusta el resto del día a ese cambio.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Punto de partida del día completo.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y del distrito.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del recurso cultural.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['barranco-medio-dia', 'museo-pedro-de-osma', 'malecon-de-barranco', 'restaurantes-cerca'],
    tipo: 'guia'
  },
  {
    slug: 'atardecer-y-cena',
    grupo: 'F',
    prioridad: 'P1',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Atardecer y cena en Barranco: ruta para parejas y fotógrafos',
    descripcion: 'Dónde ver el atardecer en Barranco y cómo enlazarlo con una cena en el barrio: puntos de luz, consejos de fotografía, tiempos a pie y regreso.',
    h1: 'Atardecer y cena en Barranco: de la luz al mantel',
    entradilla:
      'Esta ruta está pensada para quienes quieren ver el atardecer en Barranco y enlazarlo con una cena en el barrio antiguo. Combina miradores, el puente y el malecón, con tiempos estimados a pie y una idea clara de cómo volver. Los tiempos son orientativos y no están medidos sobre el terreno.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-madera.jpg',
    imagenAlt: 'Detalle de la madera del Puente de los Suspiros en Barranco, Lima, con luz de tarde',
    secciones: [
      {
        id: 'por-que',
        h2: 'Por qué el atardecer encaja con la cena',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco reúne dos condiciones difíciles de encontrar juntas: puntos altos con vista al mar y un barrio antiguo con oferta para cenar a pocos minutos. Eso permite ver caer la luz y, sin grandes desplazamientos, sentarse a comer.'
          },
          {
            tipo: 'parrafo',
            html: 'La ruta funciona para parejas y también para quienes van con cámara. El orden sugerido es: puente, mirador, malecón y, para cerrar, cena en el barrio. La mayor parte se hace a pie.'
          }
        ]
      },
      {
        id: 'donde',
        h2: 'Dónde ver el atardecer',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <a href="/malecon-de-barranco/">malecón de Barranco</a> es el punto natural para el atardecer, por su apertura hacia el mar. Los miradores, como el <a href="/mirador-catalina-recavarren/">mirador Catalina Recavarren</a>, ofrecen vistas desde altura. El puente, aunque no mira al mar, sirve como inicio del paseo y enlace con el barrio.'
          },
          {
            tipo: 'lista',
            items: [
              'Puente de los Suspiros: arranque del recorrido y contexto del barrio.',
              'Mirador Catalina Recavarren: vista desde altura sobre la costa.',
              'Malecón de Barranco: horizonte abierto para el momento de la puesta de sol.',
              'Calles del barrio antiguo: vuelta al ambiente urbano camino a la cena.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La hora del atardecer y la visibilidad varían cada día y según la estación. Verifica el horario solar y las condiciones del cielo antes de ir; no presentamos estos datos como fijos.'
          }
        ]
      },
      {
        id: 'fotos',
        h2: 'Consejos para fotos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La luz de la tarde es amable con las fotos urbanas y costeras. Para aprovecharla, llega con margen antes del momento de la puesta de sol y camina el tramo para elegir el encuadre. La <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> desarrolla el tema con más detalle.'
          },
          {
            tipo: 'lista',
            items: [
              'Llega 20 a 30 minutos antes para ubicarte y ajustar la cámara.',
              'Protege el equipo de la humedad en época de garúa.',
              'Si buscas poca gente, evita la franja inmediatamente anterior a la puesta de sol.'
            ]
          }
        ]
      },
      {
        id: 'cena',
        h2: 'Cómo enlazar con la cena en el barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Tras el atardecer, vuelve al barrio antiguo caminando. La oferta gastronómica es amplia; revisa la <a href="/restaurantes-cerca/">guía de restaurantes cerca</a> para ideas y la <a href="/bares-y-pisco/">guía de bares y pisco</a> si el plan incluye una copa después de comer.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Cena tranquila', texto: 'El barrio antiguo concentra la oferta; reserva si es fin de semana o temporada alta.' },
              { titulo: 'Antojo nocturno', texto: 'Para algo informal, la <a href="/anticuchos-y-picarones/">referencia de anticuchos y picarones</a> puede encajar.' },
              { titulo: 'Después de cenar', texto: 'Revisa la <a href="/visita-de-noche/">guía de visita de noche</a> si quieres alargar la velada.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Horarios de cocina, disponibilidad y precios de los locales son datos variables y no están verificados en el momento de esta publicación. Confirma antes de ir.'
          }
        ]
      },
      {
        id: 'logistica',
        h2: 'Regreso, seguridad y clima',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Los horarios, accesos y condiciones deben confirmarse antes de ir.'
          },
          {
            tipo: 'parrafo',
            html: 'Para volver de noche, lo más cómodo es un taxi solicitado por aplicación o el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a>, con la precaución de salir con tiempo. Entre mayo y octubre la garúa puede dejar el piso de la quebrada resbaladizo; si camino de vuelta pasa por la Bajada de Baños, extrema la precaución o toma un desvío por calles planas.'
          }
        ]
      },
      {
        id: 'itinerario-horas',
        h2: 'Itinerario estimado, hora a hora',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como la hora del atardecer cambia con la estación, el itinerario se plantea en relación al sol y no con horas fijas. La secuencia sirve igual en cualquier época del año: solo se desplaza.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Momento', 'Qué haces', 'Duración estimada'],
            filas: [
              ['Antes del atardecer', 'Paseo por el puente y el barrio antiguo', '30 a 45 min'],
              ['30 min antes', 'Llegada al malecón y elección del punto de vista', '20 a 30 min'],
              ['Puesta de sol', 'Observación y fotos en el malecón o un mirador', '30 a 45 min'],
              ['Después', 'Regreso a pie al barrio antiguo y cena', '60 a 90 min']
            ]
          },
          {
            tipo: 'aviso',
            html: 'La hora exacta del atardecer varía a lo largo del año y con ella todo el itinerario. Consulta el horario solar del día antes de fijar tus horas; no presentamos franjas fijas.'
          }
        ]
      },
      {
        id: 'para-parejas',
        h2: 'Ideas para una salida en pareja',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La combinación de mirador y cena hace que esta ruta encaje bien en una salida en pareja. No hace falta un plan complicado: basta con llegar con margen, elegir un punto tranquilo para ver la luz y reservar mesa cerca.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Sin prisa', texto: 'Llega con antelación y camina el tramo del malecón hasta encontrar el ángulo que prefieras.' },
              { titulo: 'Cena cerca', texto: 'Elige un local del barrio antiguo para no alejarte del ambiente tras el atardecer.' },
              { titulo: 'Brindis', texto: 'Si el plan incluye pisco, revisa la <a href="/bares-y-pisco/">guía de bares y pisco</a>.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'La disponibilidad de mesas, los horarios de cocina y las cartas varían; conviene reservar si la salida es en fin de semana o en temporada alta. No garantizamos disponibilidad en locales concretos.'
          }
        ]
      },
      {
        id: 'plan-b',
        h2: 'Plan B si el cielo no acompaña',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La garúa o el cielo cubierto pueden dejar sin atardecer. En ese caso la ruta no se pierde: se convierte en un paseo urbano con cena, con menos tiempo a la intemperie. El <a href="/que-hacer-en-barranco-con-garua/">plan para días de garúa</a> desarrolla las alternativas.'
          },
          {
            tipo: 'lista',
            items: [
              'Sustituye el malecón por calles del barrio antiguo y pausas en cafeterías.',
              'Adelanta la cena y reserva con antelación si el tiempo empeora.',
              'Si buscas interiores, revisa la <a href="/ruta-arte-y-museos/">ruta de arte y museos</a>.',
              'Deja el atardecer para otra jornada si el cielo está cerrado.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'No es posible garantizar cielo despejado ni visibilidad del horizonte. Consulta el pronóstico y la humedad antes de salir; los tiempos son estimaciones y no están medidos sobre el terreno.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Dónde se ve mejor el atardecer en Barranco?', a: 'En el malecón de Barranco y en miradores como el Catalina Recavarren, por su apertura hacia el mar.' },
      { q: '¿Se puede cenar después de ver el atardecer?', a: 'Sí. El barrio antiguo está a poca distancia a pie y concentra la oferta de restaurantes.' },
      { q: '¿Cuánto antes conviene llegar para las fotos?', a: 'Unos 20 a 30 minutos, para elegir el encuadre y ajustar la cámara con margen.' },
      { q: '¿Qué precauciones tomar al volver de noche?', a: 'Usa taxi por aplicación o el Metropolitano, y evita la quebrada resbaladiza si hay garúa, prefiriendo calles planas.' },
      { q: '¿A qué hora conviene empezar la ruta?', a: 'Unos 30 a 45 minutos antes del atardecer, para llegar al malecón con margen y elegir el punto de vista.' },
      { q: '¿Es una ruta solo para parejas?', a: 'No. Está pensada para parejas y fotógrafos, pero sirve para cualquier persona que quiera ver el atardecer y cenar después.' },
      { q: '¿Qué pasa si hay garúa ese día?', a: 'El atardecer se ve menos. Puedes cambiar el malecón por el barrio antiguo y adelantar la cena, siguiendo el plan para días de garúa.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y del distrito.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito para componer el recorrido.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito donde se ubica el puente.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['fotos-y-atardecer', 'malecon-de-barranco', 'restaurantes-cerca', 'bares-y-pisco'],
    tipo: 'guia'
  },
  {
    slug: 'ruta-arte-y-museos',
    grupo: 'F',
    prioridad: 'P1',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Ruta de arte y museos en Barranco: Osma, artesanía y MAC Lima',
    descripcion: 'Combinación cultural en Barranco: Museo Pedro de Osma, espacios de arte y artesanía del barrio y MAC Lima, con orden sugerido, tiempos y cómo volver.',
    h1: 'Ruta de arte y museos en Barranco',
    entradilla:
      'Barranco concentra propuestas culturales en poco espacio. Esta ruta combina el Museo Pedro de Osma, los espacios de arte y artesanía del barrio y el MAC Lima en una sola jornada. El orden sugerido parte del puente y reparte los traslados a pie. Los tiempos son estimaciones y conviene verificar horarios antes de ir.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'panorama',
        h2: 'Panorama cultural de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco tiene una larga tradición cultural: fue el balneario de verano de Lima en el siglo XIX y, desde comienzos del siglo XX, refugio de poetas, pintores y bohemios. Esa herencia se traduce hoy en museos, galerías y tiendas de artesanía repartidas por el barrio antiguo y sus alrededores.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Parada', 'Enfoque', 'Traslado a pie', 'Permanencia estimada'],
            filas: [
              ['Puente de los Suspiros', 'Punto de partida', 'Inicio', '10 min'],
              ['Museo Pedro de Osma', 'Colección y arte', 'Menos de 15 min', '60 a 90 min'],
              ['Espacios de arte y artesanía', 'Galerías y tiendas', '5 a 15 min', '30 a 60 min'],
              ['MAC Lima', 'Arte contemporáneo', 'Traslado corto', '60 a 90 min']
            ]
          }
        ]
      },
      {
        id: 'pedro-de-osma',
        h2: 'Museo Pedro de Osma',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a> está a menos de 15 minutos a pie del puente, según el dato difundido por el propio museo. Suele ser la primera parada cultural de la ruta por su cercanía y por el tiempo que exige una visita con calma.'
          },
          {
            tipo: 'aviso',
            html: 'Los horarios, precios y días de cierre del museo son datos variables y no están verificados en el momento de esta publicación. Confírmalos antes de ir.'
          }
        ]
      },
      {
        id: 'arte-y-artesania',
        h2: 'Espacios de arte y artesanía del barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El barrio antiguo reúne galerías y tiendas de artesanía que se recorren a pie. La <a href="/dedalo-arte-artesania/">referencia de arte y artesanía</a> ayuda a ubicarlas. También hay arte urbano: la <a href="/murales-street-art-barranco/">guía de murales y street art</a> señala dónde buscar las intervenciones más visibles.'
          },
          {
            tipo: 'lista',
            items: [
              'Galerías pequeñas y tiendas de diseño del barrio antiguo.',
              'Murales y arte urbano en calles cercanas al puente.',
              'Compras posibles con horarios variables según cada local.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Este tramo es flexible: dura entre 30 y 60 minutos y se puede acortar o alargar según el interés. Es, además, el enlace natural entre el museo y el resto de la jornada.'
          }
        ]
      },
      {
        id: 'mac-lima',
        h2: 'MAC Lima: arte contemporáneo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <a href="/mac-lima/">MAC Lima</a> aporta la parte contemporánea de la ruta. Queda algo más alejado del barrio antiguo, de modo que puede requerir un traslado corto en taxi o transporte. Dedícale entre 60 y 90 minutos si quieres verlo con calma.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Cercanía relativa', texto: 'No está junto al puente; calcula un traslado corto desde el barrio antiguo.' },
              { titulo: 'Complemento', texto: 'Combina bien con el Museo Pedro de Osma para cubrir arte clásico y contemporáneo.' },
              { titulo: 'Verifica antes', texto: 'Horarios y programación cambian con frecuencia; confirma el día de tu visita.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'La programación, los horarios y los precios del MAC Lima son datos variables y no están verificados en el momento de esta publicación.'
          }
        ]
      },
      {
        id: 'orden',
        h2: 'Cómo ordenar la ruta y cómo volver',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Los horarios y accesos de museos y galerías deben confirmarse antes de ir.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza temprano', texto: 'Arranca en el puente y dirígete al Museo Pedro de Osma para aprovechar la mañana.' },
              { titulo: 'Continúa por el barrio', texto: 'Recorre galerías, artesanía y murales del barrio antiguo a pie.' },
              { titulo: 'Cierra en el MAC Lima', texto: 'Deja el museo de arte contemporáneo para la tarde, con un traslado corto.' },
              { titulo: 'Regresa', texto: 'Vuelve al barrio y toma el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> o un taxi.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si algún espacio está cerrado, la ruta no se pierde: el barrio antiguo mantiene galerías y arte urbano abiertos al paseo. La <a href="/ruta-45-minutos/">ruta de 45 minutos</a> sirve como versión corta si el tiempo se reduce.'
          }
        ]
      },
      {
        id: 'murales-rec',
        h2: 'Murales y arte urbano dentro del recorrido',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La ruta no es solo de interiores. El barrio antiguo tiene murales y arte urbano que se ven caminando entre una parada y otra. Integrarlos al recorrido no cuesta tiempo extra si se hacen a pie los tramos entre museos y galerías.'
          },
          {
            tipo: 'lista',
            items: [
              'Murales en calles cercanas al puente y a la <a href="/plazuela-chabuca-granda/">Plazuela Chabuca Granda</a>.',
              'Fachadas y muros intervenidos del barrio antiguo.',
              'Tiendas de artesanía y diseño junto a las galerías; ver la <a href="/dedalo-arte-artesania/">referencia de arte y artesanía</a>.',
              'La <a href="/murales-street-art-barranco/">guía de murales y street art</a> ayuda a ubicar las obras más visibles.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los murales son obras en espacios abiertos y pueden cambiar, cubrirse o desaparecer con el tiempo. No garantizamos que una obra concreta siga visible el día de tu visita.'
          }
        ]
      },
      {
        id: 'reparto-tiempos',
        h2: 'Cómo repartir los tiempos entre paradas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La ruta cultural se sostiene en tres paradas principales. El reparto de tiempos depende de tu interés por el arte clásico o el contemporáneo, pero conviene fijar un tope para no quedarte sin tarde.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Parada', 'Tiempo sugerido', 'Consejo'],
            filas: [
              ['Museo Pedro de Osma', '60 a 90 min', 'Deja la visita con calma para la mañana'],
              ['Arte y artesanía del barrio', '30 a 60 min', 'Tramo flexible, se acorta o alarga'],
              ['Murales y arte urbano', '15 a 30 min', 'Se ven de paso entre paradas'],
              ['MAC Lima', '60 a 90 min', 'Requiere traslado corto; confirma horarios']
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos son estimaciones a pie y no están medidos sobre el terreno. Los horarios de museos y galerías son datos variables que deben confirmarse antes de ir.'
          }
        ]
      },
      {
        id: 'plan-b',
        h2: 'Plan B si un museo o galería está cerrado',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Los cierres por mantenimiento o cambio de exposición son habituales en espacios culturales. Tener una alternativa evita que la ruta se quede sin contenido.'
          },
          {
            tipo: 'lista',
            items: [
              'Recorre murales y arte urbano del barrio, que no dependen de horarios de apertura.',
              'Pasa por galerías y tiendas de artesanía; muchas abren en horario comercial.',
              'Si un museo cierra, considera el otro como parada principal de la jornada.',
              'Como versión más corta, usa la <a href="/ruta-45-minutos/">ruta de 45 minutos</a> y deja lo cultural para otro día.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'No garantizamos la apertura de museos ni galerías. La programación y los horarios cambian con frecuencia; verifica con cada espacio antes de organizar la visita.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Qué museos combina esta ruta?', a: 'El Museo Pedro de Osma y el MAC Lima, además de los espacios de arte y artesanía del barrio antiguo.' },
      { q: '¿Está el Museo Pedro de Osma cerca del puente?', a: 'Sí. Está a menos de 15 minutos a pie, según el dato difundido por el propio museo.' },
      { q: '¿El MAC Lima está en el barrio antiguo?', a: 'No exactamente. Queda algo más alejado, por lo que puede requerir un traslado corto.' },
      { q: '¿Cuánto tiempo necesita la ruta completa?', a: 'Depende del ritmo, pero una jornada de mañana y tarde permite cubrir las tres paradas culturales con calma.' },
      { q: '¿La ruta incluye arte urbano además de museos?', a: 'Sí. Los murales y el street art del barrio antiguo se ven de paso entre paradas, sin necesidad de un desplazamiento aparte.' },
      { q: '¿Cuánto tiempo conviene dedicar a cada museo?', a: 'Entre 60 y 90 minutos por museo, más 30 a 60 minutos para galerías y artesanía, según el interés.' },
      { q: '¿Puedo hacer la ruta en media jornada?', a: 'Con menos tiempo, deja el MAC Lima para otra visita y concentra la jornada en el Museo Pedro de Osma, las galerías y el arte urbano.' }
    ],
    fuentes: [
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del recurso cultural del distrito.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos culturales del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto del distrito y su patrimonio.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' }
    ],
    relacionadas: ['museo-pedro-de-osma', 'mac-lima', 'dedalo-arte-artesania', 'murales-street-art-barranco'],
    tipo: 'guia'
  },
  {
    slug: 'barranco-en-familia',
    grupo: 'F',
    prioridad: 'P2',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Barranco en familia: ruta para visitantes con niños',
    descripcion: 'Ruta por Barranco con niños: tramos cortos, puntos de descanso, servicios disponibles y qué conviene evitar, con tiempos estimados y cómo volver.',
    h1: 'Barranco en familia: recorrido corto y con descansos',
    entradilla:
      'Visitar Barranco con niños pide un plan distinto: tramos cortos, descansos frecuentes y atención a los desniveles de la quebrada. Esta ruta propone un recorrido sencillo alrededor del puente, con puntos de descanso y servicios. Los tiempos son estimaciones a pie y no están medidos sobre el terreno.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'enfoque',
        h2: 'Enfoque: tramos cortos y descansos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con niños, la prioridad es que el paseo sea llevadero. Conviene concentrarse en el núcleo del puente y el barrio antiguo, dejar la quebrada para un tramo corto y reservar descansos en espacios abiertos como el <a href="/parque-municipal-barranco/">parque municipal</a>.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Tramo', 'Qué se hace', 'Tiempo estimado', 'Descanso'],
            filas: [
              ['Puente de los Suspiros', 'Cruce corto y observación', '10 min', 'Sí'],
              ['Mirador de la quebrada', 'Solo el primer tramo, sin bajar del todo', '10 a 15 min', 'Sí'],
              ['Barrio antiguo', 'Paseo por calles planas', '30 min', 'Según necesidad'],
              ['Plazuela y parque', 'Juego y pausa final', '20 a 30 min', 'Sí']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La idea es que los niños marquen el ritmo. Si el paseo se alarga o aparece el cansancio, conviene cerrar el recorrido en la plazuela o en el parque y dejar el resto para otra ocasión. Un plan corto bien cumplido funciona mejor que uno largo a medias.'
          }
        ]
      },
      {
        id: 'recorrido',
        h2: 'Recorrido sugerido con niños',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Puente de los Suspiros', texto: 'Cruza la pasarela de madera con los niños de la mano. El cruce es corto y permite ver la quebrada sin bajar.' },
              { titulo: 'Bajada de Baños, solo el inicio', texto: 'Baja un tramo corto si el piso está seco y vuelve a subir. Evita el descenso completo con niños pequeños por los escalones.' },
              { titulo: 'Barrio antiguo', texto: 'Recorre calles planas alrededor del puente y la plazuela, con paradas frecuentes.' },
              { titulo: 'Plazuela Chabuca Granda', texto: 'Cierra el paseo en un espacio pequeño y tranquilo, con menos riesgo que la quebrada.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La Ermita de Barranco está en restauración desde junio de 2026, así que se observa solo por fuera. Con niños, verla desde la calle es suficiente y evita complicaciones.'
          }
        ]
      },
      {
        id: 'servicios',
        h2: 'Servicios y puntos de descanso',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El barrio antiguo ofrece opciones para parar: cafeterías, restaurantes y tiendas. La <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a> puede servir para una pausa. Los baños suelen estar disponibles en locales comerciales, aunque su uso depende de cada establecimiento.'
          },
          {
            tipo: 'lista',
            items: [
              'Descansos en el parque municipal y en plazas del barrio.',
              'Pausas para comer o tomar algo en cafeterías del barrio antiguo.',
              'Baños en locales comerciales, con condiciones variables.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La disponibilidad de baños, servicios y locales abiertos es variable y no está verificada en el momento de esta publicación. Confírmala al llegar.'
          }
        ]
      },
      {
        id: 'evitar',
        h2: 'Qué conviene evitar',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'Bajar toda la Bajada de Baños con niños pequeños: hay escalones y desniveles.',
              'Transitar por la quebrada con garúa: las superficies pueden resbalar.',
              'Forzar recorridos largos sin pausas, sobre todo al mediodía.',
              'Llevar cochecitos a la quebrada, por los escalones.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si hay garúa, consulta el <a href="/que-hacer-en-barranco-con-garua/">plan para días de garúa</a>, que prioriza espacios con menos tiempo a la intemperie. Para más criterios, revisa la <a href="/con-ninos/">guía de visita con niños</a>.'
          }
        ]
      },
      {
        id: 'logistica',
        h2: 'Cómo llegar y cómo volver',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Los horarios, accesos y servicios deben confirmarse antes de ir.'
          },
          {
            tipo: 'parrafo',
            html: 'Llega en taxi o en transporte público para evitar caminatas largas antes de empezar. Desde Miraflores, revisa la <a href="/como-llegar-desde-miraflores/">ruta desde Miraflores</a>. Para el regreso, el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> es una referencia; con niños, un taxi puede resultar más cómodo.'
          },
          {
            tipo: 'lista',
            items: [
              'Lleva agua y una prenda ligera por si aparece la garúa.',
              'Elige calzado con buen agarre para los tramos escalonados.',
              'Evita las horas centrales del día si el sol está fuerte.',
              'Calcula el regreso con luz natural.'
            ]
          }
        ]
      },
      {
        id: 'ritmo-edades',
        h2: 'Cómo adaptar el ritmo según la edad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'No es lo mismo pasear con un bebé que con niños que ya caminan solos. El recorrido se ajusta a cada caso sin cambiar de zona: bastan más descansos y tramos más cortos.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Con bebé', texto: 'Evita la quebrada por los escalones y usa calles planas del barrio antiguo.' },
              { titulo: 'Con niños pequeños', texto: 'Tramos de 10 a 15 minutos con pausa clara en parques o plazas.' },
              { titulo: 'Con niños mayores', texto: 'Se puede sumar el primer tramo de la Bajada de Baños si el piso está seco.' },
              { titulo: 'Con grupo grande', texto: 'Fija un punto de encuentro en la plazuela antes de empezar.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos de esta ruta son estimaciones a pie y no están medidos sobre el terreno. Adápta los tramos al ritmo real de los niños; conviene verificar el estado de las calles al llegar.'
          }
        ]
      },
      {
        id: 'mochila-familiar',
        h2: 'Qué llevar en la mochila familiar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con niños, un par de cosas bien elegidas evitan interrupciones. No hace falta cargar mucho: lo esencial es agua, algo de abrigo y protección para la humedad.'
          },
          {
            tipo: 'lista',
            items: [
              'Agua y un tentempié para las pausas.',
              'Prenda ligera de abrigo: la humedad costera se nota al caer la tarde.',
              'Calzado con buen agarre para los tramos escalonados.',
              'Cambio de ropa ligero si viajas en época de garúa.',
              'Cochecito solo si te limitas a calles planas y accesibles.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La disponibilidad de servicios y locales puede variar; no garantizamos puntos de descanso abiertos en todo momento. Confirma al llegar y prevé alternativas.'
          }
        ]
      },
      {
        id: 'plan-hora-media',
        h2: 'Plan de una hora y plan de media jornada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La visita familiar admite dos escalas según la energía del grupo. Para un día cualquiera basta el plan corto; si el ánimo acompaña, se puede extender a media jornada.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Plan', 'Paradas', 'Tiempo estimado'],
            filas: [
              ['Corto', 'Puente y plazuela', '45 a 60 min'],
              ['Intermedio', 'Puente, barrio antiguo y parque', '90 min'],
              ['Media jornada', 'Puente, barrio antiguo, pausa y plazuela', '3 a 4 horas']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si eliges la media jornada, deja los descansos en el <a href="/parque-municipal-barranco/">parque municipal</a> y en la <a href="/plazuela-chabuca-granda/">Plazuela Chabuca Granda</a>. Con garúa, conviene quedarse en el plan corto.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Se puede visitar Barranco con niños pequeños?', a: 'Sí, con un plan de tramos cortos y descansos. Conviene evitar bajar toda la quebrada y adaptar el ritmo.' },
      { q: '¿Es seguro cruzar el puente con niños?', a: 'El cruce es corto y se hace de la mano. Evita la quebrada si hay garúa, porque el piso puede resbalar.' },
      { q: '¿Hay baños y lugares para descansar?', a: 'El barrio antiguo tiene cafeterías y locales; los baños dependen de cada establecimiento y su disponibilidad varía.' },
      { q: '¿Qué se debe evitar?', a: 'Bajar toda la Bajada de Baños, transitar la quebrada mojada y hacer recorridos largos sin pausas, sobre todo al mediodía.' },
      { q: '¿Cuál es la mejor hora para ir con niños?', a: 'La mañana o el final de la tarde, cuando hay menos calor y el barrio está más tranquilo. Evita las horas centrales si el sol está fuerte.' },
      { q: '¿Se puede usar cochecito en Barranco?', a: 'Solo en calles planas del barrio antiguo. La quebrada y la Bajada de Baños tienen escalones, así que no es recomendable bajar con cochecito.' },
      { q: '¿Cuánto dura un plan corto en familia?', a: 'Entre 45 y 60 minutos, cubriendo el puente y la plazuela con pausas; se puede extender a media jornada si el grupo aguanta.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito para planificar con niños.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos del puente y de su entorno.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Autoridad de Transporte Urbano (ATU)', texto: 'Referencia para el transporte público hacia el distrito.', href: 'https://www.gob.pe/atu' }
    ],
    relacionadas: ['con-ninos', 'bajada-de-banos', 'parque-municipal-barranco', 'cafeterias-y-desayunos'],
    tipo: 'guia'
  },
  {
    slug: 'ruta-sin-escaleras',
    grupo: 'F',
    prioridad: 'P2',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Ruta sin escaleras por Barranco: alternativa con menos desnivel',
    descripcion: 'Propuesta de recorrido por Barranco que intenta evitar escaleras y pendientes fuertes. Ruta no verificada sobre el terreno; debe confirmarse in situ.',
    h1: 'Ruta sin escaleras: alternativa con menos desnivel',
    entradilla:
      'La quebrada de Barranco y la Bajada de Baños tienen desniveles y escalones que pueden resultar difíciles. Esta ruta propone un recorrido que intenta evitarlos y concentrarse en las zonas más planas del barrio antiguo. Es importante advertir que esta propuesta no está verificada sobre el terreno y debe confirmarse in situ antes de seguirla.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'objetivo',
        h2: 'Objetivo: reducir escaleras y pendientes',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El objetivo es sencillo: recorrer Barranco reduciendo, en lo posible, las escaleras y las pendientes fuertes. Eso implica renunciar a buena parte de la Bajada de Baños, que es precisamente la zona con más desnivel, y concentrarse en el eje alto del barrio antiguo.'
          },
          {
            tipo: 'parrafo',
            html: 'No existe una ruta oficial sin barreras publicada por las fuentes consultadas. Por eso presentamos esta propuesta como orientación y no como itinerario garantizado.'
          }
        ]
      },
      {
        id: 'aviso-verificacion',
        h2: 'Aviso importante sobre esta ruta',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Esta ruta <strong>no está verificada sobre el terreno</strong>. No hemos comprobado tramo por tramo si está libre de escaleras, desniveles o pendientes, y la topografía de Barranco cambia de una calle a otra. Debe confirmarse <strong>in situ</strong> antes de seguirla, porque la quebrada y la Bajada de Baños tienen desniveles. Si dependes de un recorrido sin barreras, consulta también la <a href="/accesibilidad/">guía de accesibilidad</a>.'
          },
          {
            tipo: 'parrafo',
            html: 'Los tiempos que se indican son estimaciones a pie y no están medidos sobre el terreno. Los horarios, accesos y condiciones del pavimento deben verificarse antes de ir.'
          }
        ]
      },
      {
        id: 'tramos',
        h2: 'Tramos con más y menos desnivel',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como referencia general, la Bajada de Baños concentra los escalones y las pendientes más marcadas. Las calles del barrio antiguo, en la parte alta, tienden a ser más planas, aunque no siempre lo son. La siguiente tabla resume esa idea sin garantizar pendientes concretas.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Zona', 'Desnivel esperable', 'Comentario'],
            filas: [
              ['Bajada de Baños', 'Alto: escalones y pendiente', 'Evitarla en esta ruta'],
              ['Puente de los Suspiros', 'Bajo en el cruce', 'El cruce es llano; el acceso puede variar'],
              ['Barrio antiguo (parte alta)', 'Medio a bajo', 'Se recorre a pie; verificar tramos'],
              ['Malecón de Barranco', 'Medio', 'Puede requerir traslado; verificar accesos']
            ]
          },
          {
            tipo: 'aviso',
            html: 'La clasificación de desniveles de la tabla es orientativa y no está verificada sobre el terreno. Sirve como guía aproximada, no como garantía de que un tramo carezca de escaleras.'
          }
        ]
      },
      {
        id: 'alternativas',
        h2: 'Alternativas más llanas',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'Concentrar el paseo en el barrio antiguo y su plazuela.',
              'Observar la quebrada desde el borde alto, sin bajar por la Bajada de Baños.',
              'Observar la Ermita de Barranco por fuera, sin pretender entrar mientras siguen las obras.',
              'Usar taxi para tramos largos y evitar caminatas con pendiente.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si necesitas un recorrido aún más corto, la <a href="/ruta-45-minutos/">ruta de 45 minutos</a> puede adaptarse eliminando el descenso por la quebrada. Para criterios detallados sobre movilidad, revisa la <a href="/accesibilidad/">guía de accesibilidad</a>.'
          }
        ]
      },
      {
        id: 'volver',
        h2: 'Cómo volver y qué confirmar',
        bloques: [
          {
            tipo: 'aviso',
            html: 'Los tiempos son estimaciones a pie y no están medidos sobre el terreno. Antes de seguir esta ruta, confirma in situ el estado de las calles, la presencia de escaleras y los accesos disponibles.'
          },
          {
            tipo: 'parrafo',
            html: 'Para el regreso, un taxi por aplicación puede ser la opción más cómoda si quieres evitar pendientes. Como alternativa de transporte público, el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> es una referencia, aunque el acceso a la estación puede requerir algún tramo a pie cuyo desnivel conviene verificar.'
          }
        ]
      },
      {
        id: 'movilidad-reducida',
        h2: 'Cómo planificar si tienes movilidad reducida',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si dependes de un recorrido con poco desnivel, la planificación importa tanto como el itinerario. Conviene fijar pocas paradas, todas cercanas a los puntos donde te deja el transporte, y evitar los ejes con escalones.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Define el punto de llegada', texto: 'Elige un punto donde el vehículo pueda detenerse lo más cerca posible del punto de interés.' },
              { titulo: 'Acorta el número de paradas', texto: 'Prefiere dos o tres puntos llanos antes que un recorrido largo con tramos inciertos.' },
              { titulo: 'Fija un punto de descanso', texto: 'Identifica un espacio donde sentarte o hacer una pausa antes de seguir.' },
              { titulo: 'Confirma in situ', texto: 'Antes de seguir la ruta, verifica el estado del pavimento y la presencia de escaleras.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Esta ruta <strong>no está verificada sobre el terreno</strong> y no garantizamos la ausencia total de escaleras. Lo indicado es orientación y debe confirmarse <strong>in situ</strong>. Consulta también la <a href="/accesibilidad/">guía de accesibilidad</a>.'
          }
        ]
      },
      {
        id: 'apoyo-externo',
        h2: 'Apoyo externo: taxi, acompañante y descansos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Reducir el esfuerzo también depende de cómo te muevas entre puntos. Un taxi por aplicación permite saltar los tramos con pendiente y reservar tus energías para los lugares que quieres ver.'
          },
          {
            tipo: 'lista',
            items: [
              'Usa taxi para los tramos largos o con cuesta.',
              'Si vas acompañado, reparte tareas: uno mira el mapa y otro ayuda.',
              'Programa descansos cortos y frecuentes mejor que una pausa larga.',
              'Pregunta en tu alojamiento por el punto de bajada más cómodo.',
              'Guarda el número de un transporte de confianza por si necesitas volver antes.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La disponibilidad de taxis y la accesibilidad de los puntos de bajada son variables y no están verificadas. Los tiempos son estimaciones a pie y no están medidos sobre el terreno.'
          }
        ]
      },
      {
        id: 'checklist',
        h2: 'Lista de comprobación antes de salir',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'Confirmar que el punto de inicio tiene acceso sin escaleras.',
              'Revisar el estado del pavimento si ha llovido o hay garúa.',
              'Comprobar que el punto de descanso esté abierto.',
              'Tener alternativa de transporte para el regreso.',
              'Llevar agua y calzado con buen agarre.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Esta lista resume el criterio de la ruta: pocas paradas, tramos cortos y confirmación previa. Si algo no se puede verificar, la opción prudente es adaptar el plan y no forzar el recorrido.'
          },
          {
            tipo: 'aviso',
            html: 'Recuerda que esta propuesta <strong>no ha sido verificada sobre el terreno</strong> y que no se garantiza la ausencia total de escaleras. Confirma cada punto in situ antes de seguirlo.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Existe una ruta oficial sin escaleras en Barranco?', a: 'Las fuentes consultadas no publican una ruta oficial. Esta propuesta es orientativa y no está verificada sobre el terreno.' },
      { q: '¿Se puede evitar por completo la Bajada de Baños?', a: 'En esta ruta sí se propone evitarla, observando la quebrada desde el borde alto en lugar de bajar.' },
      { q: '¿Por qué la ruta no está verificada?', a: 'Porque la topografía del barrio cambia de una calle a otra y no la hemos comprobado tramo por tramo; debe confirmarse in situ.' },
      { q: '¿Cómo vuelvo evitando pendientes?', a: 'Un taxi por aplicación suele ser la opción más cómoda; si usas transporte público, verifica el acceso peatonal a la estación.' },
      { q: '¿Esta ruta está comprobada?', a: 'No. No ha sido verificada sobre el terreno y debe confirmarse in situ; no garantizamos la ausencia total de escaleras.' },
      { q: '¿Cuántas paradas conviene incluir?', a: 'Pocas. Dos o tres puntos llanos y cercanos suelen ser más llevaderos que un recorrido largo con desniveles.' },
      { q: '¿Qué hago si encuentro escaleras en el camino?', a: 'Adapta el recorrido: cambia de calle, usa un taxi para ese tramo o limita la visita a la zona donde estés.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito para orientar el recorrido.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos del puente y de su entorno en la quebrada.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del recurso cultural.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Autoridad de Transporte Urbano (ATU)', texto: 'Referencia para el transporte público hacia el distrito.', href: 'https://www.gob.pe/atu' }
    ],
    relacionadas: ['accesibilidad', 'bajada-de-banos', 'ermita-de-barranco', 'como-llegar-desde-miraflores'],
    tipo: 'guia'
  },
  {
    slug: 'que-hacer-en-barranco-con-garua',
    grupo: 'F',
    prioridad: 'P2',
    grupoTitulo: 'Rutas y planes',
    titulo: 'Qué hacer en Barranco con garúa: plan para días de llovizna',
    descripcion: 'Plan alternativo para días de garúa en Barranco: qué se puede hacer, qué se moja, opciones con menos tiempo a la intemperie y qué llevar.',
    h1: 'Qué hacer en Barranco cuando hay garúa',
    entradilla:
      'Entre mayo y octubre, Barranco vive la garúa: humedad alta, cielo cubierto y llovizna ligera. No es una estación de lluvias fuertes, pero cambia el plan de visita. Esta guía propone alternativas para días de garúa, con opciones bajo techo y menos tiempo a la intemperie. Los tiempos son estimaciones y no están medidos sobre el terreno.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es la garúa y cuándo aparece',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La garúa es una llovizna muy fina y persistente, propia de la costa peruana. Se presenta sobre todo entre <strong>mayo y octubre</strong>, con humedad alta y cielo cubierto. No suele descargar agua en abundancia, pero deja todo húmedo y las superficies resbaladizas.'
          },
          {
            tipo: 'parrafo',
            html: 'El contraste con el verano es claro: entre diciembre y abril hay cielos más despejados y menos humedad. Para prever el día de tu visita, consulta fuentes meteorológicas como <a href="https://www.senamhi.gob.pe">SENAMHI</a> y <a href="https://open-meteo.com">Open-Meteo</a>, que permiten revisar el pronóstico y la humedad.'
          }
        ]
      },
      {
        id: 'que-hacer',
        h2: 'Qué se puede hacer con garúa',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La garúa no impide visitar Barranco; obliga a reorganizar el plan. Los espacios cubiertos, como museos, galerías y cafeterías, funcionan bien con esta climatología. El <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a> y el <a href="/mac-lima/">MAC Lima</a> son opciones con techo.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Museos y galerías', texto: 'Buen refugio con garúa; revisa la <a href="/ruta-arte-y-museos/">ruta de arte y museos</a>.' },
              { titulo: 'Cafeterías', texto: 'Pausas calientes a cubierto; consulta la <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a>.' },
              { titulo: 'Calles del barrio antiguo', texto: 'Se pueden recorrer con paraguas, aunque con menos tiempo al aire libre.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios, la disponibilidad y los precios de museos, galerías y locales son datos variables y no están verificados en el momento de esta publicación. Confírmalos antes de ir.'
          }
        ]
      },
      {
        id: 'que-se-moja',
        h2: 'Qué se moja y qué se resiente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con garúa, lo que más se resiente son las superficies al aire libre. La madera del puente y del entorno puede quedar húmeda, y la quebrada de la Bajada de Baños, con sus escalones y desniveles, se vuelve resbaladiza. Caminar por ahí exige precaución.'
          },
          {
            tipo: 'lista',
            items: [
              'Madera del puente y barandas: pueden estar húmedas.',
              'Escalones de la Bajada de Baños: riesgo de resbalón con la humedad.',
              'Equipo fotográfico y electrónico: conviene protegerlo de la humedad.',
              'Ropa y calzado: se humedecen con facilidad aunque la llovizna sea ligera.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para criterios generales sobre el clima del distrito, revisa la <a href="/clima-y-garua/">guía de clima y garúa</a>. Si vas con niños, el plan descrito en la <a href="/barranco-en-familia/">ruta en familia</a> se adapta bien a estos días.'
          }
        ]
      },
      {
        id: 'alternativas',
        h2: 'Alternativas con menos tiempo a la intemperie',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza por un museo', texto: 'Abre la jornada en un espacio con techo mientras la humedad es más baja.' },
              { titulo: 'Cruza el puente con cuidado', texto: 'Haz el cruce corto, si el paso está habilitado, y evita bajar la quebrada.' },
              { titulo: 'Haz pausas a cubierto', texto: 'Alterna tramos exteriores cortos con paradas en cafeterías o galerías.' },
              { titulo: 'Cierra temprano', texto: 'Aprovecha la luz de la tarde y vuelve antes de que suba la humedad.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos de este plan son estimaciones a pie y no están medidos sobre el terreno. Los horarios, accesos y condiciones del pavimento deben confirmarse antes de ir.'
          }
        ]
      },
      {
        id: 'que-llevar',
        h2: 'Qué llevar y cómo volver',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'Paraguas o capa ligera, más útil que un abrigo pesado.',
              'Calzado con suela antideslizante para las superficies húmedas.',
              'Una bolsa para proteger cámara o teléfono de la humedad.',
              'Una prenda de abrigo ligera, porque la humedad hace notar el frío.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para volver, un taxi por aplicación resulta cómodo con mal tiempo. Como opción de transporte público, el <a href="/metropolitano-bulevar-balta/">Metropolitano en el bulevar Balta</a> es una referencia, aunque conviene revisar el estado de los accesos peatonales bajo la llovizna.'
          },
          {
            tipo: 'parrafo',
            html: 'Si la garúa es intensa y el piso de la quebrada está muy húmedo, la opción más prudente es limitar la visita a espacios cubiertos y dejar el recorrido de la quebrada para un día más seco.'
          }
        ]
      },
      {
        id: 'atardecer-y-fotos',
        h2: 'Garúa, atardecer y fotografía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La garúa cambia por completo la luz. El cielo cubierto deja una iluminación difusa y plana, distinta de los tonos cálidos de un día despejado. Para quien fotografía, eso puede ser una ventaja o un límite, según lo que busque.'
          },
          {
            tipo: 'lista',
            items: [
              'El cielo cubierto suaviza las sombras y da un tono uniforme a las calles.',
              'La humedad puede empañar la lente: lleva un paño y protege el equipo.',
              'El atardecer se ve menos y más temprano; ajusta tus horarios.',
              'La <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> detalla puntos y momentos del día.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La visibilidad y la luz del día cambian con cada jornada y no pueden preverse con certeza. Los tiempos y horarios mencionados son estimaciones; conviene verificar el pronóstico antes de salir.'
          }
        ]
      },
      {
        id: 'plan-gastronomico',
        h2: 'Plan gastronómico bajo techo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con mal tiempo, la comida deja de ser un trámite y pasa a ser el plan. El barrio antiguo concentra cafeterías y restaurantes donde refugiarse entre tramos exteriores cortos. La <a href="/restaurantes-cerca/">guía de restaurantes cerca</a> y la <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a> sirven de orientación.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Desayuno', texto: 'Empieza el día en una cafetería mientras baja la humedad de la mañana.' },
              { titulo: 'Almuerzo', texto: 'Un bloque de 60 a 90 minutos a cubierto, con calma.' },
              { titulo: 'Antojo', texto: 'Para algo informal, la <a href="/anticuchos-y-picarones/">referencia de anticuchos y picarones</a> encaja.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios de cocina, la disponibilidad y las cartas de los locales son datos variables y no están verificados en el momento de esta publicación. Confirma antes de ir.'
          }
        ]
      },
      {
        id: 'pronostico',
        h2: 'Cómo leer el pronóstico antes de salir',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Revisa la humedad', texto: 'Una humedad muy alta en la costa suele acompañar a la garúa.' },
              { titulo: 'Mira el cielo previsto', texto: 'Cielo cubierto persistente es señal de un día gris en el barrio.' },
              { titulo: 'Comprueba el viento', texto: 'El viento puede despejar o reforzar la neblina a lo largo del día.' },
              { titulo: 'Decide el plan', texto: 'Si el pronóstico es de garúa, elige el recorrido bajo techo desde el inicio.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para el pronóstico, puedes usar fuentes meteorológicas como <a href="https://www.senamhi.gob.pe">SENAMHI</a> y <a href="https://open-meteo.com">Open-Meteo</a>. Revisa el dato el mismo día: la garúa puede aparecer o despejarse en pocas horas. Si prefieres un panorama general, la <a href="/clima-y-garua/">guía de clima y garúa</a> amplía el tema.'
          },
          {
            tipo: 'aviso',
            html: 'Ningún pronóstico garantiza el tiempo exacto de una jornada. Los tiempos de este plan son estimaciones y no están medidos sobre el terreno; conviene verificar las condiciones justo antes de salir.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuándo hay garúa en Barranco?', a: 'Sobre todo entre mayo y octubre, con humedad alta, cielo cubierto y llovizna ligera; de diciembre a abril hay cielos más despejados.' },
      { q: '¿Se puede visitar Barranco con garúa?', a: 'Sí. Conviene priorizar espacios cubiertos como museos, galerías y cafeterías, y reducir el tiempo al aire libre.' },
      { q: '¿Qué se moja o se resiente con la garúa?', a: 'Las superficies al aire libre, sobre todo la madera del puente y los escalones de la quebrada, además del equipo fotográfico.' },
      { q: '¿Qué conviene llevar?', a: 'Paraguas o capa ligera, calzado antideslizante y una bolsa para proteger cámara o teléfono de la humedad.' },
      { q: '¿Puedo hacer el recorrido completo con garúa?', a: 'Puedes hacer el barrio antiguo, pero conviene evitar la quebrada y la Bajada de Baños, que se vuelven resbaladizas con la humedad.' },
      { q: '¿La garúa es lo mismo que la lluvia?', a: 'No. La garúa es una llovizna muy fina y persistente propia de la costa peruana, típica entre mayo y octubre; no suele descargar agua en abundancia.' },
      { q: '¿Qué hago si la garúa empeora durante la visita?', a: 'Limita la visita a espacios cubiertos, adelanta la pausa en una cafetería o el regreso, y deja la quebrada para un día más seco.' }
    ],
    fuentes: [
      { titulo: 'SENAMHI (Servicio Nacional de Meteorología e Hidrología)', texto: 'Pronóstico y avisos meteorológicos del país.', href: 'https://www.senamhi.gob.pe' },
      { titulo: 'Open-Meteo', texto: 'Pronóstico abierto de temperatura y humedad para planificar la visita.', href: 'https://open-meteo.com' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito para un plan con mal tiempo.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos del puente y de su entorno en la quebrada.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' }
    ],
    relacionadas: ['clima-y-garua', 'museo-pedro-de-osma', 'cafeterias-y-desayunos', 'mac-lima'],
    tipo: 'guia'
  }
];
