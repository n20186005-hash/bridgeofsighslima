import type { GuiaPage } from './types';

// Grupo A · Historia y cultura
export const historia: GuiaPage[] = [
  {
    slug: 'historia',
    grupo: 'A',
    prioridad: 'P1',
    grupoTitulo: 'Historia y cultura',
    titulo: 'Historia del Puente de los Suspiros en Barranco, Lima',
    descripcion: 'De 1876 a la reapertura de 2026: cómo se construyó el Puente de los Suspiros, qué daños sufrió y por qué sus fechas y medidas se citan con reservas.',
    h1: 'Historia del Puente de los Suspiros: de 1876 a hoy',
    entradilla:
      'El Puente de los Suspiros es la pasarela de madera que cruza la quebrada de la Bajada de Baños, en Barranco. Su construcción se atribuye a 1876, cuando el distrito era el balneario de verano de Lima. Esta guía repasa su función original, los daños de la Guerra del Pacífico, sus declaratorias patrimoniales, la restauración de 2014 y la reapertura de 2026, señalando siempre qué dice cada fuente.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-hero.jpg',
    imagenAlt: 'Pasarela peatonal de madera del Puente de los Suspiros sobre la quebrada de la Bajada de Baños, en Barranco, Lima',
    secciones: [
      {
        id: 'construccion',
        h2: 'La construcción de 1876 y su función práctica',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>construcción del Puente de los Suspiros</strong> se atribuye a 1876. La ficha municipal de Barranco precisa que su inauguración se produjo un 14 de febrero, durante la gestión del primer alcalde del distrito, <strong>Francisco García Monterroso (1875–1878)</strong>. No fue una obra de lucimiento: se trataba de una pasarela peatonal de madera que permitía salvar la quebrada abierta por la Bajada de Baños y unir sus dos bordes.'
          },
          {
            tipo: 'parrafo',
            html: 'Antes de esa pasarela, cruzar la quebrada resultaba incómodo y obligaba a rodear. El puente funcionó como un atajo cotidiano para vecinos, cargadores y visitantes que subían o bajaban hacia el mar. Ese carácter práctico ayuda a entender por qué el puente nació como infraestructura y solo con el tiempo se convirtió en símbolo del distrito.'
          },
          {
            tipo: 'lista',
            items: [
              'Fecha atribuida: 1876, con inauguración un 14 de febrero según la ficha municipal.',
              'Promotor citado: Francisco García Monterroso, primer alcalde de Barranco (1875–1878).',
              'Función original: pasarela peatonal de madera para unir los dos bordes de la quebrada.',
              'Ubicación actual: Jr. Batallón 271, sobre la Bajada de Baños.'
            ]
          }
        ]
      },
      {
        id: 'barranco-balneario',
        h2: 'Barranco, balneario de verano del siglo XIX',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En el siglo XIX, Barranco era el <em>balneario de verano de Lima</em>. Las familias de la capital bajaban al distrito para pasar la temporada junto al mar, y el paisaje de quebradas y huertas formaba parte del atractivo. En ese contexto, un puente peatonal sobre una quebrada dejó de ser un simple paso para convertirse en un mirador improvisado del entorno.'
          },
          { tipo: 'subtitulo', texto: 'Del balneario al refugio bohemio' },
          {
            tipo: 'parrafo',
            html: 'Ya a comienzos del siglo XX, Barranco pasó de balneario a refugio de poetas, pintores y bohemios. El puente, situado en el corazón del barrio antiguo, quedó integrado en ese ambiente de tertulias y paseos. Esa mezcla de paisaje costero y vida cultural explica buena parte del aura que hoy se le atribuye.'
          }
        ]
      },
      {
        id: 'guerra-del-pacifico',
        h2: 'La Guerra del Pacífico y la reparación posterior',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Durante la <strong>Guerra del Pacífico</strong>, con la ocupación de Lima en 1881, el puente resultó dañado. La ficha municipal señala que su restauración posterior contó con la ayuda de <strong>Patricio Lynch</strong>. Este episodio es clave: indica que la estructura actual no es la de 1876, sino el resultado de varias reparaciones a lo largo del tiempo.'
          },
          {
            tipo: 'aviso',
            html: 'El relato de los daños y de la reparación proviene, principalmente, de la ficha municipal del propio distrito. No se conserva una memoria técnica detallada y contemporánea de aquellas obras, así que conviene presentar el dato como parte de la memoria institucional de Barranco y no como una descripción de ingeniería.'
          }
        ]
      },
      {
        id: 'patrimonio',
        h2: 'Declaratorias patrimoniales y restauraciones',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La protección patrimonial llegó en dos momentos distintos. La <strong>Zona Monumental de Barranco</strong> fue declarada Monumento Nacional por Resolución Suprema N.º 2900-72-ED, publicada el 23 de enero de 1973. El propio puente fue declarado Monumento Nacional por Resolución Jefatural N.º 191-89-INC/J, del 26 de abril de 1989, según el registro de PROMPERÚ.'
          },
          {
            tipo: 'parrafo',
            html: 'A esa protección se sumaron dos intervenciones recientes. En 2014 se ejecutó una restauración integral financiada por el Plan COPESCO, con refuerzo estructural en madera de huayruro y nueva iluminación LED, según la ficha municipal. En agosto de 2026 el puente reabrió tras unos seis meses de trabajos de conservación y reforzamiento.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Año', 'Hecho', 'Fuente principal'],
            filas: [
              ['1876', 'Construcción atribuida del puente', 'Ficha municipal'],
              ['1881', 'Daños durante la ocupación de Lima', 'Ficha municipal'],
              ['1973', 'Zona Monumental de Barranco', 'Resolución Suprema N.º 2900-72-ED'],
              ['1989', 'Puente declarado Monumento Nacional', 'Resolución Jefatural N.º 191-89-INC/J (PROMPERÚ)'],
              ['2014', 'Restauración integral con Plan COPESCO', 'Ficha municipal'],
              ['2026', 'Reapertura tras seis meses de trabajos', 'Andina y El Peruano']
            ]
          }
        ]
      },
      {
        id: 'analisis-fuentes',
        h2: 'Discrepancias documentadas: 1876 frente a 1877',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Al reunir las fuentes aparecen discrepancias que conviene explicitar en lugar de ocultar. La primera afecta a la fecha: la mayoría de referencias atribuyen la construcción a 1876, pero algunas mencionan 1877. La segunda afecta a las medidas: la ficha municipal describe el puente original con 44 m de largo, mientras que MINCETUR cita una longitud actual de 31 m.'
          },
          {
            tipo: 'lista',
            items: [
              '1876 frente a 1877: la fecha más citada es 1876; cuando una fuente indique 1877, lo señalamos como variante documental.',
              '44 m frente a 31 m: la cifra mayor corresponde a la descripción inicial; la menor, a la longitud actual según MINCETUR.',
              'Por qué citamos con fuente y fecha: cada dato se acompaña de la entidad y del documento que lo respalda para que el lector pueda rastrearlo.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Citar con fuente y fecha no es un formalismo. Las fichas y las notas de prensa se redactan en momentos distintos y con criterios distintos. Mostrar esas diferencias permite entender que un dato histórico puede ser preciso sin ser único. Si buscas una lectura más técnica de las dimensiones, revisa la <a href="/arquitectura/">guía de arquitectura</a>.'
          }
        ]
      },
      {
        id: 'del-atajo-al-simbolo',
        h2: 'Del atajo vecinal al símbolo del distrito',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cuando el puente se construyó, su valor era ante todo funcional: cruzar la quebrada sin dar un rodeo. Con el paso de las décadas, esa utilidad cotidiana se fue mezclando con un valor simbólico. Hoy el puente aparece en postales, en canciones y en los recorridos turísticos, pero sigue siendo, antes que nada, un paso peatonal que une los dos bordes del barrio antiguo.'
          },
          {
            tipo: 'lista',
            items: [
              'Uso original: atajo peatonal para vecinos, cargadores y visitantes.',
              'Uso actual: paso peatonal y punto emblemático del Barranco antiguo.',
              'Doble condición: infraestructura cotidiana y símbolo cultural del distrito.',
              'Efecto de la canción: el vals de Chabuca Granda amplió el alcance de su nombre.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'El puente es una vía de paso diaria para los vecinos, no solo un punto turístico. Al visitarlo, conviene dejar libre el recorrido para quien lo cruza camino del trabajo o de casa, y evitar detenerse en el centro del puente en las horas de mayor afluencia.'
          }
        ]
      },
      {
        id: 'memoria-oral-e-institucional',
        h2: 'Memoria oral y memoria institucional',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La historia del puente se cuenta desde dos lugares a la vez. Por un lado está la memoria oral: relatos de vecinos, costumbres y canciones que se transmiten sin documento. Por otro, la memoria institucional: fichas, resoluciones y notas de prensa que fijan datos verificables. Ambos planos conviven y a veces se contradicen.'
          },
          {
            tipo: 'parrafo',
            html: 'Reconocer esa doble fuente evita dos errores frecuentes: tomar una leyenda como historia y descartar una tradición por no estar certificada. En esta guía mantenemos los dos planos separados para que el lector sepa siempre con qué está tratando.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuándo se construyó el Puente de los Suspiros?', a: 'Su construcción se atribuye a 1876; la ficha municipal indica una inauguración un 14 de febrero, durante la gestión de Francisco García Monterroso.' },
      { q: '¿Por qué algunas fuentes dicen 1877?', a: 'Es una variante documental. La fecha más citada es 1876, pero algunas referencias mencionan 1877; conviene señalar la discrepancia en lugar de ocultarla.' },
      { q: '¿Es el mismo puente que se construyó en el siglo XIX?', a: 'No exactamente. Resultó dañado en 1881 y fue reparado después; las intervenciones de 2014 y 2026 también modificaron elementos como la madera y la iluminación.' },
      { q: '¿Está protegido como patrimonio?', a: 'Sí. La Zona Monumental de Barranco fue declarada Monumento Nacional en 1973 y el propio puente en 1989, según las resoluciones citadas.' },
      { q: '¿El puente sigue abierto al paso peatonal?', a: 'Sí. Tras la reapertura de agosto de 2026 recuperó su uso peatonal; aun así, conviene confirmar el estado el día de la visita por si hay mantenimiento en curso.' },
      { q: '¿Por qué el puente se considera un símbolo de Barranco?', a: 'Porque, además de ser un paso histórico, aparece en canciones, postales y recorridos; su nombre se popularizó con el vals de Chabuca Granda.' },
      { q: '¿Qué diferencia hay entre un dato verificable y una tradición?', a: 'Un dato verificable se respalda con una resolución, ficha o nota de prensa; una tradición se sostiene en la repetición oral. En esta guía separamos ambos planos.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Construcción, dimensiones iniciales, daños de 1881 y restauración de 2014.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'Registro de MINCETUR del puente como recurso cultural.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Declaratoria de 1989 y datos turísticos del recurso.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Puente de los Suspiros en Wikidata', texto: 'Identificador Q42846429 para referencias cruzadas.', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['restauracion-2026', 'arquitectura', 'chabuca-granda', 'bajada-de-banos'],
    tipo: 'guia'
  },
  {
    slug: 'restauracion-2026',
    grupo: 'A',
    prioridad: 'P0',
    grupoTitulo: 'Historia y cultura',
    titulo: 'Reapertura del Puente de los Suspiros en 2026, Barranco',
    descripcion: 'Seis meses de trabajos, la reapertura de agosto de 2026 y la comparación con 2014. Qué se recuperó y qué debes verificar antes de ir al puente.',
    h1: 'Restauración y reapertura del puente en 2026',
    entradilla:
      'Entre comienzos y mediados de 2026 el Puente de los Suspiros permaneció cerrado por unos seis meses de trabajos de conservación y reforzamiento. La agencia Andina informó de la reapertura al paso peatonal el 21 de agosto de 2026 y El Peruano destacó el 29 de agosto de 2026 la recuperación del puente citando a MINCETUR. Esta guía ordena esos datos y explica qué debes verificar antes de ir.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-madera.jpg',
    imagenAlt: 'Detalle de la madera del Puente de los Suspiros en Barranco, Lima, tras las obras de recuperación de 2026',
    secciones: [
      {
        id: 'trabajos',
        h2: 'Seis meses de conservación y reforzamiento',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La reapertura de 2026 fue el final de una intervención de conservación y reforzamiento que se prolongó alrededor de seis meses. El objetivo declarado fue consolidar la estructura de madera y devolver al puente su uso peatonal en condiciones seguras. Se trata de un mantenimiento necesario en una pieza expuesta de forma permanente a la humedad y al uso diario.'
          },
          {
            tipo: 'lista',
            items: [
              'Tipo de obra: conservación y reforzamiento de la estructura existente.',
              'Duración aproximada: unos seis meses, según las notas de prensa de agosto de 2026.',
              'Alcance: recuperación de elementos de madera y renovación de la iluminación.',
              'Resultado: reapertura al paso peatonal en agosto de 2026.'
            ]
          }
        ]
      },
      {
        id: 'reapertura',
        h2: 'La reapertura de agosto de 2026',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La agencia Andina publicó el 21 de agosto de 2026 la noticia de la reapertura del puente tras seis meses de trabajos. Días después, el 29 de agosto de 2026, El Peruano recogió la misma idea con un enfoque institucional y citó a <strong>MINCETUR</strong>, que presentó la obra como la recuperación de un puente histórico que ahora luce una estructura reforzada.'
          },
          {
            tipo: 'aviso',
            html: 'Una nota de prensa documenta un <em>hecho</em>: que el puente reabrió. No es un horario en tiempo real ni una garantía de acceso ese mismo día. Si tu viaje depende de cruzar el puente, confirma el estado en el momento de la visita.'
          }
        ]
      },
      {
        id: 'que-se-recupero',
        h2: 'Qué se recuperó: madera e iluminación',
        bloques: [
          { tipo: 'subtitulo', texto: 'Dos frentes de trabajo' },
          {
            tipo: 'parrafo',
            html: 'Los reportes coinciden en dos frentes: los elementos de madera y la iluminación. La madera es el material que define al puente y el que más sufre con la humedad; su recuperación es, por tanto, la parte visible y también la más delicada. La iluminación, por su parte, mejora el uso del puente y del entorno en las horas de menos luz.'
          },
          {
            tipo: 'lista',
            items: [
              'Elementos de madera recuperados.',
              'Nueva iluminación para el puente y su entorno.',
              'Estructura reforzada, según la nota de El Peruano con fuente MINCETUR.'
            ]
          }
        ]
      },
      {
        id: 'comparacion-2014',
        h2: 'Comparación con la intervención de 2014',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La intervención de 2026 no fue la única en la historia reciente del puente. En 2014 se realizó una restauración integral con financiamiento del Plan COPESCO: refuerzo estructural con <strong>madera de huayruro</strong> y nueva iluminación LED, según la ficha municipal. Compararlas ayuda a ver un patrón: cada cierto tiempo el puente exige una puesta a punto, como explicamos en la <a href="/historia/">guía de historia</a>.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Intervención de 2014', texto: 'Refuerzo estructural con madera de huayruro e iluminación LED, con financiamiento del Plan COPESCO.' },
              { titulo: 'Intervención de 2026', texto: 'Unos seis meses de conservación y reforzamiento, con recuperación de la madera y nueva iluminación.' }
            ]
          }
        ]
      },
      {
        id: 'antes-de-ir',
        h2: 'Qué verificar antes de ir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Antes de ir, separa lo que está documentado de lo que cambia cada día. Lo documentado son las obras y la reapertura; lo variable es el horario real de acceso, que puede depender de nuevas tareas de mantenimiento o del clima.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Aspecto', 'Antes', 'Después de 2026', 'Qué verificar'],
            filas: [
              ['Estructura', 'Madera con desgaste por humedad y uso', 'Estructura reforzada tras los trabajos', 'Que el paso esté habilitado'],
              ['Iluminación', 'Iluminación anterior', 'Iluminación renovada', 'Que el alumbrado funcione de noche'],
              ['Acceso peatonal', 'Cerrado durante las obras', 'Reabierto en agosto de 2026', 'El horario del día de tu visita'],
              ['Estado general', 'Conservación pendiente', 'Conservación al día', 'Avisos municipales y condiciones del clima']
            ]
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Revisa la fecha', texto: 'Fíjate en la fecha de las notas de prensa: agosto de 2026.' },
              { titulo: 'Consulta la fuente oficial', texto: 'Busca confirmación en las páginas de la municipalidad o de MINCETUR.' },
              { titulo: 'Comprueba el clima', texto: 'En época de garúa el suelo de madera puede resbalar.' }
            ]
          }
        ]
      },
      {
        id: 'que-cambia-para-ti',
        h2: 'Qué cambia para ti tras la reapertura',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para el visitante, el cambio principal es simple: el puente volvió a estar disponible como paso peatonal. Quienes planearon su recorrido por el Barranco antiguo en torno al puente ya pueden cruzar la pasarela de madera y ver el resultado de los trabajos. El resto del barrio, en cambio, no cambió: la quebrada, la Bajada de Baños y los miradores del entorno siguen ahí.'
          },
          {
            tipo: 'lista',
            items: [
              'Acceso: el paso peatonal quedó reabierto en agosto de 2026.',
              'Presentación: la madera se ve recuperada y la iluminación renovada.',
              'Entorno: los puntos del barrio antiguo no dependen del estado del puente.',
              'Condición: el acceso puede variar si se programan nuevos mantenimientos.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La reapertura es un hecho documentado, pero no un compromiso permanente. Las estructuras de madera requieren revisiones periódicas: si tu visita depende de cruzar el puente, confirma su estado el mismo día.'
          }
        ]
      },
      {
        id: 'cronologia-2026',
        h2: 'Cronología de la intervención de 2026',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Cierre al paso', texto: 'El puente quedó cerrado al uso peatonal al iniciar los trabajos, a comienzos de 2026.' },
              { titulo: 'Trabajos de conservación', texto: 'Durante unos seis meses se recuperaron elementos de madera y se reforzó la estructura.' },
              { titulo: 'Anuncio institucional', texto: 'El 21 de agosto de 2026, la agencia Andina informó de la reapertura al paso peatonal.' },
              { titulo: 'Balance final', texto: 'El 29 de agosto de 2026, El Peruano destacó la recuperación citando a MINCETUR.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Ese calendario ayuda a leer las noticias con orden: primero el cierre, después los meses de trabajo y por último los anuncios de agosto. Si encuentras una nota antigua que describe el puente cerrado, no es un error: corresponde a un momento distinto de esta misma secuencia.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuándo reabrió el puente en 2026?', a: 'Reabrió en agosto de 2026 tras unos seis meses de trabajos de conservación y reforzamiento, según la agencia Andina y El Peruano.' },
      { q: '¿Qué se hizo durante las obras?', a: 'Se recuperaron elementos de madera y se renovó la iluminación, además del reforzamiento estructural, según las notas de prensa con fuente MINCETUR.' },
      { q: '¿Puedo confiar en el horario que aparece en una nota de prensa?', a: 'No por completo. La nota documenta la reapertura, pero no garantiza el acceso en tiempo real; conviene verificar el estado el día de la visita.' },
      { q: '¿En qué se diferencia de la restauración de 2014?', a: 'En 2014 se usó madera de huayruro y se instaló iluminación LED con financiamiento del Plan COPESCO; en 2026 se hicieron trabajos de conservación y reforzamiento.' },
      { q: '¿Cuánto tiempo estuvo cerrado el puente?', a: 'Alrededor de seis meses de trabajos de conservación y reforzamiento, según las notas de prensa de agosto de 2026.' },
      { q: '¿Qué hago si visito Barranco y el puente está cerrado por mantenimiento?', a: 'El entorno no depende del puente: puedes recorrer la Bajada de Baños, la Plazuela Chabuca Granda y los miradores del barrio antiguo mientras se restablece el paso.' },
      { q: '¿La reapertura de 2026 significa que no habrá más trabajos?', a: 'No. La madera expuesta a la humedad exige revisiones periódicas, como ocurrió en 2014 y en 2026.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros reabrió tras seis meses de trabajos (Andina)', texto: 'Nota del 21 de agosto de 2026 sobre la reapertura al paso peatonal.', href: 'https://andina.pe/agencia/galeria-puente-los-suspiros-reabrio-tras-seis-meses-trabajos-conservacion-sus-150-anos-30238.aspx' },
      { titulo: 'MINCETUR recupera el histórico Puente de los Suspiros (El Peruano)', texto: 'Nota del 29 de agosto de 2026 que cita a MINCETUR y la estructura reforzada.', href: 'https://elperuano.pe/noticia/303615-mincetur-recupera-historico-puente-de-los-suspiros-que-ahora-luce-una-estructura-reforzada' },
      { titulo: 'MINCETUR (portal institucional)', texto: 'Entidad citada en las notas de prensa sobre la recuperación del puente.', href: 'https://www.gob.pe/mincetur' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico y patrimonial del recurso.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Base para comparar la restauración de 2014 con los trabajos de 2026.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' }
    ],
    relacionadas: ['historia', 'horarios-y-entrada', 'arquitectura', 'que-hacer-en-barranco-con-garua'],
    tipo: 'guia'
  },
  {
    slug: 'arquitectura',
    grupo: 'A',
    prioridad: 'P2',
    grupoTitulo: 'Historia y cultura',
    titulo: 'Arquitectura del Puente de los Suspiros: madera y medidas',
    descripcion: 'Guía de la pasarela de madera: 44 metros de largo y 3 de ancho según la ficha municipal, 31 metros actuales según MINCETUR, y los retos de conservación.',
    h1: 'Arquitectura del Puente de los Suspiros: madera, medidas y conservación',
    entradilla:
      'El Puente de los Suspiros es, en esencia, una pasarela peatonal de madera tendida sobre una quebrada. Sus dimensiones documentadas varían según la fuente: la ficha municipal describe 44 m de largo, 3 m de ancho y 8,5 m de altura, mientras que MINCETUR cita una longitud actual de 31 m. Esta guía describe su tipología, sus materiales y los retos de conservación, sin inventar detalles técnicos.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'tipologia',
        h2: 'Una pasarela peatonal de madera',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Tipológicamente, el Puente de los Suspiros es una <strong>pasarela peatonal de madera</strong> que cruza la quebrada de la Bajada de Baños. No es un puente carrozable ni una gran obra de ingeniería: su interés está en la escala humana, en el material y en cómo se integra en el paisaje del barrio.'
          },
          {
            tipo: 'parrafo',
            html: 'La cubierta de madera se apoya entre los dos bordes de la quebrada y se recorre a pie. A ambos lados hay barandas que delimitan el paso y protegen al visitante. Esa sencillez explica tanto su encanto como su vulnerabilidad frente al desgaste.'
          }
        ]
      },
      {
        id: 'medidas',
        h2: 'Medidas documentadas y por qué difieren',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Las cifras que se citan no siempre coinciden. La ficha municipal habla de <strong>44 m de largo, 3 m de ancho y 8,5 m de altura</strong>. MINCETUR, en cambio, menciona una longitud actual de <strong>31 m</strong>. Ninguna de las dos es errónea por sí misma: describen cosas distintas.'
          },
          {
            tipo: 'lista',
            items: [
              '44 m: medida asociada a la descripción inicial del puente en la ficha municipal.',
              '31 m: longitud actual citada por MINCETUR.',
              '3 m de ancho y 8,5 m de altura: datos aportados por la ficha municipal.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Para explicar la diferencia hay que pensar en el paso del tiempo. Las reparaciones, los refuerzos y los ajustes de trazado pueden modificar la longitud útil. Por eso conviene citar cada medida junto a su fuente en lugar de mezclarlas en un solo dato.'
          }
        ]
      },
      {
        id: 'materiales',
        h2: 'Madera de huayruro, barandas e iluminación',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La madera es el material que da identidad al puente. En la restauración de 2014, financiada por el Plan COPESCO, se empleó <strong>madera de huayruro</strong> para el refuerzo estructural y se instaló nueva <strong>iluminación LED</strong>, según la ficha municipal. La intervención de 2026 volvió a trabajar sobre la madera y la iluminación, como se detalla en la <a href="/restauracion-2026/">guía de la restauración de 2026</a>.'
          },
          { tipo: 'subtitulo', texto: 'Lo que conviene no afirmar' },
          {
            tipo: 'parrafo',
            html: 'Hay detalles que no corresponde inventar. No citamos un tipo concreto de cimentación, ni el nombre botánico de la madera, ni cálculos estructurales, porque las fuentes consultadas no los detallan. Describir la tipología de forma general es más honesto que rellenar huecos con datos imaginados.'
          }
        ]
      },
      {
        id: 'conservacion',
        h2: 'Conservación en un clima húmedo con garúa',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco vive un clima particular. Entre mayo y octubre domina la <strong>garúa</strong>: humedad alta, cielo cubierto y llovizna ligera, pero sin una estación de lluvias fuertes. Esa humedad persistente es exigente con cualquier estructura de madera.'
          },
          {
            tipo: 'lista',
            items: [
              'Humedad ambiental: favorece el desgaste de la madera y las superficies resbaladizas.',
              'Uso constante: el paso diario de visitantes añade desgaste mecánico.',
              'Mantenimiento: exige revisiones periódicas, como las de 2014 y 2026.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'El verano, entre diciembre y abril, trae cielos más despejados y menos humedad. Aun así, la conservación no depende solo de la estación, sino de un plan de mantenimiento continuo. Para caminar con seguridad, revisa el estado del piso y evita el calzado liso si ha lloviznado.'
          }
        ]
      },
      {
        id: 'escala-y-entorno',
        h2: 'Escala, entorno y experiencia de cruce',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La escala del puente es pequeña y eso forma parte de su carácter. No es una obra monumental pensada para impresionar por su tamaño, sino una pasarela proporcionada a quien la recorre a pie. La experiencia de cruce se mide en pasos, no en metros: el visitante percibe la madera bajo los pies, la altura relativa sobre la quebrada y el rumor del entorno del barrio.'
          },
          {
            tipo: 'lista',
            items: [
              'Escala peatonal: una estructura pensada para el paso a pie, no para vehículos.',
              'Relación con la quebrada: la pasarela salva el desnivel de la Bajada de Baños.',
              'Integración urbana: el puente forma parte del tejido del Barranco antiguo.',
              'Lectura visual: madera, barandas y luz definen su aspecto actual.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La experiencia cambia con el clima y con la hora. En días de garúa la superficie de madera puede estar resbaladiza y la luz es más plana; en verano y al atardecer, la iluminación y las sombras dibujan otro puente. Estos matices son apreciaciones de visita, no datos técnicos medibles.'
          }
        ]
      },
      {
        id: 'lo-que-no-detallan-las-fuentes',
        h2: 'Lo que las fuentes no detallan',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Hay preguntas sobre el puente que las fuentes consultadas no responden. No detallan el tipo exacto de cimentación, ni el nombre botánico preciso de la madera, ni los cálculos estructurales de las distintas intervenciones. Tampoco ofrecen un plano que permita comparar con precisión la estructura original y la actual.'
          },
          {
            tipo: 'aviso',
            html: 'Ante esos vacíos, la opción honesta es no rellenarlos. Si en tu visita alguien te da un dato técnico muy específico, conviene preguntar de qué documento procede: si no hay una fuente rastreable, trátalo como comentario y no como dato.'
          }
        ]
      },
      {
        id: 'como-observar',
        h2: 'Cómo observar el puente durante la visita',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para apreciar la parte arquitectónica no hace falta entrar en tecnicismos. Basta con mirar el puente con atención a unos pocos elementos, que son los que las fuentes sí permiten describir: la madera como material principal, las barandas a ambos lados y la relación entre la pasarela y el desnivel que salva.'
          },
          {
            tipo: 'lista',
            items: [
              'Mira primero el material: la madera es la seña de identidad del puente.',
              'Observa las barandas: delimitan el paso y protegen al visitante.',
              'Fíjate en la quebrada: explica por qué existe la pasarela.',
              'Compara de día y de noche: la iluminación renueva su aspecto.'
            ]
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuánto mide el Puente de los Suspiros?', a: 'La ficha municipal describe 44 m de largo, 3 m de ancho y 8,5 m de altura; MINCETUR cita una longitud actual de 31 m.' },
      { q: '¿Por qué las medidas no coinciden?', a: 'Porque describen momentos distintos: la medida mayor corresponde a la descripción inicial y la menor a la longitud actual según MINCETUR.' },
      { q: '¿De qué material está hecho?', a: 'Es una pasarela peatonal de madera sobre la quebrada. En el refuerzo de 2014 se empleó madera de huayruro, según la ficha municipal.' },
      { q: '¿Por qué necesita conservación frecuente?', a: 'La humedad de la garúa y el uso diario desgastan la madera, lo que exige revisiones periódicas como las de 2014 y 2026.' },
      { q: '¿La madera del puente es la original de 1876?', a: 'No puede afirmarse. El puente fue reparado y reforzado varias veces; en 2014 se empleó madera de huayruro y en 2026 se volvió a intervenir la madera.' },
      { q: '¿Por qué la guía no detalla la cimentación o los cálculos estructurales?', a: 'Porque las fuentes consultadas no los detallan. Preferimos describir la tipología de forma general antes que rellenar huecos con datos sin respaldo.' },
      { q: '¿Qué elementos puedo observar en una visita?', a: 'La madera como material principal, las barandas a ambos lados y la relación entre la pasarela y la quebrada que salva.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Dimensiones documentadas, madera de huayruro e iluminación LED.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Inventario Nacional de Recursos Turísticos: ficha 5585', texto: 'MINCETUR describe el puente como recurso de arquitectura y espacios urbanos.', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto del puente dentro del patrimonio de Barranco.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Puente de los Suspiros en Wikidata', texto: 'Identificador Q42846429 con datos básicos de la estructura.', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['historia', 'restauracion-2026', 'bajada-de-banos', 'clima-y-garua'],
    tipo: 'guia'
  },
  {
    slug: 'leyenda-del-deseo',
    grupo: 'A',
    prioridad: 'P1',
    grupoTitulo: 'Historia y cultura',
    titulo: 'La leyenda del deseo en el Puente de los Suspiros, Barranco',
    descripcion: 'La tradición de cruzar el puente sin respirar pensando un deseo, sus versiones populares y por qué es una leyenda y no un hecho histórico documentado.',
    h1: 'La leyenda del deseo: cruzar el puente sin respirar',
    entradilla:
      'Una de las tradiciones más repetidas sobre el Puente de los Suspiros dice que quien lo cruza sin respirar, mientras pide un deseo, logra que se cumpla. La costumbre se ha transmitido de boca en boca y convive con otras versiones del imaginario popular. Esta guía repasa esas historias y explica con claridad por qué son leyendas y no hechos históricos.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'tradicion',
        h2: 'La tradición de cruzar sin respirar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La versión más conocida es sencilla: hay que <strong>cruzar el puente sin respirar</strong> y pedir un deseo. Si se logra de una sola vez, el deseo se cumplirá. Es una costumbre oral, sin acta ni promotor conocido, que se repite entre visitantes y vecinos.'
          },
          {
            tipo: 'parrafo',
            html: 'Como cualquier tradición, admite variantes. En algunas se pide retener la respiración a lo largo del recorrido; en otras basta con hacerlo al llegar al centro. El núcleo, sin embargo, se mantiene: un gesto sencillo ligado a la idea de que un deseo necesita un pequeño esfuerzo.'
          },
          {
            tipo: 'parrafo',
            html: 'La costumbre también cambia según quién la relata: algunos la presentan como un juego entre amigos, otros como un gesto reservado a las parejas. Esa flexibilidad es típica de las tradiciones orales, que se adaptan al público y al momento sin perder su núcleo.'
          }
        ]
      },
      {
        id: 'versiones',
        h2: 'Versiones del imaginario popular',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'El deseo: cruzar sin respirar pensando un deseo.',
              'Los enamorados: parejas que se detienen a mirar la quebrada y suspiran.',
              'El nombre: el acto de suspirar como posible origen de la palabra Suspiros.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Estas versiones no se excluyen entre sí. El imaginario popular suele acumular capas: al gesto del deseo se le suma la imagen de los enamorados y la explicación del nombre. Cada una comparte un rasgo: son relatos, no registros.'
          }
        ]
      },
      {
        id: 'venecia',
        h2: 'La analogía con el puente de Venecia',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Es frecuente relacionar el puente de Barranco con el <strong>Puente de los Suspiros de Venecia</strong>. La comparación es sugerente, pero hay que tomarla como analogía y no como parentesco. Compartir un nombre evocador no convierte a los dos puentes en parientes históricos.'
          },
          {
            tipo: 'aviso',
            html: 'La similitud de nombre facilita la analogía, pero en las fuentes consultadas no hay una relación directa entre ambos puentes. Conviene presentarla como recurso cultural, no como dato.'
          }
        ]
      },
      {
        id: 'hecho-o-leyenda',
        h2: 'Por qué son leyendas y no hechos históricos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un hecho histórico se documenta con fuentes identificables: una resolución, una ficha, una nota de prensa. Una leyenda se sostiene en la repetición y en el deseo de creer. La tradición del deseo pertenece al segundo grupo: se cuenta, se disfruta y se transmite, pero no se certifica.'
          },
          {
            tipo: 'parrafo',
            html: 'Eso no la vuelve menos valiosa. Al contrario, forma parte de la vida cultural del puente. Lo importante es no confundir los planos: podemos disfrutar la leyenda sin presentarla como verdad documentada.'
          },
          {
            tipo: 'parrafo',
            html: 'Por eso, más que preguntar si la leyenda es «verdadera», resulta más útil preguntar de dónde viene y cómo se ha transmitido. Esa mirada permite disfrutarla sin atribuirle una autoridad documental que no tiene.'
          }
        ]
      },
      {
        id: 'como-se-cuenta',
        h2: 'Cómo presentamos la tradición en esta guía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En esta guía tratamos la leyenda como lo que es: una tradición oral. La explicamos, la contextualizamos y la dejamos abierta, porque no existe una única explicación oficial certificada. Si tu interés es la parte documentada, revisa la <a href="/historia/">guía de historia</a>.'
          },
          {
            tipo: 'parrafo',
            html: 'Así, el visitante puede decidir cómo vivir el puente: como pieza patrimonial, como escenario de un gesto popular o como ambas cosas a la vez. Esa convivencia es, quizá, lo más característico del lugar.'
          }
        ]
      },
      {
        id: 'como-vivirla',
        h2: 'Cómo vivir la tradición en tu visita',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Decide si quieres participar', texto: 'La costumbre es opcional: puedes cruzar con normalidad si lo prefieres.' },
              { titulo: 'Hazlo con calma', texto: 'Si decides cruzar sin respirar, hazlo sin prisas y sin obstaculizar a los demás.' },
              { titulo: 'Observa el entorno', texto: 'Aprovecha el cruce para mirar la quebrada y el barrio antiguo, no solo la pasarela.' }
            ]
          },
          {
            tipo: 'lista',
            items: [
              'Participar o no: es una decisión personal.',
              'Duración: el cruce es breve, de pocos segundos.',
              'Compañía: muchos la viven en pareja o en grupo.',
              'Respeto: otros visitantes usan el puente como paso diario.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'La tradición funciona mejor como un gesto compartido y ligero. No requiere preparación ni objetos especiales: basta con decidir si quieres formar parte de ella. Justamente esa sencillez explica por qué se ha transmitido durante generaciones entre visitantes y vecinos.'
          }
        ]
      },
      {
        id: 'disfrutar-sin-confundir',
        h2: 'Disfrutar la leyenda sin confundirla con un hecho',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La leyenda y la historia no compiten: ocupan planos distintos. Disfrutar la tradición del deseo no exige creer que esté documentada, del mismo modo que estudiar la historia del puente no obliga a renunciar al encanto del relato. Mantener los dos planos separados permite gozar de ambos sin mezclarlos.'
          },
          {
            tipo: 'lista',
            items: [
              'La leyenda aporta sentido y emoción al lugar.',
              'La historia aporta datos verificables con fuentes.',
              'Confundirlas resta rigor a una y magia a la otra.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Cuando compartas la tradición, aclara que se trata de una leyenda popular. Es un detalle pequeño que ayuda a quien te escucha a distinguir un relato de un dato, sin quitarle interés a la historia.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿De dónde viene la tradición de cruzar sin respirar?', a: 'Es una tradición oral sin origen documentado; se ha transmitido entre visitantes y vecinos y admite varias versiones.' },
      { q: '¿Es cierto que si cruzas sin respirar se cumple el deseo?', a: 'No hay ninguna fuente que lo certifique. Se trata de una leyenda popular, no de un hecho histórico.' },
      { q: '¿Tiene relación con el puente de Venecia?', a: 'Solo una analogía por el nombre. Las fuentes consultadas no registran un parentesco directo entre ambos puentes.' },
      { q: '¿Por qué el puente se llama de los Suspiros?', a: 'El imaginario popular lo asocia al acto de suspirar de los paseantes y los enamorados, pero no existe una única explicación oficial.' },
      { q: '¿Es obligatorio cruzar el puente sin respirar?', a: 'No. Es una costumbre popular y opcional; puedes cruzar con normalidad si lo prefieres.' },
      { q: '¿Puedo contar la leyenda a los niños?', a: 'Sí. Es una tradición oral sencilla y adecuada para compartir en familia, siempre que se presente como leyenda y no como hecho comprobado.' },
      { q: '¿Existe una única versión oficial de la leyenda?', a: 'No. Al ser una tradición oral circulan varias versiones y ninguna está certificada como la única correcta.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Presenta el puente y su carga simbólica dentro del distrito.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos verificables frente a los relatos del imaginario popular.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito y de sus atractivos.', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Puente de los Suspiros en Wikidata', texto: 'Identificador Q42846429 para referencias cruzadas.', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['historia', 'chabuca-granda', 'plazuela-chabuca-granda', 'fotos-y-atardecer'],
    tipo: 'guia'
  },
  {
    slug: 'chabuca-granda',
    grupo: 'A',
    prioridad: 'P1',
    grupoTitulo: 'Historia y cultura',
    titulo: 'Chabuca Granda y el Puente de los Suspiros, Barranco',
    descripcion: 'El vals «Puente de los Suspiros» de 1960 popularizó el nombre del lugar. Quién fue Chabuca Granda y cómo vivir el Barranco bohemio en tu visita.',
    h1: 'Chabuca Granda y el Puente de los Suspiros',
    entradilla:
      'El vals «Puente de los Suspiros», difundido en 1960, hizo que el nombre del puente de Barranco circulara mucho más allá del distrito. Su autora, Chabuca Granda (1920–1983), fue una compositora peruana de música criolla y firma de canciones como «La flor de la canela». Esta guía explica su vínculo con el distrito y cómo integrar el tema en la visita.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'vals',
        h2: 'El vals «Puente de los Suspiros»',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El vals <strong>«Puente de los Suspiros»</strong> se difundió en 1960 y contribuyó a popularizar el nombre del puente. La canción convirtió un lugar de barrio en un símbolo reconocible, asociado al romanticismo y a la nostalgia.'
          },
          {
            tipo: 'parrafo',
            html: 'Ese efecto es fácil de entender: una pieza muy difundida fija una imagen colectiva. A partir de ahí, el puente dejó de ser solo una pasarela y pasó a cargar también una historia musical.'
          },
          {
            tipo: 'parrafo',
            html: 'Desde el punto de vista musical, la pieza pertenece al repertorio de la <strong>música criolla peruana</strong>, el conjunto de géneros y estilos ligados a la costa del país. El vals criollo es uno de sus géneros más reconocibles, y la canción de Chabuca Granda se ha incorporado a esa tradición. Esa pertenencia ayuda a explicar su difusión: circuló dentro de un repertorio con público estable y se transmitió de generación en generación.'
          }
        ]
      },
      {
        id: 'chabuca-granda',
        h2: 'Quién fue Chabuca Granda',
        bloques: [
          {
            tipo: 'parrafo',
            html: '<strong>Chabuca Granda (1920–1983)</strong> fue una compositora peruana de música criolla. Su obra incluye canciones muy conocidas, como <strong>«La flor de la canela»</strong>, que forma parte del repertorio criollo peruano.'
          },
          {
            tipo: 'aviso',
            html: 'Nos limitamos a lo verificable: su condición de compositora peruana de música criolla, sus fechas y su autoría de canciones conocidas. No reproducimos anécdotas personales que no podamos respaldar con una fuente.'
          }
        ]
      },
      {
        id: 'barranco-bohemio',
        h2: 'Barranco y el ambiente bohemio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco fue, en el siglo XIX, el balneario de verano de Lima y, desde comienzos del siglo XX, un refugio de poetas, pintores y bohemios. Ese ambiente cultural es el marco natural de una canción dedicada a uno de sus rincones más emblemáticos.'
          },
          {
            tipo: 'parrafo',
            html: 'El vínculo entre la música criolla y el barrio no es casual. El distrito ofrecía un paisaje y una vida social que inspiraban a artistas y escritores, y el puente formaba parte de ese escenario cotidiano.'
          },
          {
            tipo: 'parrafo',
            html: 'Barranco no fue el único rincón bohemio de Lima, pero reunió condiciones propias: cercanía al mar, calles de escala pequeña y una vida social que favorecía el encuentro. La canción se apoya, así, en un barrio que ya tenía una identidad cultural definida antes de que el vals la hiciera circular más allá del distrito.'
          }
        ]
      },
      {
        id: 'plazuela',
        h2: 'La Plazuela Chabuca Granda',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'A pocos pasos del puente se encuentra la <strong>Plazuela Chabuca Granda</strong>, un pequeño espacio que prolonga en el callejero el recuerdo de la compositora. Recorrerla es una forma sencilla de cerrar el circuito temático en torno al vals.'
          },
          {
            tipo: 'parrafo',
            html: 'La plazuela conecta con otros puntos del barrio antiguo, como la <a href="/plazuela-chabuca-granda/">plazuela y su entorno</a> y la <a href="/ermita-de-barranco/">Ermita de Barranco</a>. Juntos forman un paseo breve y bien delimitado.'
          }
        ]
      },
      {
        id: 'en-la-visita',
        h2: 'Cómo integrar el tema en la visita',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Escucha antes de ir', texto: 'Reproduce el vals «Puente de los Suspiros» para llegar con el tema presente.' },
              { titulo: 'Cruza el puente', texto: 'Recorre la pasarela de madera y observa la quebrada de la Bajada de Baños.' },
              { titulo: 'Pasa por la plazuela', texto: 'Visita la Plazuela Chabuca Granda, a pocos pasos del puente.' },
              { titulo: 'Combina con el barrio', texto: 'Enlaza el paseo con la Ermita y el resto del Barranco antiguo.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Así, la visita gana una dimensión cultural: no solo se ve un puente, se entiende por qué su nombre suena en una canción. Si quieres profundizar en la parte documentada, la <a href="/historia/">guía de historia</a> es el punto de partida.'
          }
        ]
      },
      {
        id: 'legado',
        h2: 'El legado de Chabuca Granda',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El legado de Chabuca Granda se mide, sobre todo, en canciones que siguen cantándose. Su obra forma parte del repertorio de la música criolla peruana y su nombre quedó unido a lugares que describió o evocó, como el puente de Barranco. En ese sentido, la compositora contribuyó a que un rincón de barrio se volviera reconocible para públicos muy amplios.'
          },
          {
            tipo: 'lista',
            items: [
              'Obra: composiciones que integran el repertorio criollo peruano.',
              'Canción clave: el vals «Puente de los Suspiros», difundido en 1960.',
              'Otra pieza muy conocida: «La flor de la canela».',
              'Efecto cultural: su música ayudó a fijar la imagen del puente.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Conviene separar la admiración por la obra de los detalles biográficos. En esta guía citamos lo verificable: quién fue, cuándo vivió y qué compuso. Las anécdotas personales que no podemos respaldar con una fuente quedan fuera, para no mezclar el homenaje con datos inseguros.'
          }
        ]
      },
      {
        id: 'memoria-del-barrio',
        h2: 'La música criolla y la memoria del barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco y la música criolla comparten un mismo escenario: un barrio de calles pequeñas, cercano al mar y con una vida social que favorecía el encuentro. Ese ambiente fue el marco en el que una canción dedicada al puente encontró eco. La música, a su vez, devolvió al barrio una presencia cultural que se mantiene en su callejero y en sus espacios conmemorativos.'
          },
          {
            tipo: 'aviso',
            html: 'La relación entre la compositora y el distrito que describimos se apoya en datos verificables: su obra y la existencia de espacios como la Plazuela Chabuca Granda. No afirmamos detalles biográficos ni episodios personales que no cuenten con una fuente.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Qué canción hizo famoso al puente?', a: 'El vals «Puente de los Suspiros», difundido en 1960 y compuesto por Chabuca Granda.' },
      { q: '¿Quién fue Chabuca Granda?', a: 'Una compositora peruana de música criolla (1920–1983), autora de canciones como «La flor de la canela».' },
      { q: '¿Dónde está la Plazuela Chabuca Granda?', a: 'A pocos pasos del puente, en el Barranco antiguo; permite cerrar el recorrido temático en torno al vals.' },
      { q: '¿Se puede visitar el puente y la plazuela en el mismo paseo?', a: 'Sí. Están muy cerca y se combinan bien con la Ermita y otros puntos del barrio.' },
      { q: '¿Por qué Chabuca Granda está ligada a Barranco?', a: 'Porque su vals «Puente de los Suspiros» popularizó el nombre del lugar, y el distrito conserva su memoria en la Plazuela Chabuca Granda.' },
      { q: '¿En qué año se difundió el vals «Puente de los Suspiros»?', a: 'En 1960, según los datos que recoge esta guía.' },
      { q: '¿Hay algún espacio dedicado a Chabuca Granda en Barranco?', a: 'Sí, la Plazuela Chabuca Granda, a pocos pasos del puente, en el Barrio antiguo.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto cultural y turístico del puente y su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos turísticos del distrito, entre ellos la plazuela y el puente.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información oficial del distrito donde se ubica el puente.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['historia', 'leyenda-del-deseo', 'plazuela-chabuca-granda', 'ruta-45-minutos'],
    tipo: 'guia'
  }
];
