import type { GuiaPage } from './types';

export const transporte: GuiaPage[] = [
  {
    slug: 'como-llegar-desde-miraflores',
    grupo: 'C',
    prioridad: 'P0',
    grupoTitulo: 'Cómo llegar',
    titulo: 'Puente de los Suspiros en Barranco: cómo llegar desde Miraflores',
    descripcion:
      'Compara cómo llegar al Puente de los Suspiros desde Miraflores a pie por el malecón, en taxi, en bus o en bicicleta, y elige la mejor opción según el tráfico.',
    h1: 'Cómo llegar al Puente de los Suspiros desde Miraflores',
    entradilla:
      'Si te alojas en Miraflores, tienes suerte: Barranco limita al norte con Miraflores, así que el Puente de los Suspiros queda muy cerca del límite entre ambos distritos. Puedes ir a pie bordeando el malecón cuando tu punto de partida está cerca del litoral, tomar un taxi o movilidad por aplicación, usar el Metropolitano como transporte público o animarte con la bicicleta. La clave está en bajar cerca del casco histórico y caminar el último tramo.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-suspiros-hero.jpg',
    imagenAlt:
      'Pasarela peatonal de madera del Puente de los Suspiros sobre la quebrada de la Bajada de Baños, en Barranco',
    secciones: [
      {
        id: 'dos-distritos-vecinos',
        h2: 'Miraflores y Barranco, dos distritos vecinos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Barranco y Miraflores son distritos contiguos: Barranco limita al norte con Miraflores, de modo que la distancia entre el centro de Miraflores y el Puente de los Suspiros puede recorrerse en un trayecto corto, muy distinto al que separa el puente del Centro de Lima. Cuanto más cerca esté tu punto de partida del límite entre ambos distritos, más sencillo y económico resulta llegar a pie por el borde costero. El puente está a dos cuadras del Parque Municipal de Barranco, dentro del núcleo histórico y peatonal del distrito, así que el último tramo siempre se hace caminando.'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>A pie por el malecón:</strong> la mejor opción cuando tu alojamiento está cerca del litoral y del límite entre distritos.',
              '<strong>Movilidad por aplicación:</strong> la ruta más directa si llevas equipaje, vas con niños o quieres evitar caminatas largas.',
              '<strong>Metropolitano:</strong> transporte público estructurado, con estaciones próximas al circuito histórico de Barranco.',
              '<strong>Bicicleta:</strong> ideal de día y con buen clima, siempre que uses ciclovías y respetes al peatón.'
            ]
          },
          {
            tipo: 'aviso',
            html: '<strong>Recuerda:</strong> las líneas, los paraderos y las tarifas del Metropolitano cambian con el tiempo. <em>Confirma líneas, paraderos y tarifas vigentes con la ATU</em> antes de viajar.'
          }
        ]
      },
      {
        id: 'a-pie-por-el-malecon',
        h2: 'A pie por el malecón y el borde costero',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cuando el punto de partida está cerca del límite entre distritos, caminar es la forma más agradable de llegar. El borde costero y el malecón ofrecen un recorrido bastante continuo con vistas al mar, y permiten entrar a Barranco por sus calles históricas. Calcula con holgura: es un paseo, no una carrera, y conviene hacerlo de día para disfrutar de miradores y paradas. Si hay garúa, lleva una prenda ligera y calzado con buen agarre.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Orienta tu partida',
                texto: 'Ubícate en el mapa: si tu hotel está hacia el litoral, el malecón será tu referencia principal.'
              },
              {
                titulo: 'Sigue el borde costero',
                texto: 'Avanza por el malecón en dirección a Barranco hasta acercarte al límite entre distritos.'
              },
              {
                titulo: 'Entra por el casco histórico',
                texto: 'Al llegar a Barranco, busca el Parque Municipal y orienta tu caminata hacia el circuito peatonal.'
              },
              {
                titulo: 'Cruza la pasarela',
                texto: 'Llegarás a la pasarela de madera sobre la quebrada de la Bajada de Baños, el Puente de los Suspiros.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El tiempo final depende de tu ritmo y de cuánto te detengas en miradores y paradas. Tómalo como un paseo flexible y no como un cálculo exacto.'
          }
        ]
      },
      {
        id: 'taxi-metropolitano-y-bici',
        h2: 'Taxi, movilidad por aplicación, Metropolitano y bicicleta',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si prefieres no caminar, tienes varias alternativas. El taxi y la movilidad por aplicación son lo más directo, aunque el precio y el tiempo varían según el tráfico; pide que te dejen cerca del centro histórico y camina el último tramo en lugar de buscar la misma puerta del puente. El Metropolitano, el sistema de buses de transporte rápido de Lima, cuenta con estaciones próximas al circuito histórico y resulta una opción ordenada para distancias mayores dentro de la ciudad.'
          },
          {
            tipo: 'subtitulo',
            texto: 'Cómo elegir sin complicarte'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>Taxi autorizado o de aplicación:</strong> directo y cómodo; verifica el destino exacto antes de subir.',
              '<strong>Metropolitano:</strong> útil si vienes de otros puntos de Lima; revisa los servicios vigentes antes de salir.',
              '<strong>Bicicleta:</strong> rápida de día; guarda tu bici con candado cerca del circuito peatonal.',
              '<strong>A pie:</strong> gratis y panorámico si tu punto de partida está cerca del litoral.'
            ]
          }
        ]
      },
      {
        id: 'comparativa-de-opciones',
        h2: 'Comparativa de opciones para llegar',
        bloques: [
          {
            tipo: 'tabla',
            encabezados: ['Opción', 'Ventaja principal', 'Cuándo conviene', 'Qué verificar'],
            filas: [
              ['A pie por el malecón', 'Gratis y con vistas al mar', 'Si estás cerca del litoral', 'Tu ubicación exacta y el clima, por la garúa.'],
              ['Taxi o aplicación', 'Traslado puerta a puerta', 'Con equipaje, niños o poco tiempo', 'El tráfico y un punto de bajada cerca del casco histórico.'],
              ['Metropolitano', 'Transporte público estructurado', 'Si vienes de lejos dentro de Lima', 'Líneas, paraderos y tarifas vigentes con la ATU.'],
              ['Bicicleta', 'Rápida y flexible', 'De día y con buen clima', 'Ciclovías y un lugar seguro para dejarla.']
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos en todas estas opciones son orientativos y dependen del tráfico, la hora y el día de la semana.'
          }
        ]
      },
      {
        id: 'ultimo-tramo-a-pie',
        h2: 'Consejo final: bajar cerca y caminar el último tramo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El consejo más repetido por quienes conocen Barranco es simple: no intentes llegar hasta la misma puerta del puente en auto. Alrededor hay calles estrechas del casco histórico con alta circulación peatonal, y el acceso peatonal es la única forma de entrar al circuito. Baja en un punto conocido del distrito, cerca del Parque Municipal, y camina las últimas cuadras con calma.'
          },
          {
            tipo: 'lista',
            items: [
              'Bajada cerca del Parque Municipal y camina hacia el puente.',
              'Evita las horas punta si vas en vehículo.',
              'Si vas de noche, revisa <a href="/visita-de-noche/">la guía de visita nocturna</a> antes de salir.'
            ]
          }
        ]
      },
      {
        id: 'como-volver-a-miraflores',
        h2: 'Cómo volver a Miraflores',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El regreso merece la misma planificación que la ida. Si visitaste el puente al atardecer o de noche, decide de antemano si vuelves a pie o en vehículo, y ten presente que el tramo a pie pierde luz al final del día. Un taxi o la movilidad por aplicación son la salida más directa cuando ya es tarde; si usas el Metropolitano, revisa los servicios vigentes para tu horario.'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>A pie:</strong> cómodo de día, con luz suficiente para orientarte por el malecón.',
              '<strong>Taxi o aplicación:</strong> la opción más directa si sales después del atardecer.',
              '<strong>Metropolitano:</strong> revisa los servicios y horarios vigentes con la ATU antes de volver.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Si vuelves de noche, prioriza tramos iluminados y calles con más gente. La <a href="/visita-de-noche/">guía de visita nocturna</a> te ayuda a planificar el regreso.'
          }
        ]
      },
      {
        id: 'checklist-antes-de-salir-miraflores',
        h2: 'Qué verificar antes de salir de Miraflores',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Sea cual sea el medio que elijas, unos minutos de verificación te ahorran imprevistos en un distrito de calles estrechas y tránsito peatonal.'
          },
          {
            tipo: 'lista',
            items: [
              'Revisa el clima: la garúa cambia por completo la experiencia a pie.',
              'Confirma tu punto de bajada cerca del casco histórico, no junto al puente.',
              'Lleva agua y calzado cómodo para el tramo final.',
              'Si usarás el Metropolitano, confirma líneas, paraderos y tarifas vigentes con la ATU.',
              'Guarda la dirección del puente (Jr. Batallón 271) para orientar a un conductor si hace falta.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los datos de líneas, tarifas y horarios son variables. Confírmalos el mismo día de tu visita antes de salir.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Puedo ir caminando desde Miraflores al Puente de los Suspiros?',
        a: 'Sí, si tu punto de partida está cerca del límite entre distritos o del litoral. Barranco limita al norte con Miraflores, así que el trayecto a pie por el malecón es viable y agradable de día.'
      },
      {
        q: '¿Cuánto se tarda en llegar desde Miraflores?',
        a: 'Depende de tu punto de partida, del medio de transporte y del tráfico. Los tiempos son orientativos; a pie, calcula con holgura porque es un paseo con miradores.'
      },
      {
        q: '¿Cuál es la opción más económica?',
        a: 'Caminar es gratis y, si estás cerca del litoral, también la más bonita. Para distancias mayores, el Metropolitano suele ser una alternativa de bajo costo, siempre que confirmes las tarifas vigentes.'
      },
      {
        q: '¿Dónde me conviene bajarme del taxi?',
        a: 'Cerca del casco histórico de Barranco, a poca distancia del Parque Municipal. El puente está a dos cuadras de ese parque y no tiene estacionamiento propio en su entorno inmediato.'
      },
      {
        q: '¿Se puede ir en bicicleta de Miraflores a Barranco?',
        a: 'Sí, de día y con buen clima. Usa las ciclovías y el borde costero, avanza con precaución por el tramo peatonal y deja la bicicleta con candado cerca del circuito histórico de Barranco.'
      },
      {
        q: '¿Cómo vuelvo a Miraflores de noche?',
        a: 'Lo más directo es un taxi o la movilidad por aplicación. Si prefieres el Metropolitano, revisa los servicios y horarios vigentes con la ATU antes de salir, porque las líneas y los horarios se ajustan con el tiempo.'
      },
      {
        q: '¿Cuánto cuesta un taxi de Miraflores a Barranco?',
        a: 'El precio varía según el tráfico, la hora y la aplicación que uses, así que no hay una tarifa fija. Pide que te dejen cerca del Parque Municipal de Barranco y camina las dos cuadras hasta el puente.'
      }
    ],
    fuentes: [
      {
        titulo: 'Municipalidad de Barranco — Atractivos turísticos',
        href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/'
      },
      {
        titulo: 'MINCETUR — Ficha de inventario del Puente de los Suspiros',
        href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585'
      },
      {
        titulo: 'ATU — Autoridad de Transporte Urbano para Lima y Callao',
        href: 'https://www.gob.pe/atu'
      },
      {
        titulo: 'Wikidata — Puente de los Suspiros',
        href: 'https://www.wikidata.org/wiki/Q42846429'
      }
    ],
    relacionadas: [
      'metropolitano-bulevar-balta',
      'estacionamiento',
      'malecon-de-barranco',
      'barranco-medio-dia'
    ],
    tipo: 'guia'
  },
  {
    slug: 'desde-centro-de-lima',
    grupo: 'C',
    prioridad: 'P1',
    grupoTitulo: 'Cómo llegar',
    titulo: 'Cómo llegar al Puente de los Suspiros desde el Centro de Lima',
    descripcion:
      'Ruta completa desde el Centro de Lima al Puente de los Suspiros: Metropolitano, corredores, taxi y movilidad por aplicación, con tiempos orientativos.',
    h1: 'Cómo llegar al Puente de los Suspiros desde el Centro de Lima',
    entradilla:
      'El Centro de Lima está al norte y a una distancia considerable de Barranco, así que este trayecto pide planificación. El Metropolitano, el sistema de buses de transporte rápido de la ciudad, ofrece una opción estructurada; los corredores complementarios y los buses por categoría completan la oferta de transporte público. También puedes usar taxi o movilidad por aplicación. Los tiempos son orientativos y dependen mucho del tráfico, por lo que conviene evitar las horas punta.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'distancia-y-planificacion',
        h2: 'Una distancia larga que pide planificación',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Centro de Lima y Barranco están en extremos distintos de la ciudad: el Centro queda al norte y Barranco al sur, a una distancia considerable. Por eso, más que buscar la ruta exacta, conviene decidir primero el medio de transporte y después calcular tu tiempo con holgura. La hora del día cambia por completo la experiencia: un mismo trayecto puede sentirse muy distinto según el momento en que lo hagas.'
          },
          {
            tipo: 'lista',
            items: [
              'Planea el viaje con margen: en hora punta, casi cualquier trayecto tarda más.',
              'Si puedes, evita las franjas de mayor congestión.',
              'Lleva agua y calzado cómodo: igual caminarás el último tramo hasta el puente.'
            ]
          }
        ]
      },
      {
        id: 'metropolitano-desde-el-centro',
        h2: 'Metropolitano: la opción más estructurada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Metropolitano es el sistema de buses de transporte rápido (BRT) de Lima y funciona con carriles exclusivos, lo que lo hace más predecible que un bus común cuando la ciudad está congestionada. Cuenta con estaciones próximas al circuito histórico de Barranco, de modo que puedes bajarte cerca y caminar hasta el puente. Antes de viajar, revisa la información vigente con la ATU, porque las líneas y los paraderos se han ajustado con el tiempo.'
          },
          {
            tipo: 'aviso',
            html: 'Las líneas del Metropolitano han cambiado con los años, incluyendo ajustes en los servicios de las líneas B y C. <em>Confirma líneas, paraderos y tarifas vigentes con la ATU</em> antes de salir.'
          }
        ]
      },
      {
        id: 'pasos-del-viaje',
        h2: 'La secuencia general del viaje',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Aunque los detalles cambian según tu punto de partida, la lógica del viaje es siempre la misma. Esta secuencia te ayuda a no perderte en una ciudad grande.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Elige tu punto de partida',
                texto: 'Ubica la estación o el paradero más cercano a donde estás en el Centro de Lima.'
              },
              {
                titulo: 'Verifica el servicio vigente',
                texto: 'Comprueba con la ATU qué líneas y paraderos operan hoy en tu ruta.'
              },
              {
                titulo: 'Ten listo tu medio de pago',
                texto: 'Si usas el Metropolitano, asegúrate de contar con la tarjeta recargable del sistema.'
              },
              {
                titulo: 'Viaja hacia el sur',
                texto: 'Avanza en dirección a Barranco hasta el sector histórico del distrito.'
              },
              {
                titulo: 'Baja y camina el último tramo',
                texto: 'Desde la estación más cercana al circuito histórico, camina hasta el puente, a dos cuadras del Parque Municipal.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los tiempos de cada paso son orientativos y dependen del tráfico, de la hora y del día.'
          }
        ]
      },
      {
        id: 'corredores-y-buses',
        h2: 'Corredores complementarios y buses por categoría',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Además del Metropolitano, en Lima operan corredores complementarios y buses urbanos de distintas categorías. Son opciones válidas y suelen cubrir trayectos amplios, pero su recorrido y su frecuencia pueden variar, así que revisa la información vigente y evita guiarte por datos antiguos. Si es tu primera vez en la ciudad, prioriza trayectos claros y directos por encima de ahorrar unos minutos.'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>Corredores complementarios:</strong> servicios troncales que complementan la red principal de Lima.',
              '<strong>Buses urbanos por categoría:</strong> cobertura amplia, con variaciones de ruta y frecuencia según el operador.',
              '<strong>Recomendación:</strong> confirma siempre líneas y paraderos vigentes con la ATU antes de subir.'
            ]
          }
        ]
      },
      {
        id: 'hora-punta-y-taxi',
        h2: 'Hora punta, taxi y movilidad por aplicación',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El taxi y la movilidad por aplicación son lo más directo para este trayecto largo, aunque el tiempo y el precio suben con el tráfico. Pide que te dejen cerca del Parque Municipal de Barranco y camina las dos cuadras hasta el puente; de ese modo evitas adentrarte con el vehículo en las calles estrechas del casco histórico.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Franja horaria', 'Congestión típica', 'Recomendación'],
            filas: [
              ['Mañana temprano', 'Media', 'Buen momento para avanzar con calma.'],
              ['Horas punta de mañana y tarde', 'Alta', 'Evítalas si puedes y suma margen al viaje.'],
              ['Mediodía', 'Media', 'Aceptable, aunque variable según el día.'],
              ['Noche', 'Baja-media', 'Revisa los horarios y la seguridad del tramo final.']
            ]
          }
        ]
      },
      {
        id: 'combinar-transporte-publico-y-taxi',
        h2: 'Cómo combinar transporte público y taxi',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En un trayecto tan largo, combinar medios suele ser lo más eficiente. Puedes avanzar en Metropolitano o en un corredor complementario hasta acercarte al sector de Barranco y cubrir el último tramo en taxi o movilidad por aplicación. Así reduces el tiempo total y evitas caminatas largas cuando llevas equipaje o vas con niños.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Elige el tramo troncal',
                texto: 'Usa el Metropolitano o un corredor complementario para la parte más larga del recorrido.'
              },
              {
                titulo: 'Baja cerca de Barranco',
                texto: 'Desciende en la estación o el paradero más próximo al distrito.'
              },
              {
                titulo: 'Cubre el último tramo',
                texto: 'Toma un taxi corto o camina hasta el casco histórico según tu energía y el horario.'
              },
              {
                titulo: 'Cierra a pie',
                texto: 'Entra al circuito peatonal y cruza la pasarela de madera del Puente de los Suspiros.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Confirma los servicios vigentes de cada medio y evita guiarte por recorridos o líneas que recuerdes de otra visita. <em>Verifica líneas, paraderos y tarifas con la ATU.</em>'
          }
        ]
      },
      {
        id: 'que-llevar-y-que-evitar-centro',
        h2: 'Qué llevar y qué evitar en un trayecto largo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cruzar la ciudad desde el Centro de Lima consume más tiempo del que parece. Salir preparado marca la diferencia, sobre todo si tu plan incluye caminar hasta el puente al final del recorrido.'
          },
          {
            tipo: 'lista',
            items: [
              'Lleva agua y una prenda ligera por si aparece la garúa.',
              'Usa calzado cómodo: todavía caminarás el tramo final.',
              'Evita las horas punta de mañana y tarde si puedes elegir el horario.',
              'No muestres objetos de valor en el transporte público.',
              'Ten pensado el trayecto de regreso antes de llegar a Barranco.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La congestión cambia según el día y los eventos de la ciudad. Toda estimación de tiempo es orientativa.'
          }
        ]
      },
      {
        id: 'regreso-al-centro-de-lima',
        h2: 'Cómo regresar al Centro de Lima',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El regreso plantea las mismas dudas que la ida, sobre todo si te quedas hasta el atardecer. Decide con antelación si vuelves en un medio estructurado, como el Metropolitano, o en taxi, y evita salir a la hora de mayor congestión.'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>Metropolitano:</strong> revisa los servicios y horarios vigentes con la ATU.',
              '<strong>Taxi o aplicación:</strong> directo, aunque el precio sube con el tráfico.',
              'Si te quedas de noche, revisa <a href="/visita-de-noche/">la guía de visita nocturna</a>.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'En hora punta, el regreso puede alargarse bastante. Suma margen si tienes una reserva o un compromiso.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto tarda el viaje desde el Centro de Lima?',
        a: 'Depende del medio de transporte, del punto de partida y del tráfico. Los tiempos son orientativos; en hora punta el trayecto se alarga notablemente.'
      },
      {
        q: '¿El Metropolitano llega cerca del puente?',
        a: 'El Metropolitano cuenta con estaciones próximas al circuito histórico de Barranco, desde donde se camina el último tramo. Verifica las líneas y los paraderos vigentes con la ATU.'
      },
      {
        q: '¿Es mejor el taxi o el transporte público?',
        a: 'El taxi y la movilidad por aplicación son más directos; el Metropolitano suele ser más predecible en hora punta por sus carriles exclusivos. Elige según tu tiempo y presupuesto.'
      },
      {
        q: '¿Qué debo evitar?',
        a: 'Las horas punta de mañana y tarde, cuando la congestión es mayor. Si puedes, viaja a media mañana o al mediodía.'
      },
      {
        q: '¿Conviene combinar Metropolitano y taxi?',
        a: 'Sí. Es una forma eficiente de cubrir el trayecto: avanzas en transporte público la parte más larga y resuelves el último tramo en taxi hasta el casco histórico de Barranco.'
      },
      {
        q: '¿Cuándo hay menos tráfico desde el Centro de Lima?',
        a: 'En general, a media mañana y al mediodía la congestión es menor que en las horas punta de la mañana y la tarde. Es orientativo: el tráfico cambia según el día y los eventos de la ciudad.'
      },
      {
        q: '¿Cómo vuelvo al Centro de Lima por la noche?',
        a: 'Puedes usar un taxi o la movilidad por aplicación, o el Metropolitano revisando antes los horarios vigentes con la ATU. Si te quedas hasta tarde, revisa la guía de visita nocturna y prioriza tramos iluminados.'
      }
    ],
    fuentes: [
      {
        titulo: 'ATU — Autoridad de Transporte Urbano para Lima y Callao',
        href: 'https://www.gob.pe/atu'
      },
      {
        titulo: 'MINCETUR — Ministerio de Comercio Exterior y Turismo',
        href: 'https://www.gob.pe/mincetur'
      },
      {
        titulo: 'Municipalidad de Barranco',
        href: 'https://www.gob.pe/munibarranco'
      },
      {
        titulo: 'Wikidata — Puente de los Suspiros',
        href: 'https://www.wikidata.org/wiki/Q42846429'
      }
    ],
    relacionadas: [
      'metropolitano-bulevar-balta',
      'desde-aeropuerto-jorge-chavez',
      'ruta-45-minutos',
      'horarios-y-entrada'
    ],
    tipo: 'guia'
  },
  {
    slug: 'metropolitano-bulevar-balta',
    grupo: 'C',
    prioridad: 'P0',
    grupoTitulo: 'Cómo llegar',
    titulo: 'Metropolitano a Barranco: estaciones Boulevar y Balta, Lima',
    descripcion:
      'Guía del Metropolitano a Barranco: cómo pagar con la tarjeta del sistema, estaciones Boulevar y Balta y el tramo a pie hasta el puente histórico.',
    h1: 'Metropolitano a Barranco: estaciones Boulevar y Balta',
    entradilla:
      'El Metropolitano es el sistema de buses de transporte rápido de Lima, con carriles exclusivos y estaciones propias. Para llegar al sector de Barranco, el circuito histórico cuenta con estaciones próximas, entre ellas Boulevar y Balta. Se paga con una tarjeta recargable del sistema. Ten en cuenta que las líneas y los paraderos se han ajustado con el tiempo: conviene confirmar los servicios vigentes antes de viajar.',
    actualizado: '2026-11-02',
    imagen: '/images/bajada-de-banos.jpg',
    imagenAlt:
      'Bajada empedrada y empinada de la Bajada de Baños, en Barranco, camino peatonal hacia el Puente de los Suspiros',
    secciones: [
      {
        id: 'que-es-el-metropolitano',
        h2: 'Qué es el Metropolitano',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Metropolitano es el sistema de buses de transporte rápido (BRT) de Lima. Circula por carriles exclusivos y opera con estaciones fijas, lo que lo diferencia de los buses urbanos tradicionales. Es una buena forma de cubrir distancias largas dentro de la ciudad con una lógica más ordenada y previsible, en especial cuando hay tráfico denso.'
          },
          {
            tipo: 'lista',
            items: [
              '<strong>Carriles exclusivos:</strong> mayor previsibilidad frente al tráfico general de la ciudad.',
              '<strong>Estaciones fijas:</strong> accesos señalizados en lugar de paraderos dispersos por la vía.',
              '<strong>Cobertura urbana:</strong> conecta zonas distantes de Lima, incluido el sector de Barranco.'
            ]
          }
        ]
      },
      {
        id: 'como-se-paga',
        h2: 'Cómo se paga: la tarjeta recargable',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para usar el Metropolitano necesitas la tarjeta recargable del sistema, que se adquiere y se recarga en los puntos habilitados para ello. Valida tu viaje al ingresar y lleva saldo suficiente para el retorno, en especial si visitas el puente al final del día. Las tarifas pueden actualizarse, así que revisa el monto vigente antes de viajar y evita depender de cifras antiguas.'
          },
          {
            tipo: 'aviso',
            html: '<em>Confirma líneas, paraderos y tarifas vigentes con la ATU</em>, porque los montos y las condiciones de pago pueden cambiar con el tiempo.'
          }
        ]
      },
      {
        id: 'estaciones-en-barranco',
        h2: 'Las estaciones del sector de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El sector de Barranco cuenta con estaciones próximas al circuito histórico, entre ellas Boulevar y Balta. La ficha de MINCETUR documenta la llegada desde la Estación Central hasta la Estación Boulevard, en el sector de Barranco, y unos 450 m a pie hasta el puente, aproximadamente 10 minutos según esa ficha de 2023. Ese tiempo es orientativo: el recorrido real depende de tu ritmo y de las condiciones del día.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Estación (sector Barranco)', 'Referencia', 'A pie hasta el puente'],
            filas: [
              ['Boulevar', 'Próxima al circuito histórico de Barranco', 'Tramo peatonal corto; tiempo según tu ritmo.'],
              ['Balta', 'Cerca del área histórica del distrito', 'Tramo peatonal corto; tiempo según tu ritmo.'],
              ['Referencia MINCETUR', 'Desde la Estación Central hasta la Estación Boulevard', 'Unos 450 m, aproximadamente 10 minutos (ficha 2023).']
            ]
          }
        ]
      },
      {
        id: 'del-paradero-al-puente',
        h2: 'Del paradero al puente a pie',
        bloques: [
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Baja en la estación del sector de Barranco',
                texto: 'Ubica la salida más cercana al circuito histórico del distrito.'
              },
              {
                titulo: 'Oriéntate hacia el casco histórico',
                texto: 'El puente está a dos cuadras del Parque Municipal de Barranco.'
              },
              {
                titulo: 'Camina el tramo final',
                texto: 'La referencia de MINCETUR es de unos 450 m, aproximadamente 10 minutos según su ficha de 2023.'
              },
              {
                titulo: 'Cruza la pasarela',
                texto: 'Llegarás a la pasarela de madera sobre la quebrada de la Bajada de Baños.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El tiempo a pie es orientativo y depende de tu ritmo, del clima (por ejemplo, la garúa) y de las condiciones del entorno.'
          }
        ]
      },
      {
        id: 'verificar-lineas-vigentes',
        h2: 'Verifica líneas vigentes y planes alternativos',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Las líneas y los paraderos del Metropolitano se han ajustado con el tiempo; por ejemplo, hubo cambios en los servicios de las líneas B y C. Por eso, no te guíes por datos antiguos ni por números de línea que recuerdes de otra visita: revisa la información vigente antes de viajar y ten preparada una alternativa sencilla.'
          },
          {
            tipo: 'aviso',
            html: '<strong>Importante:</strong> <em>confirma líneas, paraderos y tarifas vigentes con la ATU</em> antes de tu viaje, en especial si planeas usar las líneas B o C.'
          },
          {
            tipo: 'tarjetas',
            items: [
              {
                titulo: 'Si hay desvíos',
                texto: 'Busca una estación alternativa del sector de Barranco y ajusta tu caminata final.'
              },
              {
                titulo: 'Si cambió el servicio',
                texto: 'Combina el Metropolitano con un taxi corto hasta el casco histórico de Barranco.'
              },
              {
                titulo: 'Si viajas de noche',
                texto: 'Revisa <a href="/visita-de-noche/">la guía de visita nocturna</a> y prioriza tramos iluminados.'
              }
            ]
          }
        ]
      },
      {
        id: 'recarga-y-saldo',
        h2: 'Recargar la tarjeta y calcular tu saldo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La tarjeta del Metropolitano se recarga en los puntos habilitados del sistema. Para una ida y vuelta cómoda, calcula tu saldo antes de subir y recarga con margen, sobre todo si visitarás el puente al final del día y el regreso será en el mismo sistema.'
          },
          {
            tipo: 'lista',
            items: [
              'Adquiere la tarjeta en los puntos habilitados del sistema.',
              'Recarga antes de ingresar y lleva saldo de sobra para el retorno.',
              'Valida tu viaje al entrar y conserva la tarjeta hasta salir.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las tarifas se actualizan con el tiempo. <em>Confirma el monto y las condiciones vigentes con la ATU</em> antes de viajar.'
          }
        ]
      },
      {
        id: 'orientarte-en-la-estacion',
        h2: 'Cómo orientarte dentro de la estación',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Las estaciones del Metropolitano son espacios con accesos y andenes señalizados. Ubicar la salida correcta te ahorra caminatas: busca la que apunte al circuito histórico de Barranco y no la que dé directamente a la vía rápida.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Valida tu ingreso',
                texto: 'Acerca la tarjeta al lector al entrar a la estación.'
              },
              {
                titulo: 'Identifica el andén',
                texto: 'Comprueba el sentido de tu viaje antes de subir al bus.'
              },
              {
                titulo: 'Cuenta las estaciones',
                texto: 'Sigue el recorrido hasta el sector de Barranco.'
              },
              {
                titulo: 'Sigue la salida al casco histórico',
                texto: 'Usa la salida que se orienta hacia el núcleo histórico del distrito.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El nombre y la ubicación de las salidas pueden variar. Si dudas, pregunta al personal de la estación.'
          }
        ]
      },
      {
        id: 'que-ver-al-bajar-en-barranco',
        h2: 'Qué ver al bajar en el sector de Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Bajar en Barranco es el inicio del paseo, no el final. Desde la estación, el circuito histórico concentra varios puntos en pocos metros, así que el trayecto hasta el puente se convierte en una pequeña ruta a pie.'
          },
          {
            tipo: 'tarjetas',
            items: [
              {
                titulo: 'Puente de los Suspiros',
                texto: 'La pasarela de madera sobre la quebrada de la Bajada de Baños, dentro del núcleo peatonal.'
              },
              {
                titulo: 'Bajada de Baños',
                texto: 'La calle empedrada y empinada que conduce hacia el mar; consulta <a href="/bajada-de-banos/">la guía de la Bajada de Baños</a>.'
              },
              {
                titulo: 'Plazuela Chabuca Granda',
                texto: 'Un punto de referencia cercano al circuito peatonal; revisa <a href="/plazuela-chabuca-granda/">la guía de la plazuela</a>.'
              },
              {
                titulo: 'Parque Municipal de Barranco',
                texto: 'El corazón del distrito, a dos cuadras del puente; consulta <a href="/parque-municipal-barranco/">la guía del Parque Municipal</a>.'
              }
            ]
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué es el Metropolitano de Lima?',
        a: 'Es el sistema de buses de transporte rápido (BRT) de la ciudad, con carriles exclusivos y estaciones fijas.'
      },
      {
        q: '¿Cómo se paga el Metropolitano?',
        a: 'Con la tarjeta recargable del sistema, que se adquiere y se recarga en los puntos habilitados. Valida tu viaje al ingresar y lleva saldo para el retorno.'
      },
      {
        q: '¿Qué estaciones sirven al sector de Barranco?',
        a: 'El circuito histórico cuenta con estaciones próximas, entre ellas Boulevar y Balta. La ficha de MINCETUR de 2023 menciona la Estación Boulevard y unos 450 m a pie hasta el puente.'
      },
      {
        q: '¿Cuánto se camina desde la estación hasta el puente?',
        a: 'La referencia de MINCETUR es de unos 450 m, aproximadamente 10 minutos según su ficha de 2023. El tiempo real depende de tu ritmo y de las condiciones del día.'
      },
      {
        q: '¿Siguen operando las líneas B y C igual que antes?',
        a: 'Las líneas y los paraderos se han ajustado con el tiempo, por lo que conviene verificar los servicios vigentes con la ATU antes de viajar.'
      },
      {
        q: '¿Puedo recargar la tarjeta en la estación?',
        a: 'La tarjeta del sistema se adquiere y se recarga en los puntos habilitados para ello. Antes de viajar, confirma con la ATU dónde recargar y cuál es el saldo necesario para tu ida y vuelta.'
      },
      {
        q: '¿Cómo sé en qué estación bajarme?',
        a: 'El circuito histórico de Barranco cuenta con estaciones próximas, entre ellas Boulevar y Balta. Desde cualquiera de ellas el tramo a pie hasta el puente es corto, pero confirma las estaciones vigentes con la ATU antes de subir.'
      },
      {
        q: '¿Qué puedo ver al bajar en el sector de Barranco?',
        a: 'En pocos metros encontrarás el Puente de los Suspiros, la Bajada de Baños, la plazuela Chabuca Granda y el Parque Municipal. El puente queda a dos cuadras de ese parque, dentro del núcleo peatonal del distrito.'
      }
    ],
    fuentes: [
      {
        titulo: 'ATU — Autoridad de Transporte Urbano para Lima y Callao',
        href: 'https://www.gob.pe/atu'
      },
      {
        titulo: 'MINCETUR — Ficha de inventario del Puente de los Suspiros',
        href: 'https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=5585'
      },
      {
        titulo: 'PROMPERÚ — Te apuntas, Lima y Callao: Puente de los Suspiros',
        href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros'
      },
      {
        titulo: 'Wikidata — Puente de los Suspiros',
        href: 'https://www.wikidata.org/wiki/Q42846429'
      }
    ],
    relacionadas: [
      'como-llegar-desde-miraflores',
      'desde-centro-de-lima',
      'bajada-de-banos',
      'que-hacer-en-barranco-con-garua'
    ],
    tipo: 'guia'
  },
  {
    slug: 'desde-aeropuerto-jorge-chavez',
    grupo: 'C',
    prioridad: 'P2',
    grupoTitulo: 'Cómo llegar',
    titulo: 'Del aeropuerto Jorge Chávez al Puente de los Suspiros | Barranco',
    descripcion:
      'Opciones del aeropuerto Jorge Chávez (LIM) al Puente de los Suspiros en Barranco: taxi autorizado, aplicación y servicio turístico, con qué revisar.',
    h1: 'Del aeropuerto Jorge Chávez al Puente de los Suspiros',
    entradilla:
      'El aeropuerto internacional Jorge Chávez (código LIM) está en el Callao, al norte y al otro lado de la ciudad respecto de Barranco. El trayecto es largo y depende por completo del tráfico, así que no existe una duración garantizada. Tus opciones principales son el taxi autorizado del aeropuerto, la movilidad por aplicación y los servicios turísticos contratados con antelación. Antes de salir, revisa las medidas de seguridad y organiza tu equipaje.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'aeropuerto-y-distancia',
        h2: 'Un aeropuerto al otro lado de la ciudad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El aeropuerto internacional Jorge Chávez (LIM) se encuentra en el Callao, al norte y al otro lado de la ciudad respecto de Barranco. Eso significa que tu traslado cruza buena parte de Lima, por lo que el trayecto es largo en cualquier medio de transporte. La duración depende del tráfico, la hora y el día: no hay una cifra garantizada, así que planifica con holgura.'
          },
          {
            tipo: 'lista',
            items: [
              'El aeropuerto está en el Callao, no en Barranco.',
              'El trayecto es largo y muy variable según el tráfico.',
              'Viaja con margen si tienes una reserva o un horario que cumplir.'
            ]
          }
        ]
      },
      {
        id: 'opciones-de-traslado',
        h2: 'Tus opciones de traslado',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Puedes organizar el traslado de varias formas. La más habitual para quien llega con maletas es el taxi autorizado del aeropuerto, disponible en las zonas habilitadas del terminal. La movilidad por aplicación es otra opción directa, con precio visible antes de subir. Y si prefieres no improvisar tras un vuelo largo, los servicios turísticos contratados con antelación te esperan a la llegada.'
          },
          {
            tipo: 'tarjetas',
            items: [
              {
                titulo: 'Taxi autorizado del aeropuerto',
                texto: 'Se toma en las zonas habilitadas del terminal; pregunta por la tarifa antes de subir.'
              },
              {
                titulo: 'Movilidad por aplicación',
                texto: 'Directa y con precio visible en la app; el tiempo varía mucho según el tráfico.'
              },
              {
                titulo: 'Servicio turístico contratado',
                texto: 'Se reserva con antelación y suele incluir recepción a la llegada; útil si prefieres llegar sin gestiones.'
              }
            ]
          }
        ]
      },
      {
        id: 'comparativa-de-opciones',
        h2: 'Comparativa de opciones',
        bloques: [
          {
            tipo: 'tabla',
            encabezados: ['Opción', 'Ventaja', 'Qué verificar'],
            filas: [
              ['Taxi autorizado del aeropuerto', 'Disponible en el terminal, con espacio para maletas', 'Zona habilitada y tarifa informada antes de subir.'],
              ['Movilidad por aplicación', 'Precio visible y punto de recogida claro', 'El punto de encuentro y los tiempos según el tráfico.'],
              ['Servicio turístico contratado', 'Recepción y traslado organizados de antemano', 'Las condiciones del servicio y el punto de encuentro.']
            ]
          },
          {
            tipo: 'aviso',
            html: 'No existe una duración garantizada. Cualquier estimación es orientativa y depende del tráfico, la hora y las condiciones del día.'
          }
        ]
      },
      {
        id: 'seguridad-y-equipaje',
        h2: 'Seguridad y equipaje',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Al llegar al país, la seguridad y el equipaje son prioridades. Usa servicios autorizados, mantén tus pertenencias a la vista y no aceptes traslados informales que ofrezcan precios muy bajos. Con maletas grandes, un servicio puerta a puerta reduce trasbordos y caminatas, algo importante después de un vuelo largo.'
          },
          {
            tipo: 'lista',
            items: [
              'Prefiere taxis o servicios autorizados del propio terminal.',
              'Lleva a mano lo esencial: documentos, dinero y cargador.',
              'Confirma el punto de llegada antes de partir del aeropuerto.',
              'Si vas directo al puente, pide bajar cerca del Parque Municipal y camina el último tramo.'
            ]
          }
        ]
      },
      {
        id: 'confirmar-datos',
        h2: 'Antes de viajar: confirma siempre',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como el trayecto cruza la ciudad, los datos concretos cambian: tarifas, tiempos y disponibilidad varían. Por eso, antes de viajar, revisa la información vigente y planifica con margen. Para el último tramo dentro de Barranco, te ayudarán las otras guías de este sitio, como las de movilidad y estacionamiento.'
          },
          {
            tipo: 'aviso',
            html: 'Si tu viaje combina el aeropuerto con transporte público, revisa la información vigente de las operadoras y, cuando corresponda, <em>confirma líneas, paraderos y tarifas vigentes con la ATU</em>.'
          }
        ]
      },
      {
        id: 'primer-dia-en-barranco',
        h2: 'Después del traslado: el primer día en Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Llegar tras un vuelo largo y un trayecto que cruza la ciudad deja poco margen para improvisar. Si tu alojamiento está en Barranco, dejar el equipaje y salir a caminar el circuito histórico es una forma sencilla de estirar las piernas y ubicarte en el distrito.'
          },
          {
            tipo: 'lista',
            items: [
              'Deja el equipaje y descansa un momento antes de salir.',
              'Camina hacia el circuito histórico y orienta el paseo desde el Parque Municipal.',
              'Si el clima está con garúa, revisa <a href="/clima-y-garua/">la guía sobre el clima y la garúa</a>.',
              'Consulta <a href="/ruta-45-minutos/">la ruta de 45 minutos</a> si quieres una primera vuelta corta.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'El puente está en Jr. Batallón 271, dentro del núcleo peatonal del casco histórico. Guarda la dirección para orientar a un conductor si lo necesitas.'
          }
        ]
      },
      {
        id: 'regreso-al-aeropuerto',
        h2: 'El regreso al aeropuerto: deja margen',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Para el regreso, la lógica es la misma que a la llegada: el trayecto es largo y depende del tráfico. Sal con bastante antelación, sobre todo si tu vuelo es por la mañana o si coincides con las horas punta de la ciudad.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Calcula tu salida con holgura',
                texto: 'El trayecto hasta el Callao es largo; suma margen al tiempo que creas necesario.'
              },
              {
                titulo: 'Confirma el punto de recogida',
                texto: 'Acuerda con el servicio elegido dónde te esperará cerca del alojamiento.'
              },
              {
                titulo: 'Sal antes de las horas punta',
                texto: 'Si tu vuelo lo permite, evita las franjas de mayor congestión.'
              },
              {
                titulo: 'Llega con margen al terminal',
                texto: 'Reserva tiempo para el equipaje y los controles del aeropuerto.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'No hay duración garantizada del trayecto. Toda estimación es orientativa y depende del tráfico, la hora y el día.'
          }
        ]
      },
      {
        id: 'checklist-al-aterrizar',
        h2: 'Lista de verificación al aterrizar en Lima',
        bloques: [
          {
            tipo: 'lista',
            items: [
              'Activa tu medio de pago o retira efectivo para el traslado.',
              'Confirma el punto de recogida si reservaste un servicio.',
              'Ten a mano la dirección del alojamiento o del puente (Jr. Batallón 271).',
              'Revisa el estado del tráfico antes de elegir el medio de transporte.',
              'Mantén documentos y objetos de valor a la vista.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Usa solo servicios autorizados y desconfía de traslados informales con precios muy por debajo de lo habitual.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto se tarda del aeropuerto al Puente de los Suspiros?',
        a: 'No hay una duración garantizada: el trayecto es largo y depende del tráfico, la hora y el día. Planifica con margen.'
      },
      {
        q: '¿Cuál es la mejor opción si llevo maletas?',
        a: 'El taxi autorizado del aeropuerto o un servicio turístico contratado con antelación, porque reducen trasbordos y ofrecen traslado puerta a puerta.'
      },
      {
        q: '¿Puedo usar transporte público desde el aeropuerto?',
        a: 'Puedes combinar servicios, pero el trayecto es largo y variable. Revisa la información vigente de las operadoras antes de decidir.'
      },
      {
        q: '¿Qué debo tener en cuenta sobre seguridad?',
        a: 'Usa servicios autorizados, vigila tu equipaje y evita traslados informales con precios sospechosamente bajos.'
      },
      {
        q: '¿Cuánto margen debo dejar para volver al aeropuerto?',
        a: 'Como el trayecto cruza la ciudad, deja bastante margen y sal antes de las horas punta si tu vuelo lo permite. No hay una duración garantizada: todo depende del tráfico, la hora y el día.'
      },
      {
        q: '¿Puedo ir directo del aeropuerto al Puente de los Suspiros?',
        a: 'Sí, pero conviene pedir que te dejen cerca del Parque Municipal de Barranco y caminar las dos cuadras finales, porque el entorno del puente es peatonal y de calles estrechas.'
      },
      {
        q: '¿Qué hago si llego de noche?',
        a: 'Usa un servicio autorizado o la movilidad por aplicación, mantén tus pertenencias a la vista y confirma el punto de llegada antes de salir del aeropuerto. Revisa la guía de visita nocturna si planeas caminar por Barranco.'
      }
    ],
    fuentes: [
      {
        titulo: 'PROMPERÚ — Perú Travel',
        href: 'https://www.peru.travel/es'
      },
      {
        titulo: 'ATU — Autoridad de Transporte Urbano para Lima y Callao',
        href: 'https://www.gob.pe/atu'
      },
      {
        titulo: 'Municipalidad de Barranco',
        href: 'https://www.gob.pe/munibarranco'
      },
      {
        titulo: 'MINCETUR — Ministerio de Comercio Exterior y Turismo',
        href: 'https://www.gob.pe/mincetur'
      },
      {
        titulo: 'Wikidata — Puente de los Suspiros',
        href: 'https://www.wikidata.org/wiki/Q42846429'
      }
    ],
    relacionadas: [
      'estacionamiento',
      'desde-centro-de-lima',
      'horarios-y-entrada',
      'mejor-momento-para-visitar'
    ],
    tipo: 'guia'
  },
  {
    slug: 'estacionamiento',
    grupo: 'C',
    prioridad: 'P0',
    grupoTitulo: 'Cómo llegar',
    titulo: 'Estacionamiento cerca del Puente de los Suspiros en Barranco',
    descripcion:
      'Dónde estacionar cerca del Puente de los Suspiros en Barranco: playas privadas, zonas autorizadas, señalización y por qué conviene dejarlo en Miraflores.',
    h1: 'Estacionamiento cerca del Puente de los Suspiros',
    entradilla:
      'El Puente de los Suspiros no tiene estacionamiento propio. Su entorno son calles estrechas del casco histórico de Barranco, con alta circulación peatonal, así que llegar en auto hasta la misma puerta no es lo ideal. Lo habitual es usar playas de estacionamiento privadas o espacios autorizados en las avenidas del distrito y caminar el último tramo. Respeta la señalización y las zonas rígidas.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'el-puente-no-tiene-estacionamiento',
        h2: 'El puente no tiene estacionamiento propio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El Puente de los Suspiros no cuenta con estacionamiento propio. Se trata de una pasarela peatonal de madera sobre la quebrada de la Bajada de Baños, dentro del núcleo histórico y peatonal de Barranco. El puente está a dos cuadras del Parque Municipal, en un entorno pensado para caminar, no para estacionar.'
          },
          {
            tipo: 'lista',
            items: [
              'No hay estacionamiento del propio atractivo.',
              'El acceso al puente es peatonal.',
              'Conviene decidir dónde dejar el auto antes de llegar a Barranco.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Ingreso libre, según MINCETUR y PROMPERÚ. Los horarios de referencia varían entre fuentes, así que revisa la ficha vigente antes de tu visita.'
          }
        ]
      },
      {
        id: 'entorno-de-calles-estrechas',
        h2: 'Un entorno de calles estrechas',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Alrededor del puente, el casco histórico de Barranco tiene calles estrechas y una fuerte circulación de peatones. Estacionar en la vía pública puede interferir con el tránsito, con los vecinos y con las zonas reservadas, además de exponerte a multas. Lo más práctico es no acercar el auto más de lo necesario y reservar la caminata para el tramo final.'
          },
          {
            tipo: 'lista',
            items: [
              'Calles estrechas, con varios tramos de un solo sentido.',
              'Alta circulación peatonal, en especial en fines de semana.',
              'Zonas rígidas y señalización que debes respetar siempre.'
            ]
          }
        ]
      },
      {
        id: 'playas-y-espacios-autorizados',
        h2: 'Playas privadas y espacios autorizados',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La solución más común es usar playas de estacionamiento privadas o espacios autorizados en las avenidas del distrito, y desde ahí caminar hasta el puente. Antes de dejar el auto, confirma que el lugar sea de acceso público, que tenga tarifa visible y que respetes las marcas de la vía y los accesos.'
          },
          {
            tipo: 'tarjetas',
            items: [
              {
                titulo: 'Playas privadas',
                texto: 'Suelen estar en las avenidas del distrito; verifica la tarifa y el horario de atención.'
              },
              {
                titulo: 'Espacios autorizados',
                texto: 'Respeta las marcas de la vía y evita bloquear accesos, rampas o entradas de viviendas.'
              },
              {
                titulo: 'Último tramo a pie',
                texto: 'Desde el estacionamiento, el puente queda a una caminata corta dentro del casco histórico.'
              }
            ]
          }
        ]
      },
      {
        id: 'deja-el-auto-y-camina',
        h2: 'Alternativa recomendada: deja el auto y camina',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La alternativa más recomendable es no acercar el auto al casco histórico. Puedes dejar el vehículo en Miraflores o en zonas con estacionamiento y continuar en transporte público, taxi o movilidad por aplicación. Barranco limita al norte con Miraflores, así que el tramo final es corto y evitas el estrés de buscar sitio entre calles estrechas.'
          },
          {
            tipo: 'pasos',
            items: [
              {
                titulo: 'Elige una zona con estacionamiento',
                texto: 'Miraflores y las avenidas principales ofrecen opciones más amplias que el casco histórico.'
              },
              {
                titulo: 'Deja el auto con seguridad',
                texto: 'Prefiere playas privadas o espacios autorizados y verifica las tarifas antes de dejarlo.'
              },
              {
                titulo: 'Continúa sin el auto',
                texto: 'Usa el Metropolitano, un taxi o movilidad por aplicación hasta Barranco.'
              },
              {
                titulo: 'Camina el último tramo',
                texto: 'Baja cerca del Parque Municipal y camina las dos cuadras hasta el puente.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Recuerda que <em>debes confirmar líneas, paraderos y tarifas vigentes con la ATU</em> si el tramo final lo haces en transporte público.'
          }
        ]
      },
      {
        id: 'movilidad-reducida-y-carga',
        h2: 'Movilidad reducida y zonas de carga',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si viajas con personas de movilidad reducida o necesitas acercarte para carga y descarga, planifica con antelación. El entorno peatonal y las calles estrechas limitan el acceso en vehículo, así que conviene prever una parada breve para subir o bajar y luego estacionar en un lugar autorizado, sin bloquear la vía ni la circulación de los peatones.'
          },
          {
            tipo: 'lista',
            items: [
              'Prevé una parada breve para el descenso, sin bloquear la vía.',
              'Consulta opciones de accesibilidad del entorno antes de visitar.',
              'Evita dejar el auto en zonas de carga, en rampas o frente a accesos.'
            ]
          }
        ]
      },
      {
        id: 'checklist-antes-de-dejar-el-auto',
        h2: 'Qué revisar antes de dejar el auto',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Dejar el auto requiere las mismas precauciones que en cualquier zona urbana concurrida. Un repaso rápido antes de bajarte evita multas y molestias a vecinos y peatones.'
          },
          {
            tipo: 'lista',
            items: [
              'Comprueba que el espacio sea de acceso público o de una playa autorizada.',
              'Verifica que la tarifa y el horario de atención estén visibles.',
              'No bloquees rampas, accesos ni entradas de viviendas.',
              'Cierra bien el vehículo y no dejes objetos a la vista.',
              'Ubica un punto de referencia para volver caminando.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Respeta siempre la señalización y las zonas rígidas del distrito. Las condiciones de la vía pueden cambiar por obras o eventos.'
          }
        ]
      },
      {
        id: 'estacionar-de-noche-en-barranco',
        h2: 'Estacionar de noche en Barranco',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si tu visita se extiende hasta la noche, el entorno cambia: hay menos luz y menos gente en algunas calles. Eso hace más importante elegir bien dónde dejar el auto y prever el regreso a pie.'
          },
          {
            tipo: 'lista',
            items: [
              'Prefiere playas privadas con vigilancia antes que la vía pública.',
              'Evita calles estrechas y poco iluminadas del casco histórico.',
              'Planea el regreso con antelación; revisa <a href="/visita-de-noche/">la guía de visita nocturna</a>.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las condiciones de tránsito y estacionamiento varían por eventos y fines de semana. Confírmalas el mismo día de tu visita.'
          }
        ]
      },
      {
        id: 'alternativas-sin-auto',
        h2: 'Alternativas si prefieres no usar el auto',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si el estacionamiento te parece complicado, hay opciones sencillas para llegar al puente sin preocuparte por el vehículo.'
          },
          {
            tipo: 'tarjetas',
            items: [
              {
                titulo: 'Metropolitano',
                texto: 'Tiene estaciones próximas al circuito histórico; confirma líneas y tarifas vigentes con la ATU.'
              },
              {
                titulo: 'Taxi o movilidad por aplicación',
                texto: 'Te dejan cerca del casco histórico y caminas el último tramo hasta el puente.'
              },
              {
                titulo: 'A pie desde Miraflores',
                texto: 'Si tu alojamiento está cerca del límite entre distritos, es una opción directa; consulta <a href="/como-llegar-desde-miraflores/">la guía desde Miraflores</a>.'
              }
            ]
          },
          {
            tipo: 'aviso',
            html: 'Recuerda que el puente no tiene estacionamiento propio: cualquier opción termina con una caminata corta por el casco histórico.'
          }
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay estacionamiento junto al Puente de los Suspiros?',
        a: 'No. El puente es una pasarela peatonal y su entorno son calles estrechas del casco histórico, sin estacionamiento propio.'
      },
      {
        q: '¿Dónde puedo dejar el auto?',
        a: 'Lo habitual es usar playas de estacionamiento privadas o espacios autorizados en las avenidas del distrito, y caminar el último tramo.'
      },
      {
        q: '¿Es mejor dejar el auto en Miraflores?',
        a: 'Suele ser una buena alternativa: Miraflores limita al norte con Barranco y ofrece zonas de estacionamiento más amplias. Desde ahí puedes continuar en transporte público o taxi.'
      },
      {
        q: '¿Qué debo respetar al estacionar?',
        a: 'La señalización, las zonas rígidas, las rampas y los accesos. Evita bloquear la vía y la circulación peatonal.'
      },
      {
        q: '¿Puedo estacionar en la calle junto al puente?',
        a: 'No es recomendable. El entorno son calles estrechas del casco histórico con alta circulación peatonal y zonas rígidas. Lo práctico es dejar el auto más lejos y caminar el último tramo.'
      },
      {
        q: '¿Hay playas de estacionamiento cerca del puente?',
        a: 'Suelen encontrarse playas privadas y espacios autorizados en las avenidas del distrito, desde donde caminas hasta el puente. Verifica la tarifa y el horario antes de dejar el vehículo.'
      },
      {
        q: '¿Es seguro dejar el auto de noche en Barranco?',
        a: 'Prefiere playas privadas con vigilancia antes que la vía pública, evita calles estrechas y poco iluminadas, y planifica el regreso a pie con antelación revisando la guía de visita nocturna.'
      }
    ],
    fuentes: [
      {
        titulo: 'Municipalidad de Barranco — Puente de los Suspiros',
        href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs'
      },
      {
        titulo: 'Municipalidad de Barranco — Atractivos turísticos',
        href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/'
      },
      {
        titulo: 'ATU — Autoridad de Transporte Urbano para Lima y Callao',
        href: 'https://www.gob.pe/atu'
      },
      {
        titulo: 'Wikidata — Puente de los Suspiros',
        href: 'https://www.wikidata.org/wiki/Q42846429'
      }
    ],
    relacionadas: [
      'como-llegar-desde-miraflores',
      'accesibilidad',
      'bajada-de-banos',
      'barranco-en-familia'
    ],
    tipo: 'guia'
  }
];
