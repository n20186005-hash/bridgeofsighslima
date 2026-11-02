import type { GuiaPage } from './types';

export const cultura: GuiaPage[] = [
  {
    slug: 'museo-pedro-de-osma',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Museo Pedro de Osma en Barranco: arte virreinal | Lima',
    descripcion: 'Museo Pedro de Osma en Barranco, Lima: qué ver en su colección de arte virreinal y republicano, cómo llegar caminando desde el puente y cuánto tiempo dedicarle.',
    h1: 'Museo Pedro de Osma en Barranco',
    entradilla: 'El Museo Pedro de Osma es uno de los espacios culturales más conocidos de Barranco y una parada natural para quien visita el casco histórico. Ocupa una casona histórica del distrito y reúne una colección de arte peruano de los periodos virreinal y republicano. Desde el Puente de los Suspiros se llega caminando en menos de quince minutos aproximadamente, según su propio sitio web, así que encaja bien en una ruta de medio día.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-ver',
        h2: 'Qué ver en el Museo Pedro de Osma',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>Museo Pedro de Osma</strong> es uno de los espacios culturales más reconocidos de Barranco. Su sede es una <em>casona histórica</em> del distrito y alberga una colección de arte peruano de los periodos virreinal y republicano. La visita se plantea como un recorrido de interior, pausado, que contrasta con el movimiento de las calles y ayuda a entender el peso cultural que el barrio tiene dentro de Lima.'
          },
          { tipo: 'subtitulo', texto: 'Una colección de arte peruano' },
          {
            tipo: 'parrafo',
            html: 'La colección reúne arte peruano de los periodos <strong>virreinal y republicano</strong>. Más que buscar una obra concreta, la experiencia está en recorrer las salas de la casona, leer los textos de apoyo y situar cada pieza en su contexto histórico. Si te interesa la historia del arte peruano, este es uno de los puntos donde el casco histórico de Barranco se conecta con siglos de producción artística.'
          },
          {
            tipo: 'lista',
            items: [
              'Recorre las salas con calma: la colección abarca arte peruano de los periodos virreinal y republicano.',
              'Detente en la arquitectura de la casona histórica que alberga el museo.',
              'Lee los textos de sala para ubicar cada pieza en su periodo.',
              'Aprovecha los patios y espacios abiertos propios de una casona como esta.'
            ]
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'A pie desde el puente', texto: 'Según el sitio web oficial del museo, desde el Puente de los Suspiros se llega caminando en menos de 15 minutos aproximadamente.' },
              { titulo: 'Dentro del casco histórico', texto: 'El museo se ubica en Barranco, cerca del eje peatonal que forman el puente, la Ermita y el Parque Municipal.' },
              { titulo: 'Como parada de interior', texto: 'Es una buena pausa bajo techo en medio de un recorrido a pie por el barrio.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Confirma <strong>horarios, precios y accesibilidad</strong> en los canales oficiales del museo antes de ir: pueden variar según la temporada.'
          }
        ]
      },
      {
        id: 'como-llegar',
        h2: 'Cómo llegar desde el Puente de los Suspiros',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El punto de partida natural es el <strong>Puente de los Suspiros</strong>, la pasarela peatonal de madera sobre la quebrada de la Bajada de Baños, en Jr. Batallón 271, Barranco. Desde ahí se continúa a pie por el circuito histórico, el mismo que lleva a la Ermita de Barranco, el Parque Municipal, la Bajada de Baños y la Plazuela Chabuca Granda. Según el sitio web del museo, desde el puente se llega caminando en <strong>menos de 15 minutos</strong> aproximadamente.'
          },
          {
            tipo: 'parrafo',
            html: 'Para orientarte, ten en cuenta que el puente está a <strong>dos cuadras del Parque Municipal</strong> (según la ficha de MINCETUR), de modo que el entorno del museo queda dentro del mismo eje peatonal del casco histórico. Una vez en el barrio, lo más cómodo es seguir a pie y usar el mapa del teléfono solo como apoyo.'
          },
          {
            tipo: 'lista',
            items: [
              'Empieza en el Puente de los Suspiros y camina hacia el interior del casco histórico.',
              'Sigue el sentido del circuito peatonal del barrio, sin desviarte demasiado.',
              'Si vas en coche, deja el auto lejos: las calles son estrechas y de tránsito limitado.',
              'Calcula tiempo extra si vas con niños o con movilidad reducida.'
            ]
          }
        ]
      },
      {
        id: 'tiempo-y-ruta',
        h2: 'Cuánto tiempo dedicarle y cómo integrarlo en tu ruta',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El museo funciona bien como la parada de interior de una <strong>ruta de medio día</strong> por Barranco. Lo habitual es combinar el paseo por el puente y las calles del casco histórico con un bloque de visita al museo, y luego retomar el recorrido al aire libre hacia la Ermita o el malecón.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Aspecto', 'Recomendación orientativa'],
            filas: [
              ['Tiempo en el museo', 'Reserva un bloque tranquilo; la duración depende de tu interés y de las salas abiertas.'],
              ['Mejor momento', 'Entre semana suele haber menos público; confirma antes de ir.'],
              ['Cómo encajarlo', 'Como parada bajo techo dentro de una ruta de medio día por el barrio.'],
              ['Qué verificar', 'Horarios, precios y accesibilidad en los canales oficiales.']
            ]
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Arranca en el puente', texto: 'Comienza en el Puente de los Suspiros, el principal punto de referencia del barrio.' },
              { titulo: 'Recorre el circuito', texto: 'Continúa hacia la Ermita de Barranco, el Parque Municipal y la Bajada de Baños.' },
              { titulo: 'Haz la parada cultural', texto: 'Dedica un bloque al museo y luego retoma el paseo a pie por el casco histórico.' },
              { titulo: 'Cierra el recorrido', texto: 'Termina en la Plazuela Chabuca Granda o encamina el paseo hacia el malecón.' }
            ]
          }
        ]
      },
      {
        id: 'antes-de-ir',
        h2: 'Antes de ir: horarios, precios y accesibilidad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como en cualquier espacio cultural, la información práctica puede cambiar. La recomendación es sencilla: revisa los <strong>canales oficiales del museo</strong> el mismo día de tu visita y confirma horarios, precios y condiciones de acceso antes de salir del alojamiento.'
          },
          {
            tipo: 'lista',
            items: [
              'Verifica el horario de atención vigente antes de ir.',
              'Consulta si hay precios diferenciados o tarifas especiales.',
              'Pregunta por la accesibilidad si viajas con movilidad reducida.',
              'Ten a mano una alternativa al aire libre por si el museo está cerrado.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los datos de esta guía son orientativos. <strong>Confirma horarios y precios vigentes</strong> antes de ir y no des por hecha ninguna cifra.'
          }
        ]
      },
      {
        id: 'leer-la-coleccion',
        h2: 'Cómo leer la colección virreinal y republicana',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La colección del museo abarca arte peruano de los periodos <strong>virreinal y republicano</strong>, así que la visita se disfruta más si la planteas como un recorrido con contexto. En lugar de ir pieza por pieza, conviene seguir el hilo histórico: cómo cambian los temas, los materiales y los usos entre un periodo y otro, y qué dice eso del Perú de cada época.'
          },
          {
            tipo: 'lista',
            items: [
              'Compara las piezas del periodo virreinal con las del republicano y fíjate en cómo evolucionan temas y estilos.',
              'Lee los textos de sala para situar cada obra en su momento histórico.',
              'Detente en los detalles de técnica y acabado: aportan pistas sobre cómo se producían las piezas.',
              'Reserva un bloque tranquilo, sin prisa, para que el recorrido tenga sentido como conjunto.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si vas con alguien que no conoce la historia del arte peruano, este es un buen lugar para introducirla: la casona y la colección permiten explicar de forma sencilla cómo se pasó de la producción artística virreinal a la republicana sin salir del barrio.'
          },
          {
            tipo: 'aviso',
            html: 'El recorrido disponible puede variar si hay <strong>salas en mantenimiento o en montaje temporal</strong>. Conviene verificar qué está abierto el día de tu visita antes de sacar conclusiones.'
          }
        ]
      },
      {
        id: 'combinar-en-el-barrio',
        h2: 'Cómo combinarlo con el resto de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El museo se ubica dentro del casco histórico, así que encaja de forma natural con el resto del paseo. Puedes entrar antes o después de recorrer la <a href="/bajada-de-banos/">Bajada de Baños</a>, el Parque Municipal o la Plazuela Chabuca Granda, y cerrar el día con una parada en alguna de las <a href="/cafeterias-y-desayunos/">cafeterías y desayunos</a> del barrio.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Antes del paseo', texto: 'Entra primero al museo, con la mañana más tranquila, y luego recorre las calles del casco histórico.' },
              { titulo: 'Después del paseo', texto: 'Recorre primero el circuito al aire libre y termina con la visita de interior, ya con el contexto del barrio.' },
              { titulo: 'Con la ruta de museos', texto: 'Súmalo a una salida más amplia por los espacios culturales de Barranco.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si vas justo de tiempo, el museo funciona bien como la única parada de interior del día; si dispones de más horas, combínalo con otro espacio del entorno para aprovechar el desplazamiento.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto se tarda en llegar al Museo Pedro de Osma desde el Puente de los Suspiros?',
        a: 'Según el sitio web oficial del museo, se llega caminando en menos de 15 minutos aproximadamente desde el puente.'
      },
      {
        q: '¿Qué tipo de colección tiene el museo?',
        a: 'Reúne arte peruano de los periodos virreinal y republicano, en una casona histórica de Barranco.'
      },
      {
        q: '¿Cuánto tiempo conviene dedicarle?',
        a: 'Depende de tu interés. Encaja bien como parada de interior dentro de una ruta de medio día por el casco histórico.'
      },
      {
        q: '¿Hay que confirmar horarios y precios?',
        a: 'Sí. Confirma horarios, precios y accesibilidad en los canales oficiales antes de ir, porque pueden variar según la temporada.'
      },
      {
        q: '¿Se puede visitar el museo con niños?',
        a: 'Es un recorrido de interior; con niños conviene ajustar el ritmo y consultar las condiciones de acceso en los canales oficiales del museo.'
      },
      {
        q: '¿Hace falta reservar la visita?',
        a: 'Esta guía no dispone de ese dato. Consulta los canales oficiales del museo para saber si hace falta cita previa o si se puede entrar sin reserva.'
      },
      {
        q: '¿Qué hago si el museo está cerrado el día de mi visita?',
        a: 'Ten un plan alternativo al aire libre en el casco histórico, como el Parque Municipal, la Bajada de Baños o la Plazuela Chabuca Granda.'
      }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco: atractivos turísticos', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'MINCETUR: ficha de inventario de recursos turísticos', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' },
      { titulo: 'Peru.travel: portal oficial de turismo del Perú', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['bajada-de-banos', 'ermita-de-barranco', 'ruta-arte-y-museos', 'mac-lima', 'barranco-medio-dia'],
    tipo: 'atraccion'
  },
  {
    slug: 'mac-lima',
    grupo: 'D',
    prioridad: 'P2',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'MAC Lima: Museo de Arte Contemporáneo en Barranco | Lima',
    descripcion: 'Qué esperar del MAC Lima, museo de arte contemporáneo en Barranco: exposiciones temporales, cómo llegar desde el puente y revisar la programación vigente.',
    h1: 'MAC Lima, Museo de Arte Contemporáneo',
    entradilla: 'El MAC Lima es el museo de arte contemporáneo del distrito y una parada interesante para quien quiere algo distinto tras cruzar el Puente de los Suspiros. Como en cualquier museo de arte contemporáneo, su atractivo está en las exposiciones temporales y en los programas educativos, que cambian con la temporada. Conviene revisar la programación vigente antes de acercarte para no encontrar las salas en montaje.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-esperar',
        h2: 'Qué esperar de un museo de arte contemporáneo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>MAC Lima</strong> es un espacio cultural del distrito de Barranco dedicado al <em>arte contemporáneo</em>. A diferencia de un museo de colección permanente, aquí lo que manda es la <strong>exposición temporal</strong>: las salas cambian, se renuevan y se montan de nuevo a lo largo del año.'
          },
          { tipo: 'subtitulo', texto: 'Exposiciones y programas educativos' },
          {
            tipo: 'parrafo',
            html: 'Además de las muestras, este tipo de museos suele ofrecer <strong>programas educativos</strong>, visitas guiadas y actividades paralelas. Si te interesa el arte actual, el museo es una buena forma de ver propuestas recientes sin salir del circuito histórico de Barranco.'
          },
          {
            tipo: 'lista',
            items: [
              'No esperes una colección fija: lo habitual es encontrar exposiciones temporales.',
              'Consulta qué se está mostrando en el momento de tu visita.',
              'Pregunta por actividades educativas o visitas guiadas.',
              'Dedica menos tiempo que a un gran museo si la muestra es pequeña.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si es tu primera vez en un museo de arte contemporáneo, no hace falta «entender» cada pieza: la propuesta suele invitarte a mirar, preguntar y construir tu propia lectura. Este tipo de espacios prioriza la experiencia y el diálogo con el presente por encima de un relato histórico cerrado, algo que contrasta con los museos de colección permanente.'
          }
        ]
      },
      {
        id: 'como-llegar',
        h2: 'Cómo llegar desde el Puente de los Suspiros',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>Puente de los Suspiros</strong> es la referencia del barrio y el mejor punto de partida. Desde ahí se camina por las calles del casco histórico, el mismo circuito peatonal que conecta la Ermita de Barranco, el Parque Municipal, la Bajada de Baños y la Plazuela Chabuca Granda.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Sin desviarte mucho', texto: 'El MAC Lima está en Barranco y se puede sumar al paseo sin abandonar el circuito histórico.' },
              { titulo: 'A pie', texto: 'Lo más práctico es moverse caminando entre el puente y los espacios culturales del barrio.' },
              { titulo: 'Dentro de una ruta mayor', texto: 'Combínalo con una visita a otro museo del entorno para aprovechar la salida.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las referencias de tiempo a pie son orientativas. <strong>Confirma la ubicación y la distancia</strong> en los canales oficiales del museo antes de ir.'
          }
        ]
      },
      {
        id: 'programacion',
        h2: 'Exposiciones temporales: consulta antes de ir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Esta es la advertencia principal del MAC Lima: las exposiciones <strong>cambian por temporada</strong>. Lo que alguien vio hace unos meses puede no estar en sala cuando tú llegues. Por eso, antes de ir, consulta la programación vigente en el museo y ajusta tus expectativas a lo que esté abierto.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Revisa la programación', texto: 'Comprueba qué exposiciones están en cartel durante tus fechas.' },
              { titulo: 'Confirma el horario', texto: 'Verifica los días y horas de apertura en los canales oficiales.' },
              { titulo: 'Comprueba los precios', texto: 'Consulta las tarifas vigentes y si hay descuentos.' },
              { titulo: 'Pregunta por el montaje', texto: 'Si hay cambio de muestra, algunas salas pueden estar cerradas.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Ten en cuenta que las salas pueden estar en cambio de montaje entre exposiciones, algo normal en este tipo de museos. Si ese es el caso, es probable que solo una parte del espacio esté abierta, así que ajusta tu visita a lo que esté disponible.'
          }
        ]
      },
      {
        id: 'ruta',
        h2: 'Cómo encajarlo en la visita al puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El MAC Lima encaja bien como una parada más dentro de una <strong>ruta de arte y museos</strong> por Barranco. Puedes empezar en el puente, seguir por las calles del casco histórico y reservar un bloque para el museo, alternando espacios al aire libre y espacios de interior.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Aspecto', 'Recomendación orientativa'],
            filas: [
              ['Tiempo', 'Ajusta la visita a la exposición en cartel; puede ser más corta que la de un museo tradicional.'],
              ['Mejor momento', 'Antes de cerrar, para terminar con el paseo por el barrio.'],
              ['Cómo combinarlo', 'Con otro museo o espacio cultural del entorno en la misma salida.'],
              ['Qué verificar', 'Programación, horarios y precios en los canales oficiales.']
            ]
          },
          {
            tipo: 'aviso',
            html: '<strong>Confirma horarios y precios vigentes</strong> antes de ir: dependen de la temporada y del calendario de exposiciones.'
          }
        ]
      },
      {
        id: 'arte-contemporaneo-sin-experiencia',
        h2: 'Cómo disfrutar el arte contemporáneo sin experiencia previa',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si nunca has visitado un museo de arte contemporáneo, el MAC Lima no debería intimidarte. Aquí no hay que «descifrar» cada obra: la propuesta invita a mirar, preguntar y construir tu propia lectura. Piensa en el museo como una conversación con el presente, no como un examen sobre historia del arte.'
          },
          {
            tipo: 'lista',
            items: [
              'Empieza por los textos de sala: suelen explicar la idea de cada muestra.',
              'Dedica tiempo a una o dos obras que te llamen la atención en lugar de correr por todas.',
              'Pregunta al personal del museo por el sentido de la exposición en curso.',
              'Aprovecha las actividades educativas o visitas guiadas si están disponibles.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Un buen truco es entrar sin expectativas de encontrar un relato cerrado. En el arte contemporáneo importa más lo que la obra te hace pensar que si la «entiendes» a la primera, así que date permiso para salir con más preguntas que respuestas.'
          }
        ]
      },
      {
        id: 'entorno-cultural',
        h2: 'El MAC Lima dentro del circuito cultural de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El museo es una pieza más del Barranco cultural, junto con el <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a>, los <a href="/murales-street-art-barranco/">murales y el street art</a> del casco histórico y los espacios de arte y artesanía del barrio. Verlos en una misma salida permite comparar propuestas muy distintas.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Arte actual', texto: 'El MAC Lima aporta la mirada contemporánea al recorrido cultural del barrio.' },
              { titulo: 'Arte con historia', texto: 'El Museo Pedro de Osma cubre el arte peruano virreinal y republicano.' },
              { titulo: 'Arte en la calle', texto: 'Los murales del casco histórico completan el panorama con obra al aire libre.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'La programación y el calendario de exposiciones son <strong>datos variables</strong>. Confirma qué está en cartel, los horarios y las tarifas en los canales oficiales antes de organizar tu ruta.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué puedo ver en el MAC Lima?',
        a: 'Al ser un museo de arte contemporáneo, lo habitual son exposiciones temporales que cambian a lo largo del año, además de posibles actividades educativas.'
      },
      {
        q: '¿Las exposiciones son siempre las mismas?',
        a: 'No. Cambian por temporada, así que conviene consultar la programación vigente antes de ir.'
      },
      {
        q: '¿Está lejos del Puente de los Suspiros?',
        a: 'Está en Barranco y se integra al circuito histórico del barrio. Las referencias de tiempo a pie son orientativas; confírmalas antes de ir.'
      },
      {
        q: '¿El MAC Lima tiene colección permanente?',
        a: 'Al ser un museo de arte contemporáneo, lo habitual es que su oferta se base en exposiciones temporales, que cambian a lo largo del año.'
      },
      {
        q: '¿Es adecuado para quien no conoce el arte contemporáneo?',
        a: 'Sí. Conviene entrar sin la idea de «entender» cada pieza y aprovechar los textos de sala, las visitas guiadas y las actividades educativas.'
      },
      {
        q: '¿Qué pasa si hay una exposición en montaje?',
        a: 'Es posible que algunas salas estén cerradas entre muestras. Consulta la programación vigente antes de ir y ajusta tu visita a lo que esté disponible.'
      }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco: atractivos turísticos', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Peru.travel: portal oficial de turismo del Perú', href: 'https://www.peru.travel/es' },
      { titulo: 'MINCETUR', href: 'https://www.gob.pe/mincetur' }
    ],
    relacionadas: ['museo-pedro-de-osma', 'murales-street-art-barranco', 'ruta-arte-y-museos', 'dedalo-arte-artesania', 'barranco-medio-dia'],
    tipo: 'atraccion'
  },
  {
    slug: 'dedalo-arte-artesania',
    grupo: 'D',
    prioridad: 'P2',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Dédalo Barranco: arte, diseño y artesanía en Lima, Perú',
    descripcion: 'Dédalo, espacio de arte y artesanía en Barranco, Lima: qué tipo de piezas encontrar, cómo combinarlo con el paseo por el casco histórico y qué confirmar.',
    h1: 'Dédalo: arte y artesanía en Barranco',
    entradilla: 'Dédalo es uno de los espacios de arte y artesanía más citados de Barranco y parte del carácter bohemio y de diseño que define al barrio. En sus ambientes suele encontrarse artesanía, diseño y arte popular, un buen lugar para llevar un recuerdo con sello local. Está dentro del casco histórico, así que encaja con naturalidad en el mismo paseo que el puente, la Ermita y el Parque Municipal.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'que-es',
        h2: 'Dédalo, un referente del Barranco bohemio',
        bloques: [
          {
            tipo: 'parrafo',
            html: '<strong>Dédalo</strong> es un espacio de arte y artesanía del distrito y uno de los nombres que mejor resume el carácter <em>bohemio y de diseño</em> de Barranco. El barrio fue balneario de verano de Lima en el siglo XIX y luego se convirtió en refugio de artistas y escritores, una historia que se percibe en sus casonas, sus calles y sus locales.'
          },
          {
            tipo: 'parrafo',
            html: 'Visitar Dédalo no es una parada de museo, sino una forma de <strong>ver y tocar el diseño local</strong>: piezas pensadas para llevar a casa y para entender qué se produce hoy en el país.'
          },
          {
            tipo: 'parrafo',
            html: 'Si te interesa el diseño, un espacio así permite ver cómo conviven lo hecho a mano y lo producido en serie, y cómo el barrio ha convertido esa mezcla en una seña de identidad. Es una parada de arte útil para entender el Barranco creativo más allá del puente.'
          }
        ]
      },
      {
        id: 'que-ver',
        h2: 'Qué tipo de piezas y objetos encontrar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Lo habitual en un espacio como este es encontrar <strong>artesanía, diseño y arte popular</strong>, con objetos que combinan técnicas tradicionales y propuestas contemporáneas. No conviene ir buscando una marca o un precio concretos: el catálogo cambia y depende de los artesanos y talleres que expongan en cada momento.'
          },
          {
            tipo: 'lista',
            items: [
              'Piezas de artesanía y arte popular de distintas regiones del país.',
              'Objetos de diseño contemporáneo con sello local.',
              'Artículos pequeños, fáciles de llevar como recuerdo.',
              'Trabajos de temporada, que pueden variar según la fecha de tu visita.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'El catálogo rota, así que lo que veas hoy puede no estar mañana. Eso es parte del encanto: cada visita ofrece una selección distinta de artesanía y diseño local.'
          },
          {
            tipo: 'aviso',
            html: 'No damos nombres de marcas, autores ni precios porque cambian con frecuencia. <strong>Confirma la oferta actual</strong> en el propio espacio o en sus canales oficiales.'
          }
        ]
      },
      {
        id: 'como-combinarlo',
        h2: 'Cómo combinarlo con el paseo por el casco histórico',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Dédalo se integra con facilidad en un recorrido a pie por el <strong>casco histórico</strong>. Puedes empezar en el Puente de los Suspiros y seguir el eje peatonal que une la Ermita de Barranco, el Parque Municipal, la Bajada de Baños y la Plazuela Chabuca Granda, con una parada de compras y arte en medio.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Como parada breve', texto: 'Es una visita corta que se intercala sin romper el ritmo del paseo.' },
              { titulo: 'Para llevar un recuerdo', texto: 'Buena opción si quieres un objeto local con valor de diseño o artesanía.' },
              { titulo: 'Con calma', texto: 'Dedica unos minutos a mirar con atención: el valor está en los detalles.' }
            ]
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza en el puente', texto: 'Arranca en el Puente de los Suspiros y camina hacia el interior.' },
              { titulo: 'Recorre el circuito', texto: 'Pasa por la Ermita, el Parque Municipal y las calles del casco histórico.' },
              { titulo: 'Haz la parada de arte', texto: 'Entra en Dédalo para ver artesanía, diseño y arte popular.' },
              { titulo: 'Continúa el paseo', texto: 'Sigue hacia la Bajada de Baños o el malecón, si te queda tiempo.' }
            ]
          }
        ]
      },
      {
        id: 'antes-de-ir',
        h2: 'Antes de ir: horarios y atención',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un recordatorio útil: los horarios de este tipo de espacios <strong>pueden variar</strong> según la temporada y el día. Antes de ir, revisa los canales oficiales o pregunta en el propio local para no encontrarlo cerrado.'
          },
          {
            tipo: 'lista',
            items: [
              'Confirma el horario de atención vigente antes de tu visita.',
              'Ten en cuenta que los días festivos pueden cambiar el funcionamiento.',
              'Lleva efectivo y tarjeta, porque la aceptación de medios de pago varía.',
              'Si buscas algo concreto, pregunta antes de desplazarte.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Como en cualquier local del barrio, la disponibilidad de productos cambia con el tiempo. Si vas buscando algo en particular, pregunta con antelación o vuelve en otro momento para no llevarte una decepción.'
          },
          {
            tipo: 'aviso',
            html: 'La información de esta guía es orientativa. <strong>Confirma horarios vigentes</strong> antes de ir.'
          }
        ]
      },
      {
        id: 'arte-popular-peruano',
        h2: 'Qué se entiende por arte popular peruano',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Perú tiene una larga tradición de <strong>arte popular</strong> y artesanía, con técnicas que se transmiten de generación en generación y que hoy conviven con propuestas de diseño actuales. Un espacio como Dédalo es una buena forma de acercarse a esa producción sin recorrer todo el país: en un mismo lugar puedes ver cómo se combinan lo tradicional y lo contemporáneo.'
          },
          {
            tipo: 'lista',
            items: [
              'Piezas hechas a mano, con variaciones propias de cada taller.',
              'Materiales y técnicas locales reinterpretados en clave de diseño.',
              'Objetos pensados tanto para el uso diario como para el recuerdo.',
              'Selecciones que cambian según los artesanos y talleres presentes.'
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Más que buscar una pieza concreta, la visita invita a valorar el trabajo detrás de cada objeto. Si te interesa saber de dónde viene una técnica o un material, pregunta en el propio espacio: es la mejor fuente para entender qué tienes delante.'
          }
        ]
      },
      {
        id: 'comprar-recuerdo-local',
        h2: 'Comprar un recuerdo local con criterio',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Define qué buscas', texto: 'Piensa antes si quieres un objeto decorativo, algo útil o un regalo pequeño y fácil de transportar.' },
              { titulo: 'Pregunta por el origen', texto: 'Si te interesa la artesanía, pregunta por el taller o la técnica detrás de la pieza.' },
              { titulo: 'Comprueba el medio de pago', texto: 'Confirma si aceptan tarjeta o si conviene llevar efectivo antes de decidir la compra.' },
              { titulo: 'Piensa en el equipaje', texto: 'Si viajas en avión, ten en cuenta el tamaño y el peso del objeto antes de llevártelo.' }
            ]
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Recuerdo útil', texto: 'Un objeto de diseño local acompaña mejor el día a día que un recuerdo genérico.' },
              { titulo: 'Regalo con historia', texto: 'Una pieza de artesanía cuenta de dónde viene y cómo se hizo.' },
              { titulo: 'Compra informada', texto: 'Preguntar por materiales y origen ayuda a valorar lo que compras.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'La oferta, los precios y los horarios de atención son <strong>datos variables</strong>. Confirma la disponibilidad actual en el propio espacio antes de desplazarte con una idea fija.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué es Dédalo en Barranco?',
        a: 'Es un espacio de arte y artesanía del barrio, referente del carácter bohemio y de diseño de Barranco.'
      },
      {
        q: '¿Qué tipo de objetos venden?',
        a: 'Suele encontrarse artesanía, diseño y arte popular. La oferta cambia, así que conviene confirmarla en el propio espacio.'
      },
      {
        q: '¿Se puede visitar durante el paseo por el puente?',
        a: 'Sí. Está dentro del casco histórico, así que se integra bien en el recorrido a pie desde el Puente de los Suspiros.'
      },
      {
        q: '¿Los horarios son fijos?',
        a: 'No necesariamente. Confirma los horarios de atención antes de ir, porque pueden variar según temporada y festivos.'
      },
      {
        q: '¿Dédalo es un museo?',
        a: 'No. Es un espacio de arte y artesanía del barrio, con piezas de artesanía, diseño y arte popular que puedes ver y comprar.'
      },
      {
        q: '¿Puedo pagar con tarjeta?',
        a: 'La aceptación de medios de pago puede variar. Conviene confirmarlo en el propio local antes de decidir la compra.'
      },
      {
        q: '¿Los objetos son siempre los mismos?',
        a: 'No. El catálogo rota y puede cambiar según los artesanos y talleres que expongan en cada momento, así que cada visita ofrece una selección distinta.'
      }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco: atractivos turísticos', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Peru.travel: portal oficial de turismo del Perú', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['murales-street-art-barranco', 'museo-pedro-de-osma', 'cafeterias-y-desayunos', 'ruta-arte-y-museos', 'barranco-dia-completo'],
    tipo: 'atraccion'
  },
  {
    slug: 'murales-street-art-barranco',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Murales y street art en Barranco: ruta a pie | Lima',
    descripcion: 'Ruta a pie por los murales y el street art de Barranco, Lima: criterios de observación, consejos de fotografía y por qué las obras cambian con el tiempo.',
    h1: 'Murales y street art en Barranco: ruta a pie',
    entradilla: 'Barranco es conocido por su ambiente bohemio y por sus muros intervenidos con arte urbano, que han convertido varias calles del casco histórico en una galería al aire libre. No existe un recorrido oficial fijo y las obras cambian con el tiempo, así que esta guía propone una ruta a pie flexible que parte del Puente de los Suspiros. La idea es caminar con atención, mirar hacia arriba y respetar siempre las fachadas y las viviendas.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-hero.jpg',
    imagenAlt: 'Puente de los Suspiros de madera en Barranco, punto de partida de la ruta de murales y arte urbano.',
    secciones: [
      {
        id: 'por-que',
        h2: 'Por qué Barranco es un barrio de arte urbano',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco fue <strong>balneario de verano de Lima en el siglo XIX</strong> y después se convirtió en barrio bohemio de artistas y escritores. Esa identidad se mantiene hoy en sus casonas, en sus calles y en los <em>muros intervenidos</em> que se encuentran al caminar. El arte urbano se ha vuelto parte del paisaje del casco histórico.'
          },
          {
            tipo: 'parrafo',
            html: 'Conviene entenderlo como algo vivo: los murales <strong>cambian con el tiempo</strong>. Lo que un vecino pintó hace meses puede haber sido reemplazado, así que la ruta no promete una pieza concreta, sino un recorrido con muchas probabilidades de encontrar arte en las paredes.'
          },
          {
            tipo: 'lista',
            items: [
              'El barrio tiene tradición bohemia y artística desde hace décadas.',
              'Los muros del casco histórico se usan como soporte de arte urbano.',
              'Las obras son efímeras: aparecen, se cubren y se renuevan.',
              'No hay un recorrido oficial fijo que garantice una pieza determinada.'
            ]
          }
        ]
      },
      {
        id: 'ruta',
        h2: 'Ruta a pie flexible desde el puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La propuesta es sencilla: empezar en el <strong>Puente de los Suspiros</strong>, la pasarela peatonal de madera sobre la quebrada de la Bajada de Baños, y dejarse llevar por las calles del casco histórico, mirando fachadas, esquinas y medianeras. El circuito histórico conecta el puente con la Ermita de Barranco, el Parque Municipal, la Bajada de Baños y la Plazuela Chabuca Granda.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Sal del puente', texto: 'Cruza el Puente de los Suspiros y toma la primera calle del casco histórico.' },
              { titulo: 'Camina sin prisa', texto: 'Recorre las calles laterales y las fachadas del barrio, mirando hacia arriba.' },
              { titulo: 'Enlaza con el circuito', texto: 'Pasa junto a la Ermita, el Parque Municipal y la Bajada de Baños.' },
              { titulo: 'Cierra en la plazuela', texto: 'Termina en la Plazuela Chabuca Granda y decide si sigues hacia el malecón.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'No hay un <strong>recorrido oficial fijo</strong>: esta ruta es una sugerencia. Ajusta el camino según lo que veas y no esperes encontrar una obra concreta.'
          }
        ]
      },
      {
        id: 'criterios',
        h2: 'Criterios de observación y fotografía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para disfrutar del arte urbano conviene caminar <strong>despacio y con la mirada arriba</strong>. Los murales no siempre están a la altura de los ojos: aparecen en paredes altas, en rejas, en puertas y en muros laterales. La luz del día, y sobre todo la luz de la tarde, ayuda a que los colores se vean mejor.'
          },
          { tipo: 'subtitulo', texto: 'Consejos de fotografía' },
          {
            tipo: 'lista',
            items: [
              'Fotografía con luz natural; la tarde suele dar tonos más cálidos.',
              'Busca ángulos de frente para no deformar el mural.',
              'Evita el flash: aplana el color y molesta a los vecinos.',
              'Si aparece una persona en la escena, pide permiso antes de disparar.'
            ]
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Mejor momento', texto: 'La luz de la tarde y de la hora dorada realza los colores de los murales.' },
              { titulo: 'Duración', texto: 'Una hora de paseo tranquilo basta para cubrir varias calles del casco histórico.' },
              { titulo: 'Calzado', texto: 'Lleva calzado cómodo: hay pendientes, escalones y calles irregulares.' }
            ]
          }
        ]
      },
      {
        id: 'respeto',
        h2: 'Respeto por las fachadas y las viviendas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El arte urbano convive con <strong>viviendas y negocios reales</strong>. Es importante no tocar las paredes, no rayar ni pegar nada, y no bloquear puertas o accesos para conseguir una foto. Recuerda que estás en un barrio con vecinos, no solo en una galería.'
          },
          {
            tipo: 'lista',
            items: [
              'No toques ni dañes las paredes ni las obras.',
              'No bloquees puertas, garajes ni pasos peatonales.',
              'Modera el volumen y respeta el descanso de los vecinos.',
              'No entres en propiedades privadas para fotografiar un mural.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las obras son <strong>efímeras</strong>: pueden desaparecer o cambiar sin aviso. Disfruta del recorrido, no de una lista cerrada de piezas.'
          }
        ]
      },
      {
        id: 'etiqueta-y-seguridad',
        h2: 'Etiqueta y seguridad al recorrer los murales',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Recorrer el arte urbano de Barranco es caminar por un barrio con vida propia. Además de respetar las fachadas, conviene prestar atención a la seguridad: hay calles estrechas, pendientes y tránsito ocasional. Mirar un mural mientras caminas es fácil, pero conviene detenerse para apreciarlo en lugar de hacerlo en movimiento.'
          },
          {
            tipo: 'lista',
            items: [
              'Detente para mirar o fotografiar; no lo hagas mientras cruzas o caminas por la calzada.',
              'Mira por dónde pisas: hay escalones, veredas irregulares y pendientes.',
              'Guarda el teléfono o la cámara en los tramos con más gente o tránsito.',
              'Evita el paso si una calle está ocupada por obras o vehículos.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tramos con <strong>pendiente y escalones</strong>, como el entorno de la Bajada de Baños, requieren más atención. Usa calzado con agarre y camina con cuidado, sobre todo si hay garúa.'
          }
        ]
      },
      {
        id: 'combinar-la-ruta-de-murales',
        h2: 'Cómo combinar la ruta de murales con otros planes',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La ruta de murales no tiene que ser una actividad aislada: se integra bien con el resto del paseo por Barranco. Puedes enlazarla con una visita al <a href="/museo-pedro-de-osma/">Museo Pedro de Osma</a>, con una parada en los espacios de <a href="/dedalo-arte-artesania/">arte y artesanía</a> del barrio o con el descenso hacia el borde costero.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Con museos', texto: 'Combina el paseo al aire libre con una parada de interior en un museo del entorno.' },
              { titulo: 'Con el atardecer', texto: 'Cierra la ruta cerca del malecón para aprovechar la luz de la tarde.' },
              { titulo: 'Con una ruta temática', texto: 'Súmala a una salida de arte y museos que recorra varios espacios del barrio.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si dispones de poco tiempo, basta con recorrer las calles más cercanas al puente. Si tienes más horas, amplía el recorrido hacia el borde costero y termina viendo cómo cambia la luz sobre los muros.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Existe un recorrido oficial de murales en Barranco?',
        a: 'No hay un recorrido oficial fijo. Lo que existe es un barrio con arte urbano en sus calles, que se recorre a pie con flexibilidad.'
      },
      {
        q: '¿Voy a encontrar un mural concreto que vi en una foto?',
        a: 'No está garantizado. Las obras son efímeras y cambian con el tiempo, por lo que pueden haber sido cubiertas o reemplazadas.'
      },
      {
        q: '¿Cuánto dura la ruta a pie?',
        a: 'Una hora de paseo tranquilo permite recorrer varias calles del casco histórico desde el puente.'
      },
      {
        q: '¿A qué hora conviene ir para fotografiar?',
        a: 'La luz natural de la tarde realza los colores. Evita el flash y pide permiso si aparece una persona en la escena.'
      },
      {
        q: '¿Es seguro recorrer los murales a pie?',
        a: 'Sí, siempre que camines con atención: hay pendientes, escalones y tránsito ocasional. Detente para mirar y usa calzado con agarre.'
      },
      {
        q: '¿Puedo combinar la ruta con una visita a un museo?',
        a: 'Sí. Se integra bien con el Museo Pedro de Osma y con los espacios de arte y artesanía del barrio.'
      },
      {
        q: '¿Cuánto tiempo necesito para la ruta?',
        a: 'Con poco tiempo bastan las calles cercanas al puente; con más horas puedes ampliar el recorrido hacia el borde costero.'
      }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco: atractivos turísticos', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Municipalidad de Barranco', href: 'https://www.gob.pe/munibarranco' },
      { titulo: 'Peru.travel: portal oficial de turismo del Perú', href: 'https://www.peru.travel/es' },
      { titulo: 'Wikidata: Puente de los Suspiros', href: 'https://www.wikidata.org/wiki/Q42846429' }
    ],
    relacionadas: ['museo-pedro-de-osma', 'dedalo-arte-artesania', 'que-hacer-en-barranco-con-garua', 'ruta-arte-y-museos', 'malecon-de-barranco'],
    tipo: 'guia'
  },
  {
    slug: 'malecon-de-barranco',
    grupo: 'D',
    prioridad: 'P1',
    grupoTitulo: 'Lugares del entorno',
    titulo: 'Malecón de Barranco y Costa Verde en Lima: guía práctica',
    descripcion: 'Guía del Malecón de Barranco y la Costa Verde en Lima: cómo bajar desde el puente por la Bajada de Baños, qué se ve al atardecer y qué precauciones tomar.',
    h1: 'Malecón de Barranco y la Costa Verde',
    entradilla: 'El Malecón de Barranco es la franja del borde costero del distrito y el punto donde el barrio se asoma a los acantilados y a la Costa Verde, la franja litoral de Lima con su circuito de playas y vías de borde mar. Desde el Puente de los Suspiros se llega descendiendo por la Bajada de Baños o por las vías de acceso del sector. Al atardecer, sobre todo en verano, el horizonte ofrece una vista muy buscada.',
    actualizado: '2026-11-02',
    imagen: '/images/bajada-de-banos.jpg',
    imagenAlt: 'Escalones de la Bajada de Baños en Barranco, sendero histórico que desciende hacia el borde costero.',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es el Malecón de Barranco y cómo se conecta con la Costa Verde',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>Costa Verde</strong> es la franja costera de Lima, con acantilados, un circuito de playas y vías de borde mar. El malecón de Barranco es la parte del distrito que mira a esa costa: un borde elevado desde el que se ve el mar y, más abajo, la circulación de la vía costera.'
          },
          {
            tipo: 'parrafo',
            html: 'El barrio, que fue <em>balneario de verano</em> en el siglo XIX, siempre ha tenido esta relación con el mar. Hoy el malecón es un paseo más, con vistas abiertas y una conexión clara con el circuito histórico del casco.'
          },
          {
            tipo: 'lista',
            items: [
              'Vistas al océano y a los acantilados de la Costa Verde.',
              'Circulación vehicular en las vías de borde mar.',
              'Acceso al sector costero desde el casco histórico de Barranco.',
              'Un paseo a pie que se combina con el circuito del puente.'
            ]
          }
        ]
      },
      {
        id: 'como-llegar',
        h2: 'Cómo llegar desde el Puente de los Suspiros',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El descenso clásico es por la <strong>Bajada de Baños</strong>, el sendero histórico de la quebrada que baja hacia el sector costero. Parte muy cerca del Puente de los Suspiros, la pasarela peatonal de madera situada sobre esa misma quebrada, en Jr. Batallón 271, Barranco.'
          },
          {
            tipo: 'aviso',
            html: 'La Bajada de Baños tiene <strong>pendiente y escalones</strong> y puede resbalar con la garúa. Baja con calma, usa calzado con agarre y evita el descenso si el piso está mojado.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Por la Bajada de Baños', texto: 'El sendero peatonal histórico que desciende por la quebrada hacia el borde costero.' },
              { titulo: 'Por las vías de acceso', texto: 'Existen vías vehiculares hacia el sector de la Costa Verde; respeta la señalización y los límites de velocidad.' },
              { titulo: 'A pie desde el puente', texto: 'El puente está a dos cuadras del Parque Municipal (ficha de MINCETUR), dentro del mismo circuito peatonal.' }
            ]
          }
        ]
      },
      {
        id: 'atardecer',
        h2: 'Qué se ve al atardecer',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El atardecer es el momento más buscado en el borde costero. En <strong>verano</strong> (diciembre a abril) los cielos suelen estar más despejados y el horizonte se ve con mayor claridad; durante la <em>garúa</em> (mayo a octubre) hay más humedad, cielo cubierto y llovizna ligera, y la visibilidad puede ser menor.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Época', 'Qué esperar'],
            filas: [
              ['Verano (diciembre–abril)', 'Cielos más despejados y mejores condiciones para ver el atardecer.'],
              ['Garúa (mayo–octubre)', 'Humedad, cielo cubierto y llovizna ligera; visibilidad variable.'],
              ['Última hora', 'Luz cálida sobre el mar y los acantilados; lleva una prenda de abrigo.'],
              ['Vuelta', 'Sube con luz: la Bajada de Baños es más segura de día.']
            ]
          },
          {
            tipo: 'lista',
            items: [
              'Llega con margen para no bajar de noche por los escalones.',
              'Lleva una capa de abrigo: en el borde costero corre viento.',
              'Comprueba el estado del cielo antes de salir.',
              'Evita transitar por las vías vehiculares de la Costa Verde.'
            ]
          }
        ]
      },
      {
        id: 'precauciones',
        h2: 'Precauciones en el borde costero',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El borde costero no es un parque cerrado: hay <strong>tránsito vehicular</strong> y condiciones que cambian con el clima y la marea. Camina solo por los senderos peatonales, respeta la señalización y no cruces las vías de la Costa Verde, donde circulan vehículos a velocidad.'
          },
          {
            tipo: 'lista',
            items: [
              'Usa únicamente los senderos y pasos peatonales.',
              'Respeta la señalización y las indicaciones del personal.',
              'No desciendas por zonas sin acceso ni cruces la vía rápida.',
              'Si vas con niños, llévalos de la mano en los tramos con pendiente.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las condiciones del borde costero <strong>cambian</strong> según el clima y la temporada. <strong>Confirma el estado de los accesos</strong> antes de bajar y no te arriesgues en superficies mojadas.'
          }
        ]
      },
      {
        id: 'preparar-la-salida',
        h2: 'Cómo preparar la salida al malecón',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El malecón está en el borde costero, así que conviene salir preparado. El viento y la humedad son habituales, y la diferencia de temperatura respecto al interior del barrio se nota. Una capa de abrigo, calzado cómodo y algo de agua hacen que el paseo sea mucho más agradable, sobre todo si piensas quedarte al atardecer.'
          },
          {
            tipo: 'lista',
            items: [
              'Lleva una prenda de abrigo: en el borde costero corre viento.',
              'Usa calzado con agarre para los tramos con pendiente y escalones.',
              'Lleva agua y protección solar si vas a estar un rato al sol.',
              'Comprueba el estado del cielo antes de salir, sobre todo en temporada de garúa.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los <strong>horarios y accesos</strong> del sector costero pueden variar según la temporada y las condiciones del clima. Verifica el estado de la bajada antes de descender.'
          }
        ]
      },
      {
        id: 'moverse-por-costa-verde',
        h2: 'Moverse por la Costa Verde: opciones y límites',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La Costa Verde es una franja de circulación y de borde mar, no un parque cerrado. Por eso, moverse por ella exige respetar la señalización y no cruzar las vías rápidas. La forma más segura de disfrutar del malecón es hacerlo a pie por los senderos peatonales y usar los accesos habilitados del sector.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'A pie', texto: 'El descenso por la Bajada de Baños permite llegar al borde costero caminando.' },
              { titulo: 'Vías de acceso', texto: 'Existen vías vehiculares hacia la Costa Verde; respeta los límites y la señalización.' },
              { titulo: 'Senderos peatonales', texto: 'Limítate a los pasos habilitados y evita cruzar las vías de circulación.' }
            ]
          },
          {
            tipo: 'parrafo',
            html: 'Si vas en coche, ten en cuenta que el tránsito de la zona es intenso en horas punta y que el aparcamiento puede ser limitado. En muchos casos resulta más cómodo dejar el vehículo en el casco histórico y bajar a pie hasta el borde costero.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Cómo se baja al malecón desde el Puente de los Suspiros?',
        a: 'Lo habitual es descender por la Bajada de Baños, el sendero histórico de la quebrada, o usar las vías de acceso del sector de la Costa Verde.'
      },
      {
        q: '¿Qué es la Costa Verde?',
        a: 'Es la franja costera de Lima, con acantilados, un circuito de playas y vías de borde mar.'
      },
      {
        q: '¿Cuándo se ve mejor el atardecer?',
        a: 'En verano, de diciembre a abril, los cielos suelen estar más despejados. Durante la garúa la visibilidad es más variable.'
      },
      {
        q: '¿Hay riesgos en el borde costero?',
        a: 'Sí. Hay tránsito vehicular y la Bajada de Baños tiene pendiente y escalones que pueden resbalar con la garúa. Respeta la señalización y los senderos.'
      },
      {
        q: '¿Qué llevo para bajar al malecón?',
        a: 'Una prenda de abrigo por el viento, calzado con agarre para los escalones y agua. Conviene comprobar el estado del cielo antes de salir.'
      },
      {
        q: '¿Se puede llegar en coche a la Costa Verde?',
        a: 'Existen vías vehiculares de acceso, pero hay tránsito y aparcamiento limitado. Muchas veces es más cómodo dejar el auto en el casco histórico y bajar a pie.'
      },
      {
        q: '¿Es seguro cruzar las vías de la Costa Verde?',
        a: 'No conviene cruzar las vías rápidas. Usa solo los senderos y pasos peatonales habilitados y respeta la señalización.'
      }
    ],
    fuentes: [
      { titulo: 'Municipalidad de Barranco: atractivos turísticos', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Puente de los Suspiros (Bridge of Sighs)', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'PROMPERÚ: Puente de los Suspiros, Barranco', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Peru.travel: portal oficial de turismo del Perú', href: 'https://www.peru.travel/es' },
      { titulo: 'MINCETUR: ficha de inventario de recursos turísticos', href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585' }
    ],
    relacionadas: ['bajada-de-banos', 'fotos-y-atardecer', 'atardecer-y-cena', 'mirador-catalina-recavarren', 'barranco-dia-completo'],
    tipo: 'atraccion'
  }
];
