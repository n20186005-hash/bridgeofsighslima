import type { GuiaPage } from './types';

// Grupo D · Lugares del entorno
export const atracciones: GuiaPage[] = [
  {
    slug: 'bajada-de-banos',
    grupo: 'D',
    prioridad: 'P0',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Bajada de Baños, Barranco: la quebrada que baja al mar',
    descripcion: 'Guía de la Bajada de Baños: la quebrada y la calle en pendiente que baja al mar en Barranco, su historia, su carácter de callejón y cómo recorrerla de arriba abajo.',
    h1: 'Bajada de Baños: la quebrada que baja al mar',
    entradilla:
      'La Bajada de Baños es la quebrada y la calle en pendiente que desciende desde el barrio antiguo de Barranco hacia el mar. El Puente de los Suspiros la cruza a media altura, de modo que el puente y la bajada forman una sola unidad de paisaje. Esta guía describe el descenso, su historia, el carácter del callejón, su pendiente y sus escalones, con distancias y tiempos estimados a pie desde el Puente de los Suspiros.',
    actualizado: '2026-11-02',
    imagen: '/images/bajada-de-banos.jpg',
    imagenAlt: 'Calle en pendiente con escalones de la Bajada de Baños en Barranco, Lima, descendiendo hacia el mar entre muros y vegetación',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es la Bajada de Baños',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La Bajada de Baños es, a la vez, una <strong>quebrada</strong> y una <strong>calle en pendiente</strong>. La quebrada es la hendidura natural del terreno; la calle es el recorrido que desciende por ella desde el barrio antiguo de Barranco hacia la costa. El Puente de los Suspiros la cruza a media altura, y ese cruce explica por qué ambos elementos se cuentan casi siempre juntos.'
          },
          {
            tipo: 'parrafo',
            html: 'Conviene no confundir los términos. Cuando se habla de la Bajada de Baños se puede aludir al descenso completo, al callejón que lo recorre o al entorno inmediato del puente. En esta guía usamos la expresión para referirnos al conjunto: la quebrada, la calle y el tramo que une el barrio antiguo con la zona baja cercana al mar.'
          }
        ]
      },
      {
        id: 'historia-descenso',
        h2: 'Historia del descenso hacia el mar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En el siglo XIX, Barranco era el <em>balneario de verano de Lima</em>. Las familias de la capital bajaban al distrito para pasar la temporada junto al mar, y los caminos que descendían hacia la costa cumplían una función cotidiana. El propio nombre de la bajada recuerda ese uso: era la ruta que llevaba a los baños de mar.'
          },
          {
            tipo: 'parrafo',
            html: 'Con el tiempo, el barrio cambió. A comienzos del siglo XX, Barranco pasó de balneario a refugio de poetas, pintores y bohemios, y la quebrada dejó de ser solo un camino para convertirse también en un rincón pintoresco. El puente que la cruza, atribuido a 1876, quedó integrado en ese paisaje, como se repasa en la <a href="/historia/">guía de historia</a>.'
          },
          {
            tipo: 'aviso',
            html: 'Los horarios, los accesos y el estado de conservación de la bajada pueden cambiar con el tiempo. Antes de ir, verifica la información vigente en fuentes municipales y comprueba en el lugar si el descenso está transitable.'
          }
        ]
      },
      {
        id: 'caracter-callejon',
        h2: 'El carácter del callejón',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Pasado el puente, el recorrido se estrecha y adquiere el aire de un <strong>callejón</strong>. Muros, vegetación y viviendas acompañan la bajada, y la vista se abre por tramos hacia la quebrada y, más abajo, hacia la costa. Es un espacio de tránsito, pero también de estancia breve: hay rincones que invitan a detenerse y mirar.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Muros y vegetación', texto: 'El sendero discurre encajado entre muros y plantas, con sombra intermitente según la hora del día.' },
              { titulo: 'Vista por tramos', texto: 'La perspectiva cambia a medida que se baja: primero la quebrada, después el entorno urbano y, al fondo, el mar.' },
              { titulo: 'Ambiente de barrio', texto: 'No es un espacio monumental, sino un rincón vivo del Barranco antiguo.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Ese carácter explica por qué el lugar aparece tanto en fotografías como en recorridos culturales. Si te interesa la parte visual del barrio, la <a href="/murales-street-art-barranco/">guía de murales y street art</a> y la <a href="/malecon-de-barranco/">guía del malecón de Barranco</a> completan la mirada hacia la costa.'
          }
        ]
      },
      {
        id: 'pendiente-escalones',
        h2: 'Pendiente, escalones y cómo se recorre',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La bajada tiene una <strong>pendiente marcada</strong> y combina tramos con escalones con otros de suelo continuo. El descenso resulta más cómodo que el ascenso, sobre todo si el piso está húmedo por la garúa.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza arriba', texto: 'Inicia el recorrido en el lado del barrio antiguo, junto al Puente de los Suspiros.' },
              { titulo: 'Baja con calma', texto: 'Ajusta el paso a los escalones y usa las barandas donde existan.' },
              { titulo: 'Detente en los tramos abiertos', texto: 'Aprovecha los huecos entre muros para mirar la quebrada y la costa.' },
              { titulo: 'Decide si subes o bajas', texto: 'Bajar y volver a subir exige esfuerzo; valora tu condición física antes de empezar.' }
            ]
          }
        ]
      },
      {
        id: 'recorrido-arriba-abajo',
        h2: 'Cómo recorrerla de arriba abajo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El recorrido más sencillo parte del Puente de los Suspiros y desciende por la bajada hasta la zona baja del entorno. A mitad de camino conviene detenerse y mirar hacia atrás: desde abajo, el puente de madera aparece enmarcado por la quebrada. Esa vista es una de las más reproducidas del distrito.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Tramo', 'Qué encontrarás', 'Qué conviene verificar'],
            filas: [
              ['Desde el puente', 'Inicio de la bajada, junto al barrio antiguo', 'Que el paso esté habilitado'],
              ['Tramo medio', 'Callejón con muros, vegetación y escalones', 'Estado del piso si ha lloviznado'],
              ['Zona baja', 'Acercamiento al entorno costero y al malecón', 'Accesos abiertos hacia el malecón'],
              ['Regreso', 'Ascenso por el mismo recorrido', 'Tu condición física y la hora de la visita']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Las distancias y los tiempos de caminata que citamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. El tramo es corto en distancia, pero la pendiente y los escalones hacen que se recorra más despacio de lo que sugiere un mapa. Planifica con margen, sobre todo si vas con niños o si buscas hacer fotografías con calma.'
          }
        ]
      },
      {
        id: 'verificar-antes',
        h2: 'Qué verificar antes de bajar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La bajada es un espacio real y cambiante: el estado del pavimento, la presencia de obras o el cierre puntual de un tramo pueden alterar por completo la experiencia. Por eso, antes de empezar el descenso conviene hacer una comprobación rápida y no dar por hecho que el recorrido estará igual que la última vez.'
          },
          {
            tipo: 'lista',
            items: [
              'Estado del piso: comprueba si hay tramos húmedos, sueltos o en reparación.',
              'Accesos: verifica que la entrada desde el lado del barrio antiguo esté abierta.',
              'Clima del día: con garúa o lluvia reciente, los escalones pueden resbalar.',
              'Hora de regreso: calcula la luz disponible si piensas volver subiendo.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'El estado de la bajada, sus accesos y su conservación son <strong>datos variables</strong>. No los presentamos como fijos: confírmalos sobre el terreno y, si es posible, en fuentes municipales antes de desplazarte.'
          }
        ]
      },
      {
        id: 'combinar-recorrido',
        h2: 'Cómo combinar la bajada con el resto del barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La bajada rara vez se recorre sola. Lo habitual es integrarla en un paseo más amplio que incluya el puente, la plazuela y el entorno del malecón. Pensarla como una pieza dentro del recorrido ayuda a aprovechar mejor el tiempo y a no acumular esfuerzo físico innecesario.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Con el malecón', texto: 'Al continuar hacia la zona baja, el paseo se acerca al entorno costero descrito en la guía del malecón de Barranco.' },
              { titulo: 'Con la fotografía', texto: 'Si el objetivo es fotografiar, conviene elegir la hora según la luz y no solo según la comodidad del descenso.' },
              { titulo: 'Con la garúa', texto: 'En días húmedos el recorrido cambia de textura: menos contraste, más calma y pisos más resbaladizos.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para ampliar el paseo, la <a href="/malecon-de-barranco/">guía del malecón de Barranco</a> describe la continuidad hacia la costa, mientras que la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> ayuda a decidir la hora. Y si el día amanece con humedad, la <a href="/clima-y-garua/">guía de clima y garúa</a> explica qué esperar del paisaje.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Qué es exactamente la Bajada de Baños?', a: 'Es la quebrada y la calle en pendiente que baja hacia el mar en el Barranco antiguo; el Puente de los Suspiros la cruza a media altura.' },
      { q: '¿Se puede bajar hasta el mar?', a: 'La bajada acerca al entorno costero y al malecón. Conviene verificar sobre el terreno hasta dónde llega el paso en el momento de la visita.' },
      { q: '¿Es difícil el recorrido?', a: 'Bajar es sencillo; subir exige más esfuerzo por la pendiente y los escalones. Un calzado con buen agarre ayuda en los tramos resbaladizos.' },
      { q: '¿Cuánto se tarda en recorrerla?', a: 'Es un tramo corto en distancia, pero la pendiente lo hace más lento. Los tiempos son estimaciones a pie desde el puente y deben verificarse sobre el terreno.' },
      { q: '¿Es apta para ir con niños?', a: 'Puede recorrerse en familia con precaución: hay pendiente y escalones. Conviene vigilar el paso en los tramos húmedos; revisa la guía para ir con niños.' },
      { q: '¿Qué calzado conviene llevar?', a: 'Calzado cómodo y con buen agarre. Los escalones y los tramos húmedos por garúa pueden resbalar, así que evita suelas lisas.' },
      { q: '¿Se puede recorrer en un día de garúa?', a: 'Sí, aunque el piso puede estar resbaladizo y la vista pierde contraste. Comprueba el estado del paso y ajusta el ritmo del descenso.' },
      { q: '¿Cuánto se tarda en subir de nuevo?', a: 'El regreso cuesta más que la bajada por la pendiente y los escalones. Los tiempos son estimaciones a pie desde el puente y deben verificarse sobre el terreno.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Ubicación del puente sobre la Bajada de Baños y contexto del entorno.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y del barrio antiguo que lo rodea.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito y su entorno inmediato.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del recurso cultural y su localización.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' }
    ],
    relacionadas: ['historia', 'malecon-de-barranco', 'ruta-sin-escaleras', 'restauracion-2026'],
    tipo: 'atraccion'
  },
  {
    slug: 'ermita-de-barranco',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Ermita de Barranco: historia y restauración en marcha',
    descripcion: 'La Ermita de Barranco, su valor histórico y su papel en el distrito. Desde junio de 2026 hay trabajos de restauración: no se debe planificar una visita al interior, sino observar el exterior.',
    h1: 'Ermita de Barranco: historia y estado actual',
    entradilla:
      'La Ermita de Barranco es un templo histórico situado en el corazón del barrio antiguo del distrito, cerca del Puente de los Suspiros. Su valor es sobre todo histórico y urbano: forma parte del conjunto patrimonial que da carácter a estas calles. <strong>Desde junio de 2026 hay trabajos de restauración en marcha</strong>, por lo que en esta guía el enfoque es la historia, la observación exterior y el estado de las obras, y no una visita a su interior.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-ermita.jpg',
    imagenAlt: 'Vista exterior del templo de la Ermita de Barranco, en Lima, junto al entorno del Puente de los Suspiros',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es la Ermita de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>Ermita de Barranco</strong> es un templo histórico situado en el casco antiguo del distrito. Su escala es pequeña y su relevancia es, sobre todo, histórica y urbana: forma parte del conjunto patrimonial que acompaña al Puente de los Suspiros y a las calles cercanas del barrio.'
          },
          {
            tipo: 'parrafo',
            html: 'Esta guía la presenta como lo que es hoy: un inmueble en proceso de restauración. Por eso el enfoque es su historia, la lectura de su fachada y el seguimiento del estado de las obras, y no una descripción de un interior que en este momento no corresponde planificar como visita.'
          }
        ]
      },
      {
        id: 'valor-historico',
        h2: 'Valor histórico del templo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El interés de la Ermita está en su antigüedad y en su permanencia dentro del barrio. Su presencia ayuda a leer cómo era el Barranco de otras épocas, cuando el distrito era el balneario de verano de Lima y sus calles albergaban una vida religiosa y vecinal muy distinta de la actual.'
          },
          {
            tipo: 'parrafo',
            html: 'No corresponde atribuirle fechas ni autores que no podamos respaldar con una fuente. La información disponible la sitúa como uno de los edificios históricos del casco antiguo, y ese dato es suficiente para entender su valor sin necesidad de añadir precisiones que no estén documentadas.'
          },
          {
            tipo: 'aviso',
            html: 'Preferimos señalar lo que no está confirmado antes que completar huecos con datos inventados. Si necesitas una fecha o un dato técnico concreto, conviene consultarlo en la municipalidad o en una fuente institucional actualizada.'
          }
        ]
      },
      {
        id: 'papel-distrito',
        h2: 'Papel de la Ermita en el distrito',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Más allá del edificio en sí, la Ermita cumple un papel de referencia dentro del barrio antiguo. Sirve de punto de orientación y forma parte del recorrido patrimonial que los visitantes recorren a pie entre el puente, la plaza y las calles cercanas.'
          },
          {
            tipo: 'lista',
            items: [
              'Referencia urbana: ayuda a orientarse en el casco antiguo.',
              'Conjunto patrimonial: acompaña al puente y a las calles históricas.',
              'Recorrido a pie: forma parte del circuito del Barranco antiguo.',
              'Continuidad: mantiene el vínculo entre el barrio y su historia.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Por eso, aunque el interior no sea visitable ahora, pasar por delante sigue teniendo sentido: la fachada y su ubicación cuentan parte de la historia del distrito. Puedes enlazar esta parada con la <a href="/plazuela-chabuca-granda/">plazuela Chabuca Granda</a> y con el <a href="/parque-municipal-barranco/">parque Municipal de Barranco</a>.'
          }
        ]
      },
      {
        id: 'obras-restauracion',
        h2: 'Trabajos de restauración en marcha desde junio de 2026',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El dato más importante para planificar hoy una visita es este: la Ermita se encuentra en <strong>restauración</strong> desde junio de 2026. Eso significa que hay obras en curso y que el edificio no debe considerarse un lugar visitable por dentro en este momento.'
          },
          {
            tipo: 'aviso',
            html: 'Debido a los trabajos de restauración en marcha desde junio de 2026, <strong>no planifiques una visita al interior</strong> de la Ermita. El enfoque correcto en este momento es la observación exterior, el interés por su historia y el seguimiento del estado de las obras. Los avances, los plazos y una eventual reapertura son datos que conviene confirmar en fuentes municipales.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Qué está pasando', texto: 'Un proceso de restauración del templo iniciado en junio de 2026.' },
              { titulo: 'Qué no hacer', texto: 'No planificar ni prometer una visita al interior mientras las obras sigan en marcha.' },
              { titulo: 'Qué sí hacer', texto: 'Observar la fachada desde el exterior e informarse sobre el avance de los trabajos.' }
            ]
          }
        ]
      },
      {
        id: 'observacion-exterior',
        h2: 'Cómo observar la Ermita desde fuera',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La observación exterior es sencilla y no exige entrar. Basta con situarse frente a la fachada, mirar el conjunto con calma y leer el edificio dentro de su entorno: la calle, los edificios vecinos y la cercanía con el puente ayudan a entender su lugar en el barrio.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Ubícala en el conjunto', texto: 'Aprovecha la cercanía con el puente y la plazuela para situar la Ermita en el recorrido.' },
              { titulo: 'Mira la fachada', texto: 'Observa el exterior y la relación del templo con la calle.' },
              { titulo: 'Respeta las obras', texto: 'No cruces vallas ni accedas a zonas señalizadas como restringidas.' },
              { titulo: 'Consulta el estado', texto: 'Antes de ir, intenta confirmar en fuentes municipales si los trabajos continúan.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Como referencia práctica, ten en cuenta que las distancias y los tiempos de caminata que mencionamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. Y, como en cualquier lugar en obras, el estado real puede cambiar de una semana a otra: confírmalo antes de desplazarte.'
          }
        ]
      },
      {
        id: 'entorno-cercano',
        h2: 'El entorno cercano de la Ermita',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La Ermita no se entiende aislada: su valor crece al mirarla junto a las calles y plazas que la rodean. El casco antiguo de Barranco conserva una escala pequeña y un trazado que invita a caminar, de modo que la parada ante la fachada se convierte en una pieza más de un recorrido patrimonial.'
          },
          {
            tipo: 'lista',
            items: [
              'Cercanía al puente: forma parte del mismo conjunto histórico del barrio antiguo.',
              'Calles del entorno: el paseo a pie enlaza la Ermita con otros puntos patrimoniales.',
              'Espacios abiertos: las plazas cercanas sirven de descanso y orientación.',
              'Lectura del conjunto: ver la Ermita con su entorno explica mejor su papel urbano.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Puedes cerrar el circuito enlazando con la <a href="/plazuela-chabuca-granda/">plazuela Chabuca Granda</a> y el <a href="/parque-municipal-barranco/">parque Municipal de Barranco</a>, que están a distancia corta a pie. Si prefieres una ruta breve y ordenada, la <a href="/ruta-45-minutos/">ruta de 45 minutos</a> ofrece una secuencia sencilla.'
          }
        ]
      },
      {
        id: 'buenas-practicas-obras',
        h2: 'Buenas prácticas ante unas obras en marcha',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cuando un edificio está en restauración, la visita se convierte sobre todo en una cuestión de respeto. Las vallas, los andamios y las señales de obra no son un obstáculo: forman parte del proceso que busca conservar el inmueble para el futuro. Observar desde fuera es suficiente para hacerse una idea de su valor.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'No cruces vallas', texto: 'Respeta las zonas señalizadas y no accedas a áreas restringidas por los trabajos.' },
              { titulo: 'Fotografía desde fuera', texto: 'La fachada puede fotografiarse desde la vía pública, sin interferir con las obras.' },
              { titulo: 'Consulta antes de ir', texto: 'El avance de las obras puede cambiar; confirma el estado en fuentes municipales.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los avances, los plazos y una eventual reapertura son <strong>datos que pueden variar</strong> y que no podemos fijar aquí. Comprueba el estado actual de las obras antes de planificar una visita, aunque sea solo para verla desde fuera.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Se puede visitar la Ermita de Barranco por dentro?', a: 'No en este momento. Desde junio de 2026 hay trabajos de restauración en marcha, así que no se debe planificar una visita al interior.' },
      { q: '¿Cuál es entonces la forma correcta de verla?', a: 'La observación exterior: mirar la fachada, conocer su historia y seguir el estado de las obras desde fuera.' },
      { q: '¿Cuándo terminarán los trabajos?', a: 'No disponemos de una fecha confirmada. Los plazos y una eventual reapertura conviene consultarlos en fuentes municipales.' },
      { q: '¿Dónde está la Ermita?', a: 'En el casco antiguo de Barranco, en el entorno del Puente de los Suspiros; las distancias a pie son estimaciones y deben verificarse sobre el terreno.' },
      { q: '¿Se puede fotografiar la Ermita desde fuera?', a: 'Sí. La fachada puede fotografiarse desde la vía pública, respetando las vallas y sin interferir con los trabajos de restauración.' },
      { q: '¿Vale la pena pasar por delante si está en obras?', a: 'Sí. La fachada y su ubicación cuentan parte de la historia del barrio; la visita exterior sigue teniendo sentido aunque el interior no sea visitable.' },
      { q: '¿Qué otros lugares cercanos puedo combinar?', a: 'A distancia corta a pie quedan la plazuela Chabuca Granda y el parque Municipal de Barranco, además del entorno del Puente de los Suspiros.' },
      { q: '¿Hay que reservar o pagar para verla?', a: 'Es la fachada de un templo en un espacio urbano; no hay una visita interior que reservar. El estado de las obras y del acceso conviene verificarlo antes de ir.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos turísticos e históricos del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito; fuente para confirmar el estado de las obras.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y de sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto del entorno patrimonial donde se ubica el templo.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' }
    ],
    relacionadas: ['historia', 'parque-municipal-barranco', 'plazuela-chabuca-granda', 'ruta-45-minutos'],
    tipo: 'atraccion'
  },
  {
    slug: 'parque-municipal-barranco',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Parque Municipal de Barranco: la plaza del barrio antiguo',
    descripcion: 'El Parque Municipal de Barranco como plaza central del barrio antiguo, los edificios históricos que lo rodean y su uso como punto de partida de recorridos a pie.',
    h1: 'Parque Municipal de Barranco: la plaza del barrio antiguo',
    entradilla:
      'El Parque Municipal de Barranco funciona como la plaza central del barrio antiguo. A su alrededor se concentran edificios históricos y calles que conservan el aire del distrito de otras épocas, y por su posición suele ser el punto de partida natural de los recorridos a pie. Esta guía explica su papel, su entorno y cómo usarlo como inicio de una visita.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es el Parque Municipal de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>Parque Municipal de Barranco</strong> es el espacio abierto que cumple la función de plaza central del barrio antiguo. No es solo un jardín: es un punto de encuentro rodeado de edificios y calles con valor patrimonial, en el que la vida vecinal y la visita turística se cruzan a diario.'
          },
          {
            tipo: 'parrafo',
            html: 'Su localización es clave. Al estar en el casco antiguo, queda a distancia corta a pie de otros puntos de interés, como el Puente de los Suspiros. Esa cercanía hace que muchas visitas empiecen o terminen aquí, antes o después de recorrer el resto del barrio.'
          }
        ]
      },
      {
        id: 'plaza-central',
        h2: 'La plaza central del barrio antiguo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cada barrio antiguo tiene un centro reconocible, y en Barranco ese centro pasa por el Parque Municipal. La plaza ordena el tránsito, sirve de referencia para orientarse y concentra actividad a lo largo del día. Es, en cierto sentido, el punto donde el barrio se reconoce a sí mismo.'
          },
          {
            tipo: 'lista',
            items: [
              'Función: plaza central y punto de encuentro del barrio antiguo.',
              'Ubicación: en el casco antiguo, cerca del Puente de los Suspiros.',
              'Uso: descanso, orientación y arranque de recorridos a pie.',
              'Entorno: edificios y calles de valor patrimonial.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Por su posición, la plaza también ayuda a ordenar la visita: desde aquí se puede decidir qué dirección tomar, cuánto caminar y qué combinar con otros puntos. Si buscas una ruta cerrada y breve, revisa la <a href="/ruta-45-minutos/">ruta de 45 minutos</a>.'
          }
        ]
      },
      {
        id: 'edificios',
        h2: 'Edificios históricos alrededor',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Alrededor del parque se concentran construcciones que conservan el carácter del Barranco antiguo. No corresponde enumerar edificios o atribuirles autorías que no podamos respaldar; lo relevante es que el conjunto conserva una escala y un aire que explican por qué la zona está protegida como patrimonio.'
          },
          {
            tipo: 'aviso',
            html: 'Los usos de los locales, los horarios y el acceso a los edificios del entorno pueden cambiar. Antes de planificar una parada concreta, verifica la información vigente y comprueba el estado de los lugares sobre el terreno.'
          },
          {
            tipo: 'parrafo',
            html: 'Ese conjunto patrimonial es el mismo que rodea al puente y a la <a href="/ermita-de-barranco/">Ermita de Barranco</a>. Por eso el parque funciona bien como introducción: primero se entiende el contexto urbano y después se recorren los puntos concretos, como se detalla en la <a href="/arquitectura/">guía de arquitectura</a>.'
          }
        ]
      },
      {
        id: 'punto-de-partida',
        h2: 'Punto de partida de recorridos a pie',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Parque Municipal es, quizá, el mejor lugar para empezar un paseo por Barranco. Desde aquí el Puente de los Suspiros queda a poca distancia, y desde el puente se abre el resto del recorrido: la bajada hacia el mar, la plazuela y los miradores. Arrancar en la plaza permite ordenar la visita sin rodeos.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Reconoce la plaza', texto: 'Empieza en el Parque Municipal para situarte en el centro del barrio antiguo.' },
              { titulo: 'Camina hacia el puente', texto: 'Dirígete al Puente de los Suspiros, a distancia corta a pie.' },
              { titulo: 'Elige la ruta', texto: 'Decide si sigues hacia la bajada, la plazuela o los miradores.' },
              { titulo: 'Cierra el circuito', texto: 'Puedes terminar de nuevo en la plaza, con el recorrido completo.' }
            ]
          }
        ]
      },
      {
        id: 'en-la-visita',
        h2: 'Cómo integrarlo en la visita',
        bloques: [
          {
            tipo: 'tabla',
            encabezados: ['Momento', 'Qué hacer en la plaza', 'Qué tener en cuenta'],
            filas: [
              ['Al empezar', 'Situarse y orientarse en el barrio antiguo', 'Que la plaza esté accesible'],
              ['A mitad', 'Descansar entre dos tramos del recorrido', 'Bancas y sombra disponibles'],
              ['Al terminar', 'Cerrar el paseo y decidir la siguiente parada', 'Hora del día y luz disponible']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Como referencia práctica, las distancias y los tiempos que citamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. El barrio es compacto, pero las pendientes y los escalones hacen que los trayectos cortos tomen más tiempo del esperado. Si buscas una visita de medio día, la <a href="/barranco-medio-dia/">guía de Barranco en medio día</a> puede servirte de referencia.'
          }
        ]
      },
      {
        id: 'verificar-visita',
        h2: 'Qué verificar antes de visitar la plaza',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como espacio público vivo, la plaza no es siempre igual: puede acoger actividades, obras de mantenimiento o cambios temporales en el mobiliario y los accesos. Antes de ir conviene informarse, sobre todo si el plan depende de encontrar bancas, sombra o un lugar tranquilo para descansar.'
          },
          {
            tipo: 'lista',
            items: [
              'Accesos: comprueba que la plaza esté abierta y transitable.',
              'Mobiliario: las bancas y la sombra pueden variar según el mantenimiento.',
              'Actividades: a veces se realizan eventos vecinales o culturales.',
              'Hora: la afluencia cambia a lo largo del día y de la semana.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'El estado de la plaza, sus accesos y sus usos son <strong>datos variables</strong>. Verifícalos antes de planificar una parada concreta y comprueba sobre el terreno cómo está en el momento de la visita.'
          }
        ]
      },
      {
        id: 'vida-cotidiana-plaza',
        h2: 'La vida cotidiana en la plaza',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Más allá del interés patrimonial, el Parque Municipal es un lugar donde el barrio hace su vida diaria. Ese uso cotidiano le da un carácter distinto al de un monumento: aquí se cruzan vecinos, visitantes y trabajadores, y la plaza funciona como fondo de escenas sencillas más que como escenario turístico.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Punto de encuentro', texto: 'La plaza sirve de referencia para quedar y para orientarse dentro del barrio antiguo.' },
              { titulo: 'Descanso', texto: 'Es un buen alto en el camino entre dos tramos de un recorrido a pie.' },
              { titulo: 'Observación', texto: 'Sentarse un momento permite leer el entorno con más calma que de paso.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si te interesa el lado gastronómico del barrio, la plaza queda a distancia corta a pie de varios locales; revisa la <a href="/restaurantes-cerca/">guía de restaurantes cerca</a> y la <a href="/cafeterias-y-desayunos/">guía de cafeterías y desayunos</a> para organizar la parada.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Qué es el Parque Municipal de Barranco?', a: 'Es el espacio abierto que funciona como plaza central del barrio antiguo, rodeado de edificios y calles de valor patrimonial.' },
      { q: '¿Está cerca del Puente de los Suspiros?', a: 'Sí. Se encuentra en el casco antiguo, a distancia corta a pie del puente; las distancias son estimaciones y conviene verificarlas sobre el terreno.' },
      { q: '¿Sirve para empezar un recorrido?', a: 'Es un buen punto de partida: desde la plaza se llega fácil al puente y desde ahí se abre el resto del barrio.' },
      { q: '¿Hay que reservar o pagar para entrar?', a: 'Es un espacio público abierto. Los usos y accesos pueden variar, así que conviene verificar el estado del lugar antes de ir.' },
      { q: '¿Cuánto tiempo conviene dedicarle?', a: 'Basta con unos minutos para orientarse o descansar. Si se usa como punto de partida, el tiempo depende del recorrido que se elija después.' },
      { q: '¿Hay dónde comer cerca?', a: 'La plaza queda a distancia corta a pie de varios locales del barrio. Conviene revisar los horarios vigentes de cada establecimiento antes de ir.' },
      { q: '¿Es un buen punto de partida de noche?', a: 'Puede serlo como referencia del barrio, pero la afluencia y la iluminación cambian con la hora; comprueba las condiciones del momento antes de organizar el paseo.' },
      { q: '¿Es accesible la plaza?', a: 'Es un espacio público abierto, aunque el entorno del barrio tiene pendientes y escalones. El estado de los accesos conviene verificarlo sobre el terreno.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos y espacios públicos del distrito.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito y de sus espacios.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y de sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto del barrio antiguo que rodea al parque.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' }
    ],
    relacionadas: ['bajada-de-banos', 'ermita-de-barranco', 'plazuela-chabuca-granda', 'barranco-medio-dia'],
    tipo: 'atraccion'
  },
  {
    slug: 'plazuela-chabuca-granda',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Plazuela Chabuca Granda en Barranco, Lima',
    descripcion: 'La Plazuela Chabuca Granda, su vínculo con la compositora, su relación con el vals «Puente de los Suspiros» y los mejores puntos para observar.',
    h1: 'Plazuela Chabuca Granda: espacio y memoria musical',
    entradilla:
      'La Plazuela Chabuca Granda es un pequeño espacio público del Barranco antiguo vinculado al recuerdo de la compositora peruana. Su nombre conecta el lugar con el vals «Puente de los Suspiros», difundido en 1960, y lo integra en el circuito cultural que rodea al puente. Esta guía explica ese vínculo y señala los mejores puntos para observar y fotografía.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es la Plazuela Chabuca Granda',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>Plazuela Chabuca Granda</strong> es un espacio público de escala pequeña situado en el casco antiguo de Barranco. Su función es doble: sirve como lugar de paso y descanso dentro del barrio y, al mismo tiempo, mantiene vivo el recuerdo de la compositora a la que está dedicada.'
          },
          {
            tipo: 'parrafo',
            html: 'No es un espacio monumental ni una sala de exposiciones. Es, más bien, un rincón urbano que cobra sentido por lo que representa: un homenaje sencillo dentro de un barrio con una larga tradición musical y bohemia.'
          }
        ]
      },
      {
        id: 'chabuca-granda',
        h2: 'Chabuca Granda y su vínculo con el barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: '<strong>Chabuca Granda (1920–1983)</strong> fue una compositora peruana de música criolla, autora de canciones muy conocidas, como <strong>«La flor de la canela»</strong>. Su obra forma parte del repertorio criollo peruano y su vínculo con Barranco se expresa, entre otras cosas, en el nombre de esta plazuela.'
          },
          {
            tipo: 'aviso',
            html: 'Nos limitamos a lo verificable: su condición de compositora peruana de música criolla, sus fechas y su autoría de canciones conocidas. No reproducimos anécdotas personales que no podamos respaldar con una fuente.'
          }
        ]
      },
      {
        id: 'vals',
        h2: 'El vals «Puente de los Suspiros»',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El vals <strong>«Puente de los Suspiros»</strong> se difundió en 1960 y contribuyó a popularizar el nombre del puente de Barranco. La canción convirtió un rincón de barrio en un símbolo reconocible, asociado al romanticismo y a la nostalgia. Esa difusión explica por qué hoy el lugar se lee también como paisaje musical.'
          },
          {
            tipo: 'parrafo',
            html: 'La plazuela prolonga ese vínculo en el callejero: caminar por ella es una forma de cerrar el circuito temático en torno al vals. Si quieres profundizar en la figura de la autora, revisa la <a href="/chabuca-granda/">guía de Chabuca Granda</a>.'
          }
        ]
      },
      {
        id: 'puntos-observacion',
        h2: 'Mejores puntos para observar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Al ser un espacio abierto y pequeño, la plazuela se observa bien desde sus bordes. Los mejores encuadres suelen ser los que combinan la plazuela con el entorno del barrio antiguo, sobre todo cuando la luz es suave. Conviene moverse despacio y mirar en varias direcciones antes de decidir el punto de vista.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Desde el borde', texto: 'Ubicarse en el contorno permite ver la plazuela completa y su relación con las calles vecinas.' },
              { titulo: 'Con el puente cerca', texto: 'Los encuadres que enlazan la plazuela con el puente cuentan mejor la historia del lugar.' },
              { titulo: 'Luz suave', texto: 'Las primeras y las últimas horas del día suelen dar una luz más agradable para fotografiar.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si tu interés principal es la fotografía, la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> complementa estas recomendaciones con criterios de luz y horarios.'
          }
        ]
      },
      {
        id: 'como-llegar',
        h2: 'Cómo llegar y combinar la visita',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Parte del puente', texto: 'Sal del Puente de los Suspiros en dirección al barrio antiguo.' },
              { titulo: 'Camina unos minutos', texto: 'La plazuela queda a distancia corta a pie dentro del casco antiguo.' },
              { titulo: 'Recorre sus bordes', texto: 'Rodéala despacio para elegir los mejores puntos de observación.' },
              { titulo: 'Continúa el paseo', texto: 'Enlaza con la Ermita y el parque para completar el circuito.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Las distancias y los tiempos que citamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. Para ampliar el recorrido cultural, puedes combinar la plazuela con la <a href="/ermita-de-barranco/">Ermita de Barranco</a> y el <a href="/parque-municipal-barranco/">parque Municipal de Barranco</a>.'
          }
        ]
      },
      {
        id: 'musica-criolla-contexto',
        h2: 'La música criolla como contexto',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La plazuela se entiende mejor si se la sitúa dentro de la tradición musical criolla del Perú. Barranco fue, y sigue siendo, un barrio asociado a la música y a la bohemia, y el vals criollo ocupa un lugar central en esa memoria. El espacio dedicado a Chabuca Granda es una forma de hacer visible ese vínculo en el callejero.'
          },
          {
            tipo: 'lista',
            items: [
              'Vals criollo: género central del repertorio peruano que dio fama a la canción del puente.',
              'Barranco: barrio con larga tradición musical y bohemia.',
              'Memoria urbana: el nombre de la plazuela fija ese vínculo en el espacio público.',
              'Repertorio: la obra de la compositora forma parte de la música criolla peruana.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Nos ceñimos a lo verificable sobre la música criolla y su vínculo con el barrio. No reproducimos anécdotas ni datos biográficos que no podamos respaldar con una fuente.'
          }
        ]
      },
      {
        id: 'como-disfrutar-plazuela',
        h2: 'Cómo recorrer y disfrutar la plazuela',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La plazuela es un espacio pequeño, así que no exige un plan complejo: basta con recorrerla con calma y dejar que el entorno haga el resto. La visita tiene más que ver con la pausa y la mirada que con una lista de cosas que ver.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Recórrela despacio', texto: 'Da una vuelta completa y observa cómo cambia el lugar desde cada lado.' },
              { titulo: 'Escucha el entorno', texto: 'Al ser un rincón del barrio, el sonido de la calle forma parte de la experiencia.' },
              { titulo: 'Enlázala con la música', texto: 'Recordar el vals mientras se recorre el lugar da sentido al homenaje.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para entender el peso de la figura homenajeada, la <a href="/chabuca-granda/">guía de Chabuca Granda</a> amplía el contexto. Y si quieres completar la ruta cultural, la <a href="/ruta-arte-y-museos/">guía de ruta de arte y museos</a> ofrece una secuencia por el barrio.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Quién fue Chabuca Granda?', a: 'Una compositora peruana de música criolla (1920–1983), autora de canciones como «La flor de la canela».' },
      { q: '¿Qué relación tiene la plazuela con el vals?', a: 'Su nombre vincula el espacio con el vals «Puente de los Suspiros», difundido en 1960 y dedicado al puente de Barranco.' },
      { q: '¿Dónde está la Plazuela Chabuca Granda?', a: 'En el Barranco antiguo, a distancia corta a pie del Puente de los Suspiros; las distancias son estimaciones y conviene verificarlas sobre el terreno.' },
      { q: '¿Cuál es el mejor momento para fotografiarla?', a: 'Las primeras y las últimas horas del día suelen ofrecer una luz más agradable, aunque el estado del lugar y del clima puede variar.' },
      { q: '¿Por qué está dedicada a Chabuca Granda?', a: 'Por su vínculo con el barrio y con la música criolla; su nombre recuerda a la compositora y enlaza el lugar con el vals del puente.' },
      { q: '¿Es un lugar para visitar o solo de paso?', a: 'Es sobre todo un rincón de paso y estancia breve. Su interés está en el homenaje y en el entorno, no en una visita extensa.' },
      { q: '¿Se puede combinar con la Ermita de Barranco?', a: 'Sí. Queda a distancia corta a pie dentro del casco antiguo; conviene recordar que la Ermita está en restauración y solo se observa desde fuera.' },
      { q: '¿Hay algo más que el nombre?', a: 'Es un espacio urbano pequeño; su valor es simbólico y de contexto. No alberga una colección ni un recinto monumental que visitar por dentro.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto cultural del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito, entre ellos plazas y espacios del barrio antiguo.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y de sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Puente de los Suspiros en Wikidata', texto: 'Identificador Q42846429 para referencias cruzadas.', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['chabuca-granda', 'historia', 'parque-municipal-barranco', 'ruta-arte-y-museos'],
    tipo: 'atraccion'
  },
  {
    slug: 'mirador-catalina-recavarren',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Mirador Catalina Recavarren en Barranco, Lima',
    descripcion: 'El mirador Catalina Recavarren: hacia dónde mira, qué se ve desde él, cómo llegar desde el Puente de los Suspiros y cuándo conviene subir para fotografías.',
    h1: 'Mirador Catalina Recavarren: vistas del barrio y del mar',
    entradilla:
      'El mirador Catalina Recavarren es uno de los puntos elevados desde los que se observa el entorno costero de Barranco. Su posición permite mirar hacia el mar y hacia el perfil del barrio, y por eso es un lugar apreciado para fotografías. Esta guía explica hacia dónde mira, qué se ve, cómo llegar desde el Puente de los Suspiros y cuándo conviene subir.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es el mirador Catalina Recavarren',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>mirador Catalina Recavarren</strong> es un punto de observación situado en altura dentro del entorno de Barranco. Su función es la de cualquier mirador urbano: ofrecer una vista amplia del paisaje próximo y permitir leer la relación entre el barrio y la costa.'
          },
          {
            tipo: 'parrafo',
            html: 'No es una atracción con taquilla ni un recinto cerrado, sino un espacio abierto que se disfruta en pocos minutos. Su interés está en la vista y en la posibilidad de detenerse a mirar con calma antes de continuar el recorrido.'
          }
        ]
      },
      {
        id: 'hacia-donde-mira',
        h2: 'Hacia dónde mira',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El mirador orienta la mirada hacia el <strong>mar</strong> y hacia el <strong>perfil del barrio</strong>. Esa doble dirección es su mayor atractivo: por un lado, la línea costera y el horizonte; por otro, los techos, las calles y la vegetación de Barranco. La combinación de ambos planos es lo que distingue la vista.'
          },
          {
            tipo: 'lista',
            items: [
              'Hacia el mar: línea costera y horizonte abierto.',
              'Hacia el barrio: techos, calles y vegetación del entorno.',
              'Panorámica: lectura conjunta del distrito y su costa.',
              'Escala: la vista se aprecia mejor con buena visibilidad.'
            ]
          }
        ]
      },
      {
        id: 'que-se-ve',
        h2: 'Qué se ve desde el mirador',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Lo que se ve depende de la hora y de las condiciones del clima. En días despejados la costa se distingue con nitidez y el horizonte aparece limpio. En cambio, durante la garúa la visibilidad se reduce y el paisaje toma un tono gris y suave, con menos contraste entre el mar y el cielo.'
          },
          {
            tipo: 'aviso',
            html: 'La visibilidad del mirador cambia según el clima y la hora. Antes de subir solo para fotografiar, verifica las condiciones del día y ten en cuenta que la garúa puede reducir la vista.'
          },
          {
            tipo: 'parrafo',
            html: 'Por eso conviene llegar sin expectativas rígidas: unas veces el mirador ofrece una panorámica amplia y otras, una vista más íntima y cubierta. Ambas versiones tienen su interés. Para entender mejor cómo afecta la humedad a la zona, revisa la <a href="/clima-y-garua/">guía de clima y garúa</a>.'
          }
        ]
      },
      {
        id: 'como-llegar',
        h2: 'Cómo llegar desde el puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El acceso se hace a pie desde el Puente de los Suspiros, siguiendo el entorno del barrio antiguo hacia la zona más alta. El trayecto es corto en distancia, pero incluye pendiente, así que conviene tomarlo con calma y llevar calzado cómodo.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Sal del puente', texto: 'Parte del Puente de los Suspiros hacia el barrio antiguo.' },
              { titulo: 'Sube con calma', texto: 'Avanza por el tramo en pendiente sin forzar el paso.' },
              { titulo: 'Ubica el mirador', texto: 'Busca el punto elevado y comprueba que el acceso esté abierto.' },
              { titulo: 'Observa y continúa', texto: 'Dedica unos minutos a la vista y sigue el recorrido del barrio.' }
            ]
          }
        ]
      },
      {
        id: 'cuando-subir',
        h2: 'Cuándo conviene subir',
        bloques: [
          {
            tipo: 'tabla',
            encabezados: ['Momento', 'Ventaja', 'A tener en cuenta'],
            filas: [
              ['Primera hora', 'Luz suave y menos gente', 'Que el cielo esté despejado'],
              ['Mediodía', 'Luz intensa y buena visibilidad', 'Contraste fuerte en las fotos'],
              ['Atardecer', 'Colores cálidos sobre el mar', 'Puede haber más visitantes'],
              ['Día con garúa', 'Ambiente suave y gris', 'Visibilidad reducida']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Las distancias y los tiempos de caminata que citamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. Si tu objetivo es fotografiar el atardecer, la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> y la <a href="/mejor-momento-para-visitar/">guía sobre el mejor momento para visitar</a> te ayudarán a elegir la hora.'
          }
        ]
      },
      {
        id: 'muros-espacio-publico',
        h2: 'Los muros del mirador como espacio público',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Los muros del mirador de Barranco son un espacio público conocido dentro del barrio: un lugar de paso y de estancia donde vecinos y visitantes se detienen a mirar el paisaje. Esa condición abierta es importante para entender la visita, porque no se trata de una atracción con control de acceso, sino de un rincón urbano de uso libre.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Uso libre', texto: 'Al ser espacio público, se visita sin entradas ni horarios fijos.' },
              { titulo: 'Estancia breve', texto: 'Lo habitual es detenerse unos minutos a mirar y continuar el paseo.' },
              { titulo: 'Convivencia', texto: 'Compartir el espacio con vecinos y otros visitantes forma parte de la experiencia.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El estado del espacio, sus accesos y su conservación son <strong>datos variables</strong>. Comprueba sobre el terreno cómo está el mirador en el momento de tu visita y respeta las indicaciones que encuentres.'
          }
        ]
      },
      {
        id: 'combinar-mirador',
        h2: 'Cómo combinar el mirador con otras paradas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El mirador encaja bien como punto intermedio de un recorrido por el barrio antiguo. Subir a mirar el paisaje y después continuar hacia la bajada o el malecón permite ordenar la visita según la luz y el tiempo disponible.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza en el barrio', texto: 'Arranca el paseo en el entorno del puente o de la plaza central.' },
              { titulo: 'Sube al mirador', texto: 'Dedica unos minutos a la vista antes de seguir.' },
              { titulo: 'Baja hacia la costa', texto: 'Enlaza el mirador con la bajada y el entorno del malecón.' },
              { titulo: 'Ajusta la hora', texto: 'Elige el momento del día según la luz que quieras para las fotos.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para enlazar esta parada, la <a href="/bajada-de-banos/">guía de la Bajada de Baños</a> y la <a href="/malecon-de-barranco/">guía del malecón de Barranco</a> describen la continuidad del recorrido hacia la costa, mientras que la <a href="/mejor-momento-para-visitar/">guía del mejor momento para visitar</a> ayuda a elegir la hora.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Hacia dónde mira el mirador Catalina Recavarren?', a: 'Su vista se orienta hacia el mar y hacia el perfil del barrio, combinando la costa con los techos y calles de Barranco.' },
      { q: '¿Cómo se llega desde el Puente de los Suspiros?', a: 'Se accede a pie desde el puente, subiendo por el entorno del barrio antiguo; el trayecto es corto pero incluye pendiente.' },
      { q: '¿Cuándo es mejor subir para fotografías?', a: 'Las primeras horas y el atardecer suelen ofrecer mejor luz. La visibilidad depende del clima, así que conviene verificar las condiciones del día.' },
      { q: '¿Cuesta algo entrar al mirador?', a: 'Es un espacio abierto, no un recinto con taquilla. El estado y el acceso pueden variar, por lo que conviene comprobarlos en el lugar.' },
      { q: '¿Es de acceso libre?', a: 'Sí, es un espacio público abierto. El estado del lugar y de los accesos puede variar, así que conviene comprobarlo sobre el terreno.' },
      { q: '¿Cuánto tiempo conviene quedarse?', a: 'Lo habitual es una estancia breve: unos minutos para contemplar la vista y continuar el recorrido por el barrio.' },
      { q: '¿Qué hago si hay garúa?', a: 'La vista pierde contraste y se vuelve más gris y suave. Aun así el mirador tiene interés; comprueba la visibilidad del día antes de subir solo para fotografiar.' },
      { q: '¿Se puede llegar con movilidad reducida?', a: 'El entorno del barrio tiene pendientes y desniveles, por lo que el acceso puede resultar exigente. Conviene verificar el estado del camino sobre el terreno.' }
    ],
    fuentes: [
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y de sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos y espacios del distrito, incluidos miradores del entorno.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito donde se ubica el mirador.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto del entorno desde el que se accede al mirador.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' }
    ],
    relacionadas: ['fotos-y-atardecer', 'malecon-de-barranco', 'bajada-de-banos', 'mejor-momento-para-visitar'],
    tipo: 'atraccion'
  },
  {
    slug: 'funicular-de-barranco',
    grupo: 'D',
    prioridad: 'P2',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'El funicular de Barranco: qué fue y cómo verlo hoy',
    descripcion: 'El funicular histórico de Barranco: qué fue, por qué dejó de operar y en qué consiste hoy la visita exterior del antiguo trazado, sin inventar fechas ni cifras.',
    h1: 'Funicular de Barranco: qué fue y cómo verlo hoy',
    entradilla:
      'El funicular de Barranco forma parte de la memoria del distrito, cuando la quebrada y su pendiente se salvaban con un medio mecánico. Hoy no funciona como servicio: de aquel sistema queda, sobre todo, el recuerdo del trazado y su valor histórico. Esta guía explica qué fue, por qué dejó de operar y en qué consiste la visita exterior, con la advertencia de que varios datos no pueden verificarse.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-fue',
        h2: 'Qué fue el funicular de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un <strong>funicular</strong> es un medio de transporte que sube y baja por un plano inclinado mediante un sistema de tracción. En Barranco, la fuerte pendiente de la quebrada hizo pensar en una solución mecánica para salvar el desnivel, igual que en otras ciudades con laderas.'
          },
          {
            tipo: 'parrafo',
            html: 'Eso es lo que permite afirmar, con prudencia, sobre el funicular de Barranco: que respondió a la necesidad de resolver una pendiente pronunciada. En cambio, <em>no</em> vamos a indicar aquí una fecha de inauguración, el nombre de un ingeniero ni cifras de recorrido, porque no podemos sostener esos datos con las fuentes disponibles.'
          },
          {
            tipo: 'aviso',
            html: 'No inventamos fechas, nombres de ingenieros ni cifras. Cuando un dato no es verificable, lo decimos de forma expresa, en lugar de presentarlo como un hecho.'
          }
        ]
      },
      {
        id: 'por-que-dejo',
        h2: 'Por qué dejó de operar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El funicular dejó de funcionar en algún momento del siglo XX y hoy no presta servicio. Las razones habituales en casos similares combinan el desgaste del sistema, el coste de mantenimiento y los cambios en la forma de moverse por la ciudad, pero aquí conviene ser prudente: no podemos detallar qué causa concreta pesó más en Barranco.'
          },
          {
            tipo: 'lista',
            items: [
              'Estado actual: no funciona como servicio de transporte.',
              'Contexto general: los sistemas mecánicos antiguos exigen mantenimiento costoso.',
              'Cambios urbanos: la movilidad del distrito evolucionó con el tiempo.',
              'Dato no verificado: la causa y la fecha exacta del cierre no están confirmadas aquí.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si tu interés es la parte documentada de la historia del distrito, la <a href="/historia/">guía de historia</a> y la <a href="/arquitectura/">guía de arquitectura</a> ofrecen el contexto del entorno donde se situaba.'
          }
        ]
      },
      {
        id: 'visita-exterior',
        h2: 'En qué consiste la visita exterior hoy',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La visita actual es, fundamentalmente, una lectura del lugar. Se trata de recorrer a pie el entorno del antiguo trazado y entender, con la pendiente a la vista, por qué se pensó en un medio mecánico para salvarla. No hay un servicio en funcionamiento que tomar ni una atracción con taquilla que visitar.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Sitúa el entorno', texto: 'Ubica la zona de la quebrada y su pendiente dentro del barrio antiguo.' },
              { titulo: 'Observa el desnivel', texto: 'Mira la inclinación del terreno y comprende la dificultad que resolvía un funicular.' },
              { titulo: 'Camina el tramo', texto: 'Recorre la zona a pie, con calma y calzado adecuado.' },
              { titulo: 'Contextualiza', texto: 'Combina la parada con el puente y la bajada para completar la historia.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La <a href="/bajada-de-banos/">guía de la Bajada de Baños</a> ayuda a entender la pendiente que hizo plantearse ese sistema. Juntas, ambas paradas explican cómo se ha resuelto con el tiempo el descenso hacia el mar.'
          }
        ]
      },
      {
        id: 'que-no-se-puede-afirmar',
        h2: 'Lo que no se puede afirmar sobre el funicular',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Conviene ser explícitos para evitar la desinformación. No disponemos de datos confirmados sobre la fecha de puesta en marcha, la fecha de cierre, la empresa o los ingenieros responsables, ni sobre las dimensiones del recorrido. Presentarlos como hechos sería un error.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Dato', 'Sí se puede decir', 'No se puede confirmar'],
            filas: [
              ['Existencia', 'Hubo un funicular en el entorno de la quebrada', '—'],
              ['Función', 'Servía para salvar una pendiente marcada', '—'],
              ['Fechas', '—', 'Año de inicio y de cierre'],
              ['Responsables', '—', 'Empresa o ingenieros del proyecto'],
              ['Medidas', '—', 'Longitud y desnivel del recorrido']
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Esta prudencia no resta interés al lugar. Al contrario: explicar lo que se sabe y señalar lo que no se puede sostener es más útil que completar el relato con datos inventados.'
          }
        ]
      },
      {
        id: 'como-integrarlo',
        h2: 'Cómo integrarlo en la visita',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como el funicular no ofrece un servicio, su visita se integra en el recorrido general del barrio antiguo. Lo razonable es incluir la parada como una lectura del paisaje: observar la pendiente, entender la solución que se planteó y seguir caminando.'
          },
          {
            tipo: 'aviso',
            html: 'Antes de ir, verifica el estado del lugar y las condiciones del entorno. La visita es exterior y a pie, así que conviene comprobar accesos y pendientes sobre el terreno.'
          },
          {
            tipo: 'parrafo',
            html: 'Las distancias y los tiempos que citamos son <strong>estimaciones a pie desde el Puente de los Suspiros</strong> y conviene verificarlas sobre el terreno. Para enlazar esta parada con otras, la <a href="/restauracion-2026/">guía de la restauración de 2026</a> y la <a href="/parque-municipal-barranco/">guía del parque Municipal</a> completan el recorrido por el barrio antiguo.'
          }
        ]
      },
      {
        id: 'leer-el-trazado',
        h2: 'Cómo leer el trazado hoy',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Aunque no queden elementos visibles que podamos confirmar, la pendiente del terreno sigue contando parte de la historia. Leer el trazado hoy consiste en mirar el desnivel y entender el problema que un funicular venía a resolver: salvar un plano inclinado sin depender de escalones o rampas largas.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Observa la pendiente', texto: 'Mira la inclinación de la quebrada y calcula el esfuerzo que exigiría subirla a pie.' },
              { titulo: 'Imagina el recorrido', texto: 'Piensa en una vía mecánica subiendo por ese mismo plano inclinado.' },
              { titulo: 'Contextualiza', texto: 'Relaciona el lugar con el crecimiento del barrio y su necesidad de movilidad.' },
              { titulo: 'Respeta el entorno', texto: 'Recorre la zona a pie, sin acceder a propiedades privadas.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La <a href="/bajada-de-banos/">guía de la Bajada de Baños</a> ayuda a entender esa pendiente desde dentro del recorrido, y la <a href="/arquitectura/">guía de arquitectura</a> aporta el contexto del barrio antiguo donde se sitúa.'
          }
        ]
      },
      {
        id: 'sistemas-mecanicos',
        h2: 'El funicular en el contexto de los sistemas mecánicos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Los funiculares y otros sistemas de tracción aparecieron en muchas ciudades de relieve accidentado como respuesta a un problema común: conectar dos niveles separados por una ladera. Barranco, con su quebrada, comparte esa lógica con otros lugares donde el terreno obligó a buscar soluciones mecánicas.'
          },
          {
            tipo: 'lista',
            items: [
              'Plano inclinado: el principio básico que comparten los funiculares.',
              'Tracción: un sistema que mueve los vehículos a lo largo de la pendiente.',
              'Mantenimiento: los sistemas mecánicos antiguos requieren conservación continua.',
              'Contexto urbano: la solución se plantea según el relieve de cada lugar.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'No atribuimos al funicular de Barranco datos que no podemos verificar, como fechas, responsables o medidas. Situarlo en el contexto general de los sistemas mecánicos no equivale a afirmar detalles concretos sobre este caso.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿El funicular de Barranco funciona hoy?', a: 'No. No presta servicio como medio de transporte; lo que queda es la memoria del trazado y su valor histórico.' },
      { q: '¿Cuándo se inauguró y cuándo cerró?', a: 'No disponemos de fechas confirmadas. No las indicamos para no presentar como hechos datos que no podemos sostener.' },
      { q: '¿Qué se puede visitar entonces?', a: 'La visita es exterior: recorrer a pie el entorno del antiguo trazado y observar la pendiente que se quiso resolver.' },
      { q: '¿Quién construyó el funicular?', a: 'No contamos con una fuente que identifique a los responsables. Por eso no indicamos nombres ni empresas.' },
      { q: '¿Queda algún resto visible del funicular?', a: 'No podemos confirmar restos concretos con las fuentes disponibles. Lo que sí se lee hoy es la pendiente del terreno y el contexto del barrio antiguo.' },
      { q: '¿Merece la pena la parada?', a: 'Como lectura del paisaje y de la historia urbana, sí: ayuda a entender cómo se resolvía el desnivel. No esperes una atracción con servicio ni taquilla.' },
      { q: '¿Se puede subir por donde pasaba el funicular?', a: 'No afirmamos un recorrido concreto. Lo razonable es caminar por las vías públicas del entorno y respetar las propiedades privadas.' },
      { q: '¿Existen planos o mapas que lo muestren?', a: 'No disponemos de fuentes que confirmen un trazado preciso, así que no lo indicamos. Cualquier detalle concreto conviene consultarlo en una fuente institucional.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos históricos del distrito y su entorno.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito y de su historia urbana.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y de sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Contexto del entorno donde se ubica la quebrada y su pendiente.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' }
    ],
    relacionadas: ['historia', 'arquitectura', 'restauracion-2026', 'bajada-de-banos'],
    tipo: 'atraccion'
  }
];
