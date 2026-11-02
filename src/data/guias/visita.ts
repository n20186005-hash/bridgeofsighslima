import type { GuiaPage } from './types';

// Grupo B · Antes de ir
export const visita: GuiaPage[] = [
  {
    slug: 'horarios-y-entrada',
    grupo: 'B',
    prioridad: 'P0',
    grupoTitulo: 'Antes de ir',
    titulo: 'Horario y entrada del Puente de los Suspiros en Barranco, Lima',
    descripcion: 'El puente es un paso peatonal público y gratuito. Qué significa el acceso libre frente a las ventanas con personal y qué debes verificar antes de ir.',
    h1: 'Horario de acceso y entrada al Puente de los Suspiros',
    entradilla:
      'El Puente de los Suspiros es, ante todo, un paso peatonal público y gratuito sobre la quebrada de la Bajada de Baños, en Barranco. No hay boletería ni tarifa para cruzarlo. Lo que sí cambia es el horario y el modo de acceso, y en la práctica circulan dos referencias distintas: la del paso libre por el tablero y la de las ventanas en las que hay personal atendiendo. Esta guía ordena esas referencias y señala qué conviene verificar antes de ir.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'entrada-gratuita',
        h2: 'Un paso público y gratuito',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cruzar el Puente de los Suspiros no cuesta nada. Se trata de una <strong>pasarela peatonal de paso público</strong> sobre la quebrada de la Bajada de Baños, no de una atracción con boletería. Ese detalle importa: en la experiencia del visitante, el puente se cruza como se cruza una calle, sin entrada ni reserva.'
          },
          {
            tipo: 'parrafo',
            html: 'Eso no significa que no existan controles. Como cualquier espacio público, puede tener horarios de uso, restricciones temporales por mantenimiento o indicaciones del personal. La gratuidad y la ausencia de boletería conviven con esas normas de convivencia y seguridad, y conviene entenderlas antes de llegar.'
          },
          {
            tipo: 'lista',
            items: [
              'Entrada: gratuita; no hay venta de boletos para cruzar el puente.',
              'Naturaleza: pasarela peatonal de madera sobre la quebrada.',
              'Función: conectar los dos bordes de la Bajada de Baños.',
              'Ubicación: Jr. Batallón 271, en el barrio antiguo de Barranco.'
            ]
          }
        ]
      },
      {
        id: 'acceso-libre',
        h2: 'Acceso libre frente a ventanas con personal',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La primera referencia es la del <strong>acceso libre</strong>: el tablero del puente está abierto al tránsito peatonal y el visitante puede cruzarlo por su cuenta dentro del horario general del espacio público. Es el modo habitual y el que usa la mayoría de las personas que pasan por el barrio.'
          },
          {
            tipo: 'parrafo',
            html: 'La segunda referencia aparece cuando se consultan las <em>ventanas con presencia de personal</em>. En algunos puntos del entorno hay atención en franjas definidas, por ejemplo de 08:00 a 20:00, que suelen confundirse con el horario del puente. No son lo mismo: una cosa es cuándo hay personal atendiendo en una ventana y otra cuándo el paso está habilitado para cruzar.'
          },
          {
            tipo: 'aviso',
            html: 'Los horarios concretos, incluida cualquier franja como la de 08:00 a 20:00, son <strong>datos variables</strong> que cambian según la temporada, el mantenimiento o las decisiones municipales. En el momento de publicar esta guía no estaban confirmados, así que verifícalos antes de ir.'
          }
        ]
      },
      {
        id: 'dos-referencias',
        h2: 'Por qué circulan dos referencias de horario',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La razón de que circulen dos referencias es sencilla: describen cosas distintas. Una se refiere al <strong>paso libre por el tablero</strong> y la otra a la <em>atención con personal</em> en ventanas u oficinas del entorno. Al mezclarlas, parece que el puente tiene un único horario, cuando en realidad hay varios planos que no coinciden necesariamente.'
          },
          {
            tipo: 'parrafo',
            html: 'A esto se suma que la reapertura de agosto de 2026 devolvió el puente al uso peatonal tras unos seis meses de trabajos de conservación y reforzamiento. Durante ese periodo el acceso estuvo restringido, como se explica en la <a href="/restauracion-2026/">guía de la restauración de 2026</a>. Por eso conviene no dar por hecho que el horario de una temporada anterior se mantiene igual.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Referencia', 'Qué describe', 'Cómo tratarla'],
            filas: [
              ['Paso libre por el tablero', 'El tránsito peatonal por la pasarela', 'Como uso general; confirmar el día de la visita'],
              ['Ventanas con personal', 'Atención en puntos del entorno, p. ej. 08:00–20:00', 'Como franja orientativa, no como horario del puente'],
              ['Cierre por mantenimiento', 'Restricciones temporales por obras', 'Consultar avisos municipales antes de ir']
            ]
          }
        ]
      },
      {
        id: 'limitaciones',
        h2: 'Limitaciones de acceso que debes conocer',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El puente es pequeño y su capacidad es limitada. En horas de mucha afluencia puede pedirse a los visitantes que no se detengan sobre la pasarela o que no bloqueen el paso. Es una medida lógica en una estructura estrecha y de uso compartido, pensada para que el cruce sea seguro.'
          },
          {
            tipo: 'lista',
            items: [
              'Aforo reducido: la pasarela es estrecha y no está pensada para grupos grandes detenidos.',
              'Sin acceso para vehículos: es un paso exclusivamente peatonal.',
              'Mantenimiento: puede cerrarse de forma temporal por trabajos de conservación.',
              'Clima: con garúa el piso de madera puede resbalar y conviene extremar la precaución.'
            ]
          }
        ]
      },
      {
        id: 'que-verificar',
        h2: 'Qué verificar antes de ir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Antes de ir, separa lo estable de lo variable. Estable es que el puente es un paso público y gratuito; variable es el horario real, el aforo y cualquier restricción puntual. Un visitante informado no espera un horario fijo, sino que comprueba el estado el mismo día.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Consulta la fecha', texto: 'Fíjate en cuándo se publicó la información que estás leyendo.' },
              { titulo: 'Busca la fuente oficial', texto: 'Revisa las páginas de la municipalidad y de PROMPERÚ.' },
              { titulo: 'Revisa el clima', texto: 'En época de garúa el piso de madera puede resbalar.' }
            ]
          }
        ]
      },
      {
        id: 'si-el-paso-esta-cerrado',
        h2: 'Qué hacer si el paso está cerrado',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Aunque el puente esté abierto al uso peatonal, puede cerrarse de forma temporal por mantenimiento, por un evento en el barrio o por una incidencia puntual. Si llegas y encuentras el paso restringido, no hace falta suspender la salida: el barrio antiguo ofrece alternativas a pocos minutos.'
          },
          {
            tipo: 'lista',
            items: [
              'Observa el puente desde los bordes de la quebrada, sin cruzar.',
              'Recorre las calles del barrio antiguo y sus plazas cercanas.',
              'Pregunta en los locales del entorno por el motivo del cierre.',
              'Vuelve en otro momento del día o en otra fecha si el cierre es por obras.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Un cierre temporal <strong>no cambia</strong> la naturaleza gratuita del puente: el paso sigue sin cobrarse cuando está habilitado. Si te dicen que hay que pagar para cruzar, desconfía y confirma con una fuente oficial.'
          }
        ]
      },
      {
        id: 'organizar-visita-segun-horario',
        h2: 'Cómo organizar la visita según el horario',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como no hay un horario fijo confirmado, lo práctico es no construir todo el plan alrededor de una franja concreta. En su lugar, deja holgura: llega con margen, ten una alternativa cerca y no dependas de cruzar el puente a una hora exacta.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Elige el día', texto: 'Prefiere un día laborable si quieres menos afluencia.' },
              { titulo: 'Fija una franja amplia', texto: 'Piensa en una ventana de horas, no en una hora exacta.' },
              { titulo: 'Ten un plan B', texto: 'Si el paso está cerrado, recorre las plazas y calles del entorno.' },
              { titulo: 'Confirma el mismo día', texto: 'Revisa avisos municipales y, si puedes, pregunta en el barrio.' }
            ]
          }
        ]
      },
      {
        id: 'combinar-con-el-barrio',
        h2: 'Combinar la visita con el barrio antiguo',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El puente se entiende mejor como parte de un paseo por el barrio antiguo. En lugar de ir solo a cruzar la pasarela, conviene integrarla en un recorrido que sume plazas, calles y miradores cercanos, de modo que la salida tenga sentido aunque el cruce sea breve.'
          },
          {
            tipo: 'lista',
            items: [
              'Empieza por las calles del barrio y termina cruzando el puente.',
              'Suma una plaza cercana para descansar entre tramos.',
              'Deja un mirador del entorno para el final del recorrido.',
              'Aprovecha los cafés del barrio para una pausa.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios de plazas, cafés y locales del entorno son independientes del puente y cambian según el día; si planeas la pausa después del cruce, verifica sus horarios por separado.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuánto cuesta entrar al Puente de los Suspiros?', a: 'Nada. Es un paso peatonal público y gratuito; no hay boletería para cruzar.' },
      { q: '¿Qué hago si el puente está cerrado cuando llego?', a: 'Puedes observar la pasarela desde los bordes de la quebrada y recorrer el barrio antiguo; si el cierre es por mantenimiento, conviene volver en otro momento.' },
      { q: '¿Hay que pagar si el paso está restringido?', a: 'No. El puente es un paso público y gratuito cuando está habilitado; un cierre temporal no implica cobro.' },
      { q: '¿Necesito reservar para cruzar el puente?', a: 'No. No existe reserva ni boletería; el cruce es libre dentro del uso general del espacio público.' },
      { q: '¿Cuál es el horario del puente?', a: 'No hay un horario único confirmado. Circulan dos referencias: el paso libre por el tablero y la atención con personal en ventanas del entorno, que puede citarse como 08:00 a 20:00.' },
      { q: '¿Por qué se habla de dos horarios?', a: 'Porque una referencia describe el paso libre por el tablero y la otra la atención con personal; son planos distintos que se confunden.' },
      { q: '¿Puedo cruzar el puente con silla de ruedas?', a: 'Depende del tramo. Revisa la guía de accesibilidad, donde se distingue el tablero, las calles de conexión y la Bajada de Baños.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Datos del puente y de su entorno; el uso y los horarios pueden variar.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos turísticos del distrito, entre ellos el puente.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del recurso y su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información del distrito para confirmar avisos y horarios.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['mejor-momento-para-visitar', 'visita-de-noche', 'accesibilidad', 'como-llegar-desde-miraflores'],
    tipo: 'guia'
  },
  {
    slug: 'mejor-momento-para-visitar',
    grupo: 'B',
    prioridad: 'P1',
    grupoTitulo: 'Antes de ir',
    titulo: 'Mejor momento para visitar el Puente de los Suspiros, Barranco',
    descripcion: 'Mañana, tarde y atardecer en el Puente de los Suspiros: qué cambia en la luz, la afluencia, el ruido y la fotografía en cada franja del día.',
    h1: 'Mejor momento para visitar el Puente de los Suspiros',
    entradilla:
      'No hay una única mejor hora para conocer el Puente de los Suspiros: cada franja del día ofrece una experiencia distinta. La mañana suele ser más tranquila, la tarde concentra más visitantes y el atardecer ofrece la luz más buscada por los fotógrafos. Esta guía describe qué cambia en luz, afluencia, ruido y fotografía en cada momento, para que elijas según lo que busques.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'manana',
        h2: 'La mañana: menos gente y luz pareja',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Por la mañana la quebrada de la Bajada de Baños amanece con una luz suave y relativamente pareja. La afluencia es menor que al mediodía, así que es más fácil detenerse en la pasarela y observar sin prisa. Si buscas una visita tranquila, este es un buen punto de partida.'
          },
          {
            tipo: 'parrafo',
            html: 'La luz de la mañana, sobre todo en la época de garúa, puede ser difusa y gris. Eso reduce los contrastes fuertes y ayuda a fotografiar detalles de la madera, aunque da a las imágenes un tono más apagado. Para caminar, las temperaturas son agradables y el barrio aún tiene poco movimiento.'
          },
          {
            tipo: 'lista',
            items: [
              'Afluencia: menor que al mediodía.',
              'Luz: suave y pareja; difusa si hay garúa.',
              'Ruido: más bajo, con el barrio aún despertando.',
              'Ideal para: visita tranquila y detalles de la estructura.'
            ]
          }
        ]
      },
      {
        id: 'tarde',
        h2: 'La tarde: más visitantes y actividad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'A medida que avanza el día llegan más visitantes y el entorno recupera actividad. La tarde concentra buena parte del movimiento, también en los cafés y restaurantes cercanos. Es el momento más animado, y por eso mismo el menos indicado si prefieres silencio.'
          },
          {
            tipo: 'parrafo',
            html: 'Con la luz más alta, los contrastes se acentúan y aparecen sombras marcadas sobre la madera. Para la fotografía eso puede ser un problema a mediodía, cuando la luz es dura, y una ventaja más tarde, cuando empieza a volverse cálida y lateral.'
          },
          {
            tipo: 'aviso',
            html: 'La afluencia varía según la temporada, los fines de semana y los feriados, y también cambia si hay mantenimiento o eventos en el barrio. Los patrones de esta guía son orientativos: confirma el contexto del día de tu visita.'
          }
        ]
      },
      {
        id: 'atardecer',
        h2: 'El atardecer: la franja más buscada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El atardecer es la franja más buscada, sobre todo por quien quiere fotografiar el puente y el barrio con luz cálida. La luz baja, dorada y lateral dibuja con más fuerza los materiales y las texturas. Es también cuando más gente se concentra en los miradores y puntos de vista del entorno.'
          },
          {
            tipo: 'parrafo',
            html: 'La contrapartida es la afluencia: al coincidir con la mejor luz, el atardecer reúne a más personas. Si tu objetivo es fotografiar sin aglomeraciones, conviene llegar con antelación y elegir un punto de vista estable. En la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> detallamos ángulos y recorridos.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Franja', 'Luz', 'Afluencia', 'Fotografía'],
            filas: [
              ['Mañana', 'Suave y pareja', 'Baja', 'Buena para detalles; tono apagado con garúa'],
              ['Mediodía', 'Alta y dura', 'Media-alta', 'Contrastes fuertes; sombras marcadas'],
              ['Tarde', 'Más cálida', 'Alta', 'Mejor que al mediodía, aún con luz amplia'],
              ['Atardecer', 'Baja y dorada', 'Máxima', 'La mejor luz del día']
            ]
          }
        ]
      },
      {
        id: 'afluencia-y-ruido',
        h2: 'Afluencia y ruido: qué esperar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La afluencia no depende solo de la hora, sino del día y de la época del año. Los fines de semana y los feriados reúnen más público; entre mayo y octubre, la garúa puede reducir el número de visitantes pero también complicar el piso de madera, que se vuelve más resbaladizo.'
          },
          {
            tipo: 'parrafo',
            html: 'El ruido acompaña a la afluencia: a más personas, más conversaciones y más movimiento en el barrio. Si buscas una visita sosegada, la primera hora de la mañana suele ser la más silenciosa; si buscas ambiente, la tarde y el atardecer concentran la vida del lugar.'
          }
        ]
      },
      {
        id: 'como-elegir',
        h2: 'Cómo elegir tu franja',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La elección depende de lo que quieras. Para tranquilidad, apunta a la mañana. Para ambiente, a la tarde. Para fotografía, al atardecer. Y si el clima no acompaña, recuerda que la experiencia cambia por completo, como explicamos en la <a href="/clima-y-garua/">guía de clima y garúa</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Tranquilidad: primera hora de la mañana.',
              'Ambiente del barrio: media tarde.',
              'Fotografía: atardecer, llegando con antelación.',
              'Cualquier franja: verifica horario y clima el mismo día.'
            ]
          }
        ]
      },
      {
        id: 'entre-semana-o-fin-de-semana',
        h2: 'Entre semana o fin de semana',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El día de la semana pesa tanto como la hora. Entre semana, sobre todo por la mañana, el barrio antiguo mantiene un ritmo tranquilo y el puente recibe menos visitantes. El fin de semana y los feriados, en cambio, el movimiento crece y el entorno se llena de paseantes.'
          },
          {
            tipo: 'parrafo',
            html: 'Si viajas en fin de semana, adelantar la visita a la mañana sigue siendo la mejor forma de encontrar espacio en la pasarela. Si puedes elegir, un día laborable te dará una experiencia más pausada sin renunciar a la luz de la tarde.'
          },
          {
            tipo: 'lista',
            items: [
              'Día laborable: menos afluencia, ritmo más tranquilo.',
              'Fin de semana: más visitantes, sobre todo por la tarde.',
              'Feriados: afluencia alta; llega temprano si quieres espacio.',
              'Cualquier día: la mañana es la franja más serena.'
            ]
          }
        ]
      },
      {
        id: 'plan-segun-tu-perfil',
        h2: 'Un plan según tu perfil',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'No todos buscan lo mismo. Un fotógrafo priorizará la luz; una familia, la calma; quien va de paso, la rapidez. Reconocer tu perfil ayuda a elegir la franja correcta sin dar vueltas.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Fotografía', texto: 'Atardecer, con llegada anticipada y un punto de vista ya elegido.' },
              { titulo: 'Familiar', texto: 'Primera mañana, recorrido corto y pausa en una plaza cercana.' },
              { titulo: 'Visita rápida', texto: 'Cualquier hora con luz; cruza, mira la quebrada y sigue.' },
              { titulo: 'Paseo tranquilo', texto: 'Mañana de día laborable, sin prisa y con tiempo para el barrio.' }
            ]
          }
        ]
      },
      {
        id: 'senales-de-afluencia',
        h2: 'Señales de que está lleno y cómo adaptarse',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'A veces la mejor hora no coincide con la que pensabas. Si al llegar ves grupos detenidos en la pasarela, colas en los accesos o el entorno muy concurrido, conviene adaptarse en lugar de insistir en el mismo plan.'
          },
          {
            tipo: 'lista',
            items: [
              'Si la pasarela está ocupada, cruza y sigue sin detenerte.',
              'Si el atardecer está saturado, elige un punto de vista lateral.',
              'Si el barrio está lleno, adelanta o retrasa la pausa.',
              'Vuelve a otra hora si la aglomeración no te deja disfrutar.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La afluencia cambia por temporada, fin de semana, feriados y eventos del barrio. Las señales descritas son orientativas y no permiten predecir con exactitud cuánta gente habrá ese día.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuál es la mejor hora para visitar el puente?', a: 'Depende de lo que busques: la mañana para tranquilidad, la tarde para ambiente y el atardecer para fotografía.' },
      { q: '¿Conviene ir en fin de semana?', a: 'Puede irse, pero hay más visitantes; si buscas calma, la mañana del fin de semana o un día laborable funcionan mejor.' },
      { q: '¿Cuánto tiempo basta para la visita?', a: 'El cruce es corto; entre 20 y 40 minutos permiten cruzar el puente y recorrer parte del barrio antiguo según tu ritmo.' },
      { q: '¿Qué franja eligen los fotógrafos?', a: 'El atardecer, por su luz baja y cálida; conviene llegar antes para asegurar un buen punto de vista.' },
      { q: '¿Cuándo hay menos gente?', a: 'Por lo general en la primera hora de la mañana y en días laborables, aunque la afluencia varía por temporada y por eventos.' },
      { q: '¿Vale la pena ir al atardecer?', a: 'Sí, ofrece la luz más cálida; a cambio, suele ser la franja con más visitantes.' },
      { q: '¿El clima cambia la experiencia?', a: 'Sí. Con garúa hay menos gente pero el piso de madera puede resbalar; en verano la luz suele ser más despejada.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito y su entorno urbano.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Descripción del puente y su entorno inmediato.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['fotos-y-atardecer', 'horarios-y-entrada', 'clima-y-garua', 'barranco-medio-dia'],
    tipo: 'guia'
  },
  {
    slug: 'fotos-y-atardecer',
    grupo: 'B',
    prioridad: 'P1',
    grupoTitulo: 'Antes de ir',
    titulo: 'Fotos y atardecer en el Puente de los Suspiros, Barranco',
    descripcion: 'Puntos de vista, ángulos, luz y un recorrido fotográfico por el Puente de los Suspiros y su entorno para captar el atardecer en Barranco.',
    h1: 'Fotografía y atardecer en el Puente de los Suspiros',
    entradilla:
      'El Puente de los Suspiros es uno de los rincones más fotografiados de Barranco. Su interés no está solo en la pasarela de madera, sino en cómo se relaciona con la quebrada, las barandas y el barrio antiguo. Esta guía reúne puntos de vista, ángulos, consideraciones de luz y un recorrido pensado para el atardecer, sin prometer resultados que dependan del clima.',
    actualizado: '2026-11-02',
    imagen: '/images/puente-ermita.jpg',
    imagenAlt: 'Vista del Puente de los Suspiros y su entorno en el barrio antiguo de Barranco, Lima',
    secciones: [
      {
        id: 'puntos-de-vista',
        h2: 'Puntos de vista sobre el puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El primer punto de vista es el propio tablero del puente: desde la pasarela se obtiene una vista de la quebrada y de las barandas en primer plano. Es el encuadre más directo y el que mejor resume el lugar para una fotografía de viaje.'
          },
          {
            tipo: 'parrafo',
            html: 'El segundo es el entorno del puente, en el barrio antiguo. Desde los bordes de la quebrada se ve la pasarela en perspectiva y se entiende su relación con las calles y las edificaciones cercanas. Ese encuadre suele funcionar mejor con luz lateral que con luz frontal.'
          },
          {
            tipo: 'parrafo',
            html: 'El tercero es el mirador más amplio hacia el mar y el malecón, que permite sumar contexto urbano a la fotografía. Para esa vista puede consultarse la <a href="/malecon-de-barranco/">guía del malecón de Barranco</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Sobre el tablero: barandas y quebrada en primer plano.',
              'Bordes de la quebrada: la pasarela en perspectiva.',
              'Hacia el malecón: contexto urbano y paisaje.',
              'Detalles: texturas de la madera y elementos de la iluminación.'
            ]
          }
        ]
      },
      {
        id: 'angulos',
        h2: 'Ángulos que funcionan',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En fotografía urbana, el ángulo cambia por completo la lectura de una escena. Un plano a la altura del ojo da una visión natural del puente; un ángulo bajo enfatiza la estructura de madera; y una vista lateral muestra la relación entre la pasarela y la quebrada.'
          },
          {
            tipo: 'parrafo',
            html: 'Como el espacio es reducido, conviene trabajar con distancias focales moderadas y ser respetuoso con el paso de otras personas. Evita bloquear la pasarela con trípodes en horas de mucha afluencia.'
          },
          {
            tipo: 'lista',
            items: [
              'Plano a la altura del ojo: lectura natural del puente.',
              'Ángulo bajo: realza la madera y las barandas.',
              'Vista lateral: muestra la quebrada y el entorno.',
              'Primeros planos: texturas y detalles de la estructura.'
            ]
          }
        ]
      },
      {
        id: 'luz-y-atardecer',
        h2: 'La luz del atardecer',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La luz del atardecer, baja y cálida, es la más apreciada para fotografiar el puente. Al caer el sol, la iluminación se vuelve lateral y dibuja mejor las texturas de la madera. Es también el momento en que el contraste con el cielo suele ser más atractivo.'
          },
          {
            tipo: 'parrafo',
            html: 'Con garúa, la luz se vuelve difusa y el cielo, gris. Eso da a las imágenes un carácter más sobrio y reduce las sombras duras. Si vas en busca de color, el verano ofrece cielos más despejados; en la <a href="/clima-y-garua/">guía de clima y garúa</a> explicamos qué esperar en cada temporada.'
          },
          {
            tipo: 'aviso',
            html: 'La calidad de la luz y la visibilidad del atardecer dependen del clima y de la fecha, y cambian de un día a otro. No hay forma de garantizar un atardecer despejado: verifica el pronóstico y ajusta tus expectativas.'
          }
        ]
      },
      {
        id: 'recorrido-fotografico',
        h2: 'Un recorrido para el atardecer',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un recorrido fotográfico sensato consiste en empezar por el entorno para llegar al puente cuando la luz sea mejor. Primero se documentan los encuadres laterales; después, el tablero; y al final, la vista amplia hacia el malecón.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Empieza temprano', texto: 'Llega con antelación para elegir punto de vista antes de que se llene.' },
              { titulo: 'Recorre el entorno', texto: 'Haz los encuadres laterales y de contexto con luz amplia.' },
              { titulo: 'Cruza el tablero', texto: 'Reserva el encuadre más directo para el puente.' },
              { titulo: 'Termina hacia el mar', texto: 'Cierra con la vista amplia cuando la luz sea cálida.' }
            ]
          }
        ]
      },
      {
        id: 'consejos',
        h2: 'Consejos prácticos de fotografía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Más allá del equipo, lo que más ayuda es la paciencia y el respeto por el espacio. El puente es pequeño y compartido: ceder el paso y no permanecer demasiado tiempo en un mismo punto mejora la experiencia de todos, incluida la del fotógrafo.'
          },
          {
            tipo: 'lista',
            items: [
              'Lleva una batería cargada y evita depender de una sola toma.',
              'Considera un paño para limpiar la lente si hay garúa.',
              'Usa el modo de ráfaga al atardecer, cuando la luz cambia rápido.',
              'Respeta el paso peatonal y a los demás visitantes.'
            ]
          }
        ]
      },
      {
        id: 'equipo-recomendado',
        h2: 'Qué equipo llevar',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'No hace falta un equipo profesional. Con un teléfono actual o una cámara compacta se logran buenos encuadres del puente y su entorno, porque lo decisivo es la luz y el punto de vista, no el tamaño del equipo.'
          },
          {
            tipo: 'lista',
            items: [
              'Teléfono o cámara compacta: suficientes para el puente y la quebrada.',
              'Distancia focal moderada: el espacio es reducido.',
              'Paño de microfibra: útil si hay garúa o humedad en la lente.',
              'Batería cargada: la luz del atardecer cambia rápido y no conviene quedarse sin energía.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Evita montar trípodes o accesorios voluminosos sobre la pasarela en horas de mucha afluencia: el espacio es estrecho y compartido. La prioridad es no bloquear el paso.'
          }
        ]
      },
      {
        id: 'etiqueta-fotografica',
        h2: 'Etiqueta fotográfica en un espacio compartido',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El puente es un paso público antes que un escenario. Fotografiar sin estorbar forma parte de la experiencia: cede el paso, no ocupes el centro de la pasarela y evita dirigir a desconocidos para una toma.'
          },
          {
            tipo: 'lista',
            items: [
              'Cede el paso a quien solo quiere cruzar.',
              'No fotografíes a personas de forma invasiva sin su consentimiento.',
              'Aparta el equipo cuando alguien necesite pasar.',
              'No permanezcas más de lo necesario en un mismo punto.'
            ]
          }
        ]
      },
      {
        id: 'errores-comunes',
        h2: 'Errores comunes al fotografiar el puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Varios resultados decepcionantes se repiten entre quienes fotografían el puente por primera vez. Reconocerlos de antemano ahorra tiempo y mejora las imágenes sin necesidad de más equipo.'
          },
          {
            tipo: 'lista',
            items: [
              'Llegar justo al atardecer y no encontrar buen sitio: llega antes.',
              'Encuadrar solo la pasarela y perder la quebrada: incluye el entorno.',
              'Ignorar la humedad en la lente: lleva un paño.',
              'Forzar el color cuando el cielo está gris: acepta la luz real.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los resultados dependen del clima, la hora y la afluencia del día; ningún truco garantiza una toma concreta, así que plantea la salida con paciencia y flexibilidad.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Dónde se toman las mejores fotos del puente?', a: 'Desde el propio tablero y desde los bordes de la quebrada; la vista amplia hacia el malecón añade contexto.' },
      { q: '¿Qué equipo necesito para fotografiar el puente?', a: 'Basta un teléfono o una cámara compacta; lo importante es la luz y el punto de vista, no el equipo.' },
      { q: '¿Cómo evito estorbar mientras fotografío?', a: 'Cede el paso, no ocupes el centro de la pasarela y aparta el equipo cuando alguien necesite cruzar.' },
      { q: '¿Puedo fotografiar personas en el puente?', a: 'Conviene ser respetuoso: evita tomas invasivas de desconocidos y pide consentimiento si la persona es protagonista.' },
      { q: '¿Cuándo hay mejor luz para fotografiar?', a: 'Al atardecer, con luz baja, cálida y lateral; en época de garúa, la luz es más difusa y gris.' },
      { q: '¿Necesito equipo profesional?', a: 'No. Con un teléfono o una cámara compacta se obtienen buenos encuadres del puente y su entorno.' },
      { q: '¿Puedo usar trípode sobre el puente?', a: 'El espacio es reducido; evita bloquear la pasarela y respeta el paso de los demás visitantes.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito que enmarcan el recorrido.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Descripción del puente y su entorno inmediato.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' }
    ],
    relacionadas: ['mejor-momento-para-visitar', 'atardecer-y-cena', 'malecon-de-barranco', 'leyenda-del-deseo'],
    tipo: 'guia'
  },
  {
    slug: 'visita-de-noche',
    grupo: 'B',
    prioridad: 'P1',
    grupoTitulo: 'Antes de ir',
    titulo: 'Visita de noche al Puente de los Suspiros, Barranco',
    descripcion: 'Qué cambia en una visita nocturna al Puente de los Suspiros: la iluminación renovada en 2026, la afluencia, cómo volver y precauciones en la quebrada.',
    h1: 'Visita de noche al Puente de los Suspiros',
    entradilla:
      'De noche, el Puente de los Suspiros cambia de carácter: la iluminación renovada en las obras de 2026 le da una presencia distinta y el barrio antiguo se vuelve más silencioso. Al mismo tiempo, la oscuridad y la humedad piden precauciones, sobre todo en los desniveles de la Bajada de Baños. Esta guía explica qué esperar de noche y qué conviene evitar.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'iluminacion-2026',
        h2: 'La iluminación renovada en 2026',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Una de las mejoras de la intervención de 2026 fue la <strong>renovación de la iluminación</strong>. Las notas de prensa que informaron de la reapertura mencionan la recuperación de la madera y la nueva luz del puente y su entorno. Ese cambio mejora la visibilidad nocturna y da a la pasarela una imagen más cuidada.'
          },
          {
            tipo: 'parrafo',
            html: 'Conviene, sin embargo, no exagerar. Una mejor iluminación no convierte la quebrada en un paseo totalmente diáfano: hay tramos con menos luz y escalones que exigen atención. La propia <a href="/restauracion-2026/">guía de la restauración de 2026</a> repasa qué se recuperó en esas obras.'
          },
          {
            tipo: 'lista',
            items: [
              'Mejora documentada: iluminación renovada en 2026.',
              'Efecto: mayor visibilidad del puente y su entorno.',
              'Límite: hay tramos oscuros y desniveles que exigen cuidado.'
            ]
          }
        ]
      },
      {
        id: 'afluencia-nocturna',
        h2: 'Afluencia nocturna y ambiente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La noche suele ser más tranquila que la tarde, aunque no siempre. Los fines de semana y los días festivos concentran más actividad en el barrio, con bares y restaurantes abiertos. La afluencia nocturna depende mucho del día y de la temporada, igual que en el resto del barrio.'
          },
          {
            tipo: 'parrafo',
            html: 'Es útil recordar que la zona es conocida por su vida nocturna y que buena parte de los locales del entorno están a pocos minutos. Para orientarte sobre opciones, revisa la <a href="/bares-y-pisco/">guía de bares y pisco</a>. El movimiento del barrio, no obstante, no equivale a seguridad garantizada en cada rincón.'
          },
          {
            tipo: 'aviso',
            html: 'Los horarios de locales, la afluencia y hasta el alumbrado pueden variar según el día y el mantenimiento. No des nada por sentado de noche: verifica el estado del entorno y evita zonas con poca luz.'
          }
        ]
      },
      {
        id: 'como-volver',
        h2: 'Cómo volver al alojamiento',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Antes de quedarte hasta tarde, define cómo volverás a tu alojamiento. Barranco tiene buena conexión con el resto de Lima, y desde el barrio antiguo se puede regresar a pie a las avenidas principales o usar transporte por aplicación. La <a href="/como-llegar-desde-miraflores/">guía para llegar desde Miraflores</a> ayuda a situar las rutas.'
          },
          {
            tipo: 'parrafo',
            html: 'Si vienes en transporte público o por aplicación, conviene fijar un punto de encuentro en una vía iluminada y concurrida, no en medio de la quebrada. Así el regreso es más ordenado y previsible, sobre todo si vas en grupo.'
          },
          {
            tipo: 'lista',
            items: [
              'Define el regreso antes de llegar.',
              'Usa una vía principal e iluminada como punto de encuentro.',
              'Evita quedarte en solitario en tramos oscuros de la quebrada.',
              'Comparte tu ubicación si vuelves caminando.'
            ]
          }
        ]
      },
      {
        id: 'precauciones',
        h2: 'Precauciones de noche',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La noche añade riesgos que de día no se ven: menos luz, superficies húmedas y pasos irregulares. La Bajada de Baños tiene desniveles y escalones, y con la humedad de la garúa el piso puede resbalar. Caminar con calma y con calzado adecuado reduce buena parte del problema.'
          },
          {
            tipo: 'aviso',
            html: 'El piso de madera y los escalones de la quebrada pueden estar húmedos o resbaladizos, especialmente en época de garúa. Extremar la precaución de noche es imprescindible; revisa también la <a href="/clima-y-garua/">guía de clima y garúa</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Ilumina tu paso: usa la linterna del teléfono si hace falta.',
              'Calzado con buen agarre, nunca suela lisa.',
              'Baja despacio los escalones y usa las barandas.',
              'No te apoyes en estructuras o barandas que parezcan inestables.'
            ]
          }
        ]
      },
      {
        id: 'que-no-hacer',
        h2: 'Qué no hacer de noche en la quebrada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Hay comportamientos que conviene evitar de noche: bajar la quebrada sin necesidad, internarse en tramos oscuros o permanecer solo en rincones con poca visibilidad. El puente se disfruta mejor como parte de un recorrido breve y bien iluminado, no como una incursión a oscuras.'
          },
          {
            tipo: 'lista',
            items: [
              'No bajes escaleras sin luz ni sin compañía.',
              'No dejes objetos a la vista ni descuidados.',
              'No cruces el puente de forma imprudente por hacer una foto de noche.',
              'No te alejes del entorno iluminado del barrio antiguo.'
            ]
          }
        ]
      },
      {
        id: 'seguridad-urbana',
        h2: 'Seguridad urbana de noche',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Como en cualquier zona de vida nocturna, en Barranco conviene aplicar el sentido común: mantén tus pertenencias a la vista, evita mostrar objetos de valor y muévete por calles con gente. El ambiente animado del barrio no sustituye las precauciones básicas.'
          },
          {
            tipo: 'lista',
            items: [
              'Lleva solo lo necesario: evita joyas y equipos a la vista.',
              'Mantén el móvil y la cartera en un bolsillo interior.',
              'Muévete por vías concurridas e iluminadas.',
              'Evita caminar solo por tramos vacíos o mal iluminados.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La seguridad percibida cambia según el día, la hora y los eventos del barrio, y <strong>no admite garantías absolutas</strong>. Informarte en el alojamiento sobre la zona y volver en grupo reduce riesgos. Estos consejos son orientativos y no reemplazan las recomendaciones de las autoridades locales.'
          }
        ]
      },
      {
        id: 'cuando-evitar-la-noche',
        h2: 'Cuándo conviene evitar la visita nocturna',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Hay situaciones en las que la visita de noche aporta poco. Si hay garúa intensa, si vas con niños pequeños o si la zona tiene poca gente esa noche, es mejor dejar el puente para una franja de día y reservar la noche para un plan en local cerrado.'
          },
          {
            tipo: 'lista',
            items: [
              'Con garúa y piso resbaladizo, la quebrada pierde atractivo y suma riesgo.',
              'Con niños pequeños, la falta de luz complica el control del grupo.',
              'Si el barrio está muy tranquilo, mejor no quedarse en la quebrada.',
              'Si vuelves solo y tarde, prioriza trayectos cortos e iluminados.'
            ]
          }
        ]
      },
      {
        id: 'que-llevar-de-noche',
        h2: 'Qué llevar en una visita nocturna',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'De noche, lo que llevas importa más que de día. La prioridad no es la comodidad, sino la seguridad: buena visibilidad, manos libres y pertenencias resguardadas.'
          },
          {
            tipo: 'lista',
            items: [
              'Una prenda ligera: la humedad se siente más al caer la noche.',
              'Calzado con buen agarre para escalones y piso húmedo.',
              'Teléfono con batería: sirve de linterna y de contacto.',
              'Lo esencial en el bolsillo: evita bolsos abiertos.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Las condiciones de la noche varían según el clima y el mantenimiento del alumbrado; lleva lo necesario por si algún tramo está más oscuro de lo previsto y evita depender de la iluminación en todo el trayecto.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Se puede visitar el puente de noche?', a: 'Sí, el entorno del barrio tiene actividad nocturna, pero conviene extremar precauciones por la falta de luz y las superficies húmedas.' },
      { q: '¿Es seguro caminar de noche por Barranco?', a: 'Es una zona con vida nocturna, pero conviene aplicar precauciones básicas: moverse por calles concurridas, cuidar las pertenencias y evitar tramos oscuros y solitarios.' },
      { q: '¿Qué llevo en una visita nocturna?', a: 'Lo imprescindible: calzado con agarre, una prenda ligera y, si hace falta, la linterna del teléfono. Evita objetos de valor a la vista.' },
      { q: '¿Cuándo es mejor no ir de noche al puente?', a: 'Con garúa intensa, con niños pequeños o si la zona está muy tranquila; en esos casos conviene una visita de día.' },
      { q: '¿La iluminación de 2026 mejoró la visita nocturna?', a: 'Sí, la renovación de la iluminación forma parte de las mejoras reportadas, aunque hay tramos oscuros y desniveles que exigen atención.' },
      { q: '¿Es seguro volver de noche al alojamiento?', a: 'Depende de la zona y del horario; usa vías iluminadas, fija un punto de encuentro y evita tramos oscuros y solitarios.' },
      { q: '¿Qué debo evitar de noche en la quebrada?', a: 'Bajar escaleras sin luz o sin compañía, internarte en rincones oscuros y permanecer solo en tramos con poca visibilidad.' }
    ],
    fuentes: [
      { titulo: 'Puente de los Suspiros reabrió tras seis meses de trabajos (Andina)', texto: 'Nota del 21 de agosto de 2026 sobre la reapertura al paso peatonal.', href: 'https://andina.pe/agencia/galeria-puente-los-suspiros-reabrio-tras-seis-meses-trabajos-conservacion-sus-150-anos-30238.aspx' },
      { titulo: 'MINCETUR recupera el histórico Puente de los Suspiros (El Peruano)', texto: 'Nota del 29 de agosto de 2026 que cita a MINCETUR y la estructura reforzada.', href: 'https://elperuano.pe/noticia/303615-mincetur-recupera-historico-puente-de-los-suspiros-que-ahora-luce-una-estructura-reforzada' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información del distrito para verificar el estado del entorno.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['horarios-y-entrada', 'fotos-y-atardecer', 'atardecer-y-cena', 'como-llegar-desde-miraflores'],
    tipo: 'guia'
  },
  {
    slug: 'con-ninos',
    grupo: 'B',
    prioridad: 'P2',
    grupoTitulo: 'Antes de ir',
    titulo: 'El Puente de los Suspiros con niños, Barranco, Lima',
    descripcion: 'Cómo visitar el Puente de los Suspiros con niños: recorridos cortos, puntos de descanso, carritos de bebé, escalones y recomendaciones de seguridad.',
    h1: 'El Puente de los Suspiros con niños',
    entradilla:
      'Visitar el Puente de los Suspiros con niños es sencillo si se ajustan las expectativas: es un paseo corto, no una excursión. La clave está en el recorrido breve, los puntos de descanso y una atención especial a los escalones y desniveles de la quebrada. Esta guía reúne recomendaciones prácticas para una visita familiar sin sobresaltos.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'recorrido-corto',
        h2: 'Un recorrido corto y bien pensado',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El puente en sí se cruza en pocos minutos, así que un recorrido familiar no debería depender de la pasarela sino del entorno. Un paseo breve por el barrio antiguo, con el puente como centro, funciona mejor que un plan largo con muchos puntos.'
          },
          {
            tipo: 'parrafo',
            html: 'Para los niños, el atractivo suele estar en la experiencia de cruzar una pasarela de madera y mirar la quebrada. Mantener el recorrido corto ayuda a que la visita termine antes del cansancio y a que quede como un buen recuerdo.'
          },
          {
            tipo: 'lista',
            items: [
              'Duración sugerida: un paseo breve por el barrio antiguo.',
              'Centro del recorrido: el puente y su entorno inmediato.',
              'Evita planes largos: es una visita corta, no una excursión.',
              'Deja margen para imprevistos y pausas.'
            ]
          }
        ]
      },
      {
        id: 'puntos-de-descanso',
        h2: 'Puntos de descanso',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Los puntos de descanso importan más de lo que parece. En el entorno del puente hay plazas, cafés y bancas donde hacer una pausa, tomar algo y recuperar energía. Alternar tramos de caminata con descansos mantiene el ánimo de los más pequeños.'
          },
          {
            tipo: 'parrafo',
            html: 'Buenos lugares de pausa son la <a href="/plazuela-chabuca-granda/">Plazuela Chabuca Granda</a> y el <a href="/parque-municipal-barranco/">Parque Municipal de Barranco</a>, ambos a poca distancia. Para una idea más amplia de la zona, consulta la <a href="/barranco-en-familia/">guía de Barranco en familia</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Plazuela Chabuca Granda: espacio pequeño y cercano.',
              'Parque Municipal de Barranco: área abierta para una pausa.',
              'Cafés del entorno: útiles para descansar y comer algo.',
              'Bancas del barrio: pausas cortas entre tramos.'
            ]
          }
        ]
      },
      {
        id: 'carritos-y-escalones',
        h2: 'Carritos de bebé, escalones y desniveles',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El punto más delicado es la combinación de carritos de bebé, escalones y desniveles. La quebrada de la Bajada de Baños no es un recorrido llano: hay escaleras y pendientes. Con carrito, conviene planificar solo los tramos llanos del barrio antiguo y evitar las bajadas de escaleras.'
          },
          {
            tipo: 'aviso',
            html: 'No hay datos oficiales que garanticen un recorrido completo apto para carrito o silla de ruedas. Antes de ir, verifica sobre el terreno qué tramos son llanos y cuáles tienen escalones; la <a href="/accesibilidad/">guía de accesibilidad</a> detalla esta diferencia.'
          },
          {
            tipo: 'lista',
            items: [
              'Escalones: presentes en la Bajada de Baños.',
              'Desniveles: la quebrada no es un recorrido plano.',
              'Con carrito: limita la ruta a los tramos llanos del barrio.',
              'Con porta bebé: puede ser más práctico que el carrito en tramos con escaleras.'
            ]
          }
        ]
      },
      {
        id: 'seguridad',
        h2: 'Recomendaciones de seguridad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con niños, la seguridad se centra en tres cosas: no correr sobre el piso de madera, no subirse a las barandas y no asomarse de forma imprudente. Son indicaciones simples que evitan la mayoría de incidentes en un espacio peatonal estrecho.'
          },
          {
            tipo: 'parrafo',
            html: 'Conviene además tener en cuenta la afluencia: en horas concurridas, mantener a los niños cerca y acordar un punto de encuentro por si alguien se separa. Un teléfono cargado y una referencia visual clara del lugar ayudan en cualquier salida.'
          },
          {
            tipo: 'lista',
            items: [
              'No correr sobre la pasarela de madera.',
              'No subirse ni sentarse en las barandas.',
              'Mantener a los niños cerca en horas de mucha afluencia.',
              'Acordar un punto de encuentro delante de la quebrada.'
            ]
          }
        ]
      },
      {
        id: 'plan-familiar',
        h2: 'Un plan familiar que funciona',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un buen plan familiar combina una visita temprano, cuando hay menos gente, con una pausa de descanso en el entorno. Si el clima no acompaña, mejor tener un plan alternativo, como se propone en la <a href="/que-hacer-en-barranco-con-garua/">guía para días de garúa</a>.'
          },
          {
            tipo: 'lista',
            items: [
              'Visita temprano para evitar aglomeraciones.',
              'Alterna caminata y descanso.',
              'Lleva agua y una prenda ligera por si cambia el clima.',
              'Ten un plan alternativo para días de garúa.'
            ]
          }
        ]
      },
      {
        id: 'que-llevar-con-ninos',
        h2: 'Qué llevar en la salida con niños',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Una salida corta con niños se resuelve con poco: agua, una prenda ligera y calzado cómodo con buen agarre. La humedad de la costa y los escalones hacen que el calzado sea más importante de lo que parece.'
          },
          {
            tipo: 'lista',
            items: [
              'Agua y un pequeño tentempié para la pausa.',
              'Una capa ligera: el clima puede cambiar en poco tiempo.',
              'Calzado cerrado con buen agarre, no suelas lisas.',
              'Si llevas bebé: porta bebé en tramos con escaleras.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Con garúa, el piso de madera y los escalones pueden resbalar. Si llueve de forma persistente, considera cambiar el paseo por un plan bajo techo y dejarlo para otro día.'
          }
        ]
      },
      {
        id: 'actividades-cerca-con-ninos',
        h2: 'Actividades y alternativas cerca',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Alrededor del puente hay opciones que alargan la salida sin cansar a los niños. Lo útil es combinarlas en un recorrido corto, con pausas, y no encadenar demasiados puntos en un mismo día.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Plazas cercanas', texto: 'La Plazuela Chabuca Granda y el Parque Municipal sirven de pausa y espacio abierto.' },
              { titulo: 'Murales', texto: 'Los <a href="/murales-street-art-barranco/">murales del barrio</a> dan un paseo visual entretenido para los más pequeños.' },
              { titulo: 'Cafés y heladerías', texto: 'Una parada para comer algo ayuda a recuperar energía.' },
              { titulo: 'Miradores', texto: 'Un punto alto con vista al mar puede cerrar la salida.' }
            ]
          }
        ]
      },
      {
        id: 'comidas-y-pausas-con-ninos',
        h2: 'Comidas y pausas con niños',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con niños, una parada para comer cambia por completo el ánimo de la salida. Planear la visita alrededor de una pausa evita que el cansancio y el hambre arruinen la experiencia al final del recorrido.'
          },
          {
            tipo: 'lista',
            items: [
              'Haz la pausa antes de que aparezca el cansancio.',
              'Elige un local cercano y con espacio para sentarse.',
              'Lleva agua y un tentempié por si la pausa tarda.',
              'Deja el tramo del puente para antes de la comida.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Los horarios y la disponibilidad de los locales del entorno varían según el día y la temporada; conviene verificar antes si el lugar que tienes en mente abre a la hora en que piensas ir.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Es un buen paseo para niños pequeños?', a: 'Sí, si se plantea como un recorrido corto por el barrio antiguo, con pausas y cuidado en los escalones y desniveles.' },
      { q: '¿Qué debo llevar para una visita con niños?', a: 'Agua, una prenda ligera, calzado con buen agarre y, si llevas bebé, un porta bebé para los tramos con escaleras.' },
      { q: '¿Qué actividades cercanas funcionan con niños?', a: 'Recorrer plazas cercanas, ver los murales del barrio, hacer una parada en un café o subir a un mirador del entorno.' },
      { q: '¿Qué hago con niños si hay garúa?', a: 'Cambia a un plan bajo techo y deja el paseo por la quebrada para un día más seco; el piso de madera puede resbalar.' },
      { q: '¿Puedo llevar carrito de bebé?', a: 'Solo por los tramos llanos. La Bajada de Baños tiene escalones y desniveles, así que conviene evitar las bajadas.' },
      { q: '¿Qué precauciones de seguridad son importantes?', a: 'No correr sobre la madera, no subirse a las barandas, mantener a los niños cerca y acordar un punto de encuentro.' },
      { q: '¿Cuándo conviene ir con niños?', a: 'Por la mañana suele haber menos gente, lo que facilita el control del grupo y una visita más tranquila.' }
    ],
    fuentes: [
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito, entre ellos las plazas y el puente.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Descripción del puente y de la quebrada de la Bajada de Baños.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Información del distrito para planificar la visita familiar.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['accesibilidad', 'barranco-en-familia', 'que-hacer-en-barranco-con-garua', 'horarios-y-entrada'],
    tipo: 'guia'
  },
  {
    slug: 'accesibilidad',
    grupo: 'B',
    prioridad: 'P0',
    grupoTitulo: 'Antes de ir',
    titulo: 'Accesibilidad en el Puente de los Suspiros, Barranco, Lima',
    descripcion: 'Accesibilidad del Puente de los Suspiros: qué esperar en el tablero, en las calles de conexión y en la Bajada de Baños, y alternativas de observación sin escaleras.',
    h1: 'Accesibilidad en el Puente de los Suspiros',
    entradilla:
      'La accesibilidad del Puente de los Suspiros no se puede resumir en una sola afirmación. Conviene distinguir tres planos: el <strong>tablero del puente</strong>, las <strong>calles de conexión</strong> del barrio y la <strong>Bajada de Baños</strong>, donde se concentran los desniveles y escalones. Esta guía los separa con claridad y advierte que faltan datos oficiales de accesibilidad, por lo que el visitante debe verificar la situación en el lugar.',
    actualizado: '2026-11-02',
    imagen: '/images/bajada-de-banos.jpg',
    imagenAlt: 'Escalones y desniveles de la Bajada de Baños, en Barranco, Lima',
    secciones: [
      {
        id: 'tablero-del-puente',
        h2: 'El tablero del puente',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>tablero del puente</strong> es la pasarela peatonal de madera que cruza la quebrada. Se accede a pie desde los extremos y su paso es corto. Sobre el propio tablero el recorrido es horizontal, pero llegar a él implica, según el lado, tramos con escalones o pendientes.'
          },
          {
            tipo: 'parrafo',
            html: 'Es decir: cruzar la pasarela puede ser llano, pero el conjunto del trayecto no lo es. Por eso no afirmamos que la ruta completa sea apta para sillas de ruedas. La experiencia depende del punto de partida y del trayecto elegido, no solo del puente en sí.'
          },
          {
            tipo: 'lista',
            items: [
              'Tablero: pasarela de madera, recorrido corto y horizontal.',
              'Acceso: se llega a pie desde los extremos de la quebrada.',
              'Condición: el puente en sí no garantiza que el trayecto completo sea llano.',
              'Detalle: según el lado, el acceso puede incluir escalones o pendientes.'
            ]
          }
        ]
      },
      {
        id: 'calles-de-conexion',
        h2: 'Las calles de conexión del barrio',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Las <strong>calles de conexión</strong> del barrio antiguo son, en general, más amables que la quebrada: veredas y tramos llanos que permiten acercarse al entorno del puente. Recorrer el barrio por estas calles es la forma más sencilla de llegar cerca sin afrontar escaleras grandes.'
          },
          {
            tipo: 'parrafo',
            html: 'Aun así, el barrio conserva desniveles y veredas irregulares, propias de una zona antigua con topografía quebrada. No conviene describirlas como totalmente accesibles: son, en la práctica, el tramo más cómodo, no un recorrido garantizado de principio a fin.'
          },
          {
            tipo: 'lista',
            items: [
              'Ventaja: veredas y tramos llanos para acercarse al entorno.',
              'Precaución: veredas irregulares y desniveles propios del barrio antiguo.',
              'Recomendación: usa estas calles para llegar cerca sin bajar escaleras.'
            ]
          }
        ]
      },
      {
        id: 'bajada-de-banos',
        h2: 'La Bajada de Baños',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>Bajada de Baños</strong> es el tramo más exigente. Tiene desniveles, escalones y, con la garúa, superficies resbaladizas. Es la parte donde la accesibilidad se complica más, y por eso no se debe presentar como un recorrido apto para sillas de ruedas.'
          },
          {
            tipo: 'parrafo',
            html: 'Si tu objetivo es bajar por la quebrada, hazlo con calma y con calzado adecuado. Si tu objetivo es solo ver el puente, no es necesario bajar: existen alternativas de observación sin escaleras, que describimos más abajo.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Plano', 'Qué esperar', '¿Apto para silla de ruedas?'],
            filas: [
              ['Tablero del puente', 'Pasarela corta y horizontal; el acceso puede tener escalones', 'No se puede afirmar sin verificar el trayecto'],
              ['Calles de conexión', 'Veredas y tramos llanos, con irregularidades', 'Parcialmente; es el tramo más cómodo, no garantizado'],
              ['Bajada de Baños', 'Desniveles, escalones y piso resbaladizo con garúa', 'No se debe afirmar que sea apta']
            ]
          }
        ]
      },
      {
        id: 'observacion-sin-escaleras',
        h2: 'Observación sin bajar escaleras',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Quien quiera ver el puente sin bajar escaleras puede quedarse en las calles del barrio antiguo y observar la pasarela desde los bordes. La vista en perspectiva desde el entorno muestra la quebrada y el puente sin necesidad de descender.'
          },
          {
            tipo: 'parrafo',
            html: 'También funcionan los puntos altos del barrio y el malecón cercano, desde donde se obtiene una vista amplia del paisaje. Para orientarte, revisa la <a href="/ruta-sin-escaleras/">guía de ruta sin escaleras</a> y la <a href="/malecon-de-barranco/">guía del malecón de Barranco</a>.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Quédate en el barrio alto', texto: 'Observa la pasarela desde los bordes de la quebrada, sin bajar.' },
              { titulo: 'Busca un punto con vista', texto: 'Los puntos altos del entorno ofrecen perspectiva sin escaleras.' },
              { titulo: 'Elige calles llanas', texto: 'Acércate por las vías más planas del barrio antiguo.' },
              { titulo: 'Verifica en el lugar', texto: 'Comprueba sobre el terreno qué tramos tienen escalones.' }
            ]
          }
        ]
      },
      {
        id: 'datos-pendientes',
        h2: 'Faltan datos oficiales de accesibilidad',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Un punto que conviene decir con claridad: <strong>faltan datos oficiales de accesibilidad</strong> para el puente y su entorno. Las fichas y guías disponibles describen el puente como recurso turístico y patrimonial, pero no detallan un recorrido accesible completo.'
          },
          {
            tipo: 'aviso',
            html: 'No existe, en las fuentes consultadas, una certificación oficial de accesibilidad del recorrido. La información de esta guía es orientativa y puede cambiar por obras o mantenimiento; <strong>verifica la accesibilidad en el lugar</strong> antes de planificar una visita con silla de ruedas o movilidad reducida.'
          },
          {
            tipo: 'parrafo',
            html: 'Esa falta de datos no es un detalle menor: significa que cada visitante debe comprobar la situación real. Si viajas con silla de ruedas, te sugerimos llamar con antelación a la municipalidad o consultar a tu alojamiento y confirmar el estado de los accesos el mismo día.'
          }
        ]
      },
      {
        id: 'preguntas-antes-de-ir',
        h2: 'Preguntas que conviene hacer antes de ir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Si viajas con silla de ruedas o movilidad reducida, la información disponible no permite planificar con certeza. Lo más útil es preguntar antes por el estado concreto de los accesos y confirmar el mismo día.'
          },
          {
            tipo: 'pasos',
            items: [
              { titulo: 'Consulta al alojamiento', texto: 'Pregunta por el estado real de accesos y veredas del entorno.' },
              { titulo: 'Usa el canal municipal', texto: 'Escribe a la municipalidad para confirmar el tramo que te interesa.' },
              { titulo: 'Define tu punto de llegada', texto: 'Decide si necesitas llegar al tablero o basta con verlo desde el barrio alto.' },
              { titulo: 'Confirma el mismo día', texto: 'Verifica el estado de los accesos justo antes de salir.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'No existe una certificación oficial conocida que garantice un recorrido accesible completo. Todo dato que encuentres, incluido el de esta guía, es <strong>orientativo</strong> y puede cambiar por obras o mantenimiento.'
          }
        ]
      },
      {
        id: 'movilidad-reducida',
        h2: 'Consejos prácticos con movilidad reducida',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cuando la movilidad es reducida, el objetivo realista no suele ser bajar a la quebrada, sino acercarse lo suficiente para ver el puente. Planificar en torno a ese objetivo evita frustraciones y trayectos innecesarios.'
          },
          {
            tipo: 'lista',
            items: [
              'Prioriza el barrio alto: la vista al puente desde arriba evita escalones.',
              'Elige veredas llanas y tramos cortos entre paradas.',
              'Evita la Bajada de Baños si no necesitas bajar a la quebrada.',
              'Ve acompañado y con tiempo, para adaptar la ruta según el terreno.'
            ]
          }
        ]
      },
      {
        id: 'planificar-con-datos-incompletos',
        h2: 'Planificar con información incompleta',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Cuando no hay datos oficiales detallados, planificar consiste en reducir la incertidumbre. En lugar de fijar un único plan, conviene preparar una ruta principal y una alternativa, y aceptar que habrá que ajustar sobre el terreno.'
          },
          {
            tipo: 'lista',
            items: [
              'Consulta varias fuentes y contrasta lo que dicen.',
              'Prepara una ruta principal y una alternativa sin escaleras.',
              'Lleva un plan para no depender de bajar a la quebrada.',
              'Confirma el estado de los accesos el mismo día.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'La ausencia de datos oficiales no se resuelve con suposiciones: si la accesibilidad es determinante para tu visita, confirma directamente con la municipalidad y con tu alojamiento antes de viajar.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿El puente es accesible para sillas de ruedas?', a: 'No se puede afirmar que la ruta completa sea apta. El tablero es corto, pero los accesos y la Bajada de Baños tienen escalones y desniveles.' },
      { q: '¿A quién puedo preguntar por la accesibilidad?', a: 'A tu alojamiento y a los canales oficiales de la municipalidad; conviene confirmar el estado concreto de los accesos antes de salir.' },
      { q: '¿Es necesario bajar a la quebrada para ver el puente?', a: 'No. Desde el barrio alto y los bordes de la quebrada se observa la pasarela sin necesidad de bajar escalones.' },
      { q: '¿El recorrido está certificado como accesible?', a: 'En las fuentes consultadas no hay una certificación oficial de un recorrido accesible completo; la información es orientativa.' },
      { q: '¿Puedo ver el puente sin bajar escaleras?', a: 'Sí. Desde las calles llanas del barrio antiguo y los puntos altos del entorno se observa la pasarela sin descender por la quebrada.' },
      { q: '¿Hay datos oficiales de accesibilidad?', a: 'En las fuentes consultadas no hay una certificación oficial del recorrido; la información es orientativa y debe verificarse en el lugar.' },
      { q: '¿Qué tramo es más exigente?', a: 'La Bajada de Baños, por sus desniveles, escalones y superficies resbaladizas con la garúa.' }
    ],
    fuentes: [
      { titulo: 'Ficha municipal del Puente de los Suspiros', texto: 'Descripción del puente y de la quebrada de la Bajada de Baños.', href: 'https://www.gob.pe/institucion/munibarranco/campa%C3%B1as/98478-puente-de-los-suspiros-bridge-of-sighs' },
      { titulo: 'Barranco y sus atractivos (Municipalidad de Barranco)', texto: 'Atractivos del distrito y su entorno inmediato.', href: 'https://munibarranco.gob.pe/portal/atractivos-turisticos/' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del recurso y su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Municipalidad de Barranco (portal institucional)', texto: 'Canal para consultar avisos y el estado de los accesos.', href: 'https://www.gob.pe/munibarranco' }
    ],
    relacionadas: ['con-ninos', 'ruta-sin-escaleras', 'bajada-de-banos', 'horarios-y-entrada'],
    tipo: 'guia'
  },
  {
    slug: 'clima-y-garua',
    grupo: 'B',
    prioridad: 'P2',
    grupoTitulo: 'Antes de ir',
    titulo: 'Clima y garúa en el Puente de los Suspiros, Barranco',
    descripcion: 'La garúa de mayo a octubre y el verano limeño de diciembre a abril: qué esperar, cómo afecta al piso de madera y a la fotografía, y qué llevar.',
    h1: 'Clima y garúa en el Puente de los Suspiros',
    entradilla:
      'El clima de Barranco tiene dos caras. Entre mayo y octubre domina la <strong>garúa</strong>: humedad alta, cielo cubierto y llovizna ligera, sin una estación de lluvias fuertes. Entre diciembre y abril, el verano limeño trae cielos más despejados. Esta guía explica qué esperar en cada temporada y cómo el clima afecta al piso de madera y a la fotografía.',
    actualizado: '2026-11-02',
    secciones: [
      {
        id: 'garua',
        h2: 'La garúa: mayo a octubre',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La <strong>garúa</strong> es la llovizna fina y persistente típica de la costa central del Perú entre mayo y octubre. No es una lluvia fuerte: se trata de humedad alta, cielo cubierto y una llovizna ligera que puede acompañar al visitante durante horas, casi sin interrupción.'
          },
          {
            tipo: 'parrafo',
            html: 'En el Puente de los Suspiros, la garúa cambia la atmósfera del lugar. El ambiente gana humedad, los colores se apagan y aparece esa luz gris tan característica de Lima. Para algunas personas, es la forma más genuina de conocer el barrio; para otras, la menos cómoda.'
          },
          {
            tipo: 'aviso',
            html: 'Las condiciones de cada día pueden variar dentro de la misma temporada. Consulta el pronóstico antes de ir; puedes revisar los datos de <a href="https://www.senamhi.gob.pe">SENAMHI</a> y de <a href="https://open-meteo.com">Open-Meteo</a> para orientarte.'
          }
        ]
      },
      {
        id: 'verano',
        h2: 'El verano limeño: diciembre a abril',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Entre diciembre y abril, el <strong>verano limeño</strong> trae cielos más despejados y menos humedad. Es la temporada en la que la luz del atardecer resulta más luminosa y en la que el paisaje se ve con más nitidez, tanto de día como al caer la tarde.'
          },
          {
            tipo: 'parrafo',
            html: 'El verano también concentra más visitantes y más actividad en el barrio. Si buscas días claros para fotografiar, esta es la temporada más favorable; a cambio, la afluencia suele ser mayor y conviene llegar temprano.'
          },
          {
            tipo: 'lista',
            items: [
              'Mayo a octubre: garúa, humedad alta, cielo cubierto.',
              'Diciembre a abril: cielos más despejados y menos humedad.',
              'Sin estación de lluvias fuertes: la garúa es llovizna ligera y persistente.',
              'La transición entre temporadas no es brusca: puede haber días intermedios.'
            ]
          }
        ]
      },
      {
        id: 'piso-de-madera',
        h2: 'Cómo afecta al piso de madera',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'El <strong>piso de madera</strong> del puente es el elemento más sensible a la humedad. Con la garúa, la superficie puede volverse resbaladiza, sobre todo si se combina con el desgaste propio del uso diario. Caminar con calma es la mejor prevención.'
          },
          {
            tipo: 'parrafo',
            html: 'Esa condición es una de las razones por las que el puente recibe mantenimiento periódico, como se explica en la <a href="/arquitectura/">guía de arquitectura</a> y en la <a href="/restauracion-2026/">guía de la restauración de 2026</a>. La humedad persistente no solo afecta al visitante: también exige conservar la estructura con frecuencia.'
          },
          {
            tipo: 'tabla',
            encabezados: ['Temporada', 'Cielo', 'Piso de madera', 'Fotografía'],
            filas: [
              ['Mayo–octubre (garúa)', 'Cubierto y gris', 'Más resbaladizo con humedad', 'Luz difusa; tonos apagados'],
              ['Diciembre–abril (verano)', 'Más despejado', 'Más seco; cauto igual', 'Buena luz; cielos limpios']
            ]
          }
        ]
      },
      {
        id: 'fotografia-y-clima',
        h2: 'Clima y fotografía',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En fotografía, el clima lo cambia casi todo. Con garúa, la luz difusa reduce las sombras duras y favorece los detalles de la madera, aunque el color queda apagado. En verano, la luz es más limpia y el cielo más azul, lo que ayuda a los planos amplios.'
          },
          {
            tipo: 'parrafo',
            html: 'Si el atardecer es tu objetivo, ten presente que la humedad y las nubes pueden ocultarlo. Revisa el pronóstico y ten un plan alternativo; la <a href="/fotos-y-atardecer/">guía de fotos y atardecer</a> detalla cómo aprovechar cada tipo de luz.'
          },
          {
            tipo: 'aviso',
            html: 'El pronóstico orienta, pero no garantiza el resultado: el clima de la costa puede cambiar de una hora a otra. Lleva siempre una alternativa de plan y no dependas de un único tipo de luz.'
          }
        ]
      },
      {
        id: 'que-llevar',
        h2: 'Qué llevar según la temporada',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Lo que lleves depende de la temporada. En época de garúa, conviene una prenda ligera que corte el viento y el agua fina, y calzado con buen agarre. En verano, protección solar y agua. En cualquier caso, una prenda de abrigo ligera ayuda en las horas de menos luz.'
          },
          {
            tipo: 'lista',
            items: [
              'Garúa: cortavientos ligero, calzado con agarre y un paño para la lente.',
              'Verano: protección solar, agua y ropa fresca.',
              'Cualquier temporada: una capa ligera para la noche.',
              'Calzado: evita suelas lisas sobre la madera húmeda.'
            ]
          }
        ]
      },
      {
        id: 'garua-en-el-barrio',
        h2: 'La garúa en el barrio: qué cambia',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'La garúa no solo afecta al puente: cambia el humor de todo el barrio. Las calles se ven más húmedas, la luz es gris y pareja, y el ambiente gana una quietud que a muchos visitantes les resulta muy propia de Lima.'
          },
          {
            tipo: 'lista',
            items: [
              'Luz: gris y difusa, sin sombras marcadas.',
              'Ambiente: más húmedo y silencioso.',
              'Calles: veredas y escalones más resbaladizos.',
              'Ventaja: menos visitantes que en un día soleado.'
            ]
          }
        ]
      },
      {
        id: 'plan-b-por-clima',
        h2: 'Plan B según el clima',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'Con el clima de la costa conviene tener siempre una alternativa. Si el día está cubierto, la visita al puente puede combinarse con planes bajo techo o con un recorrido más breve por el barrio.'
          },
          {
            tipo: 'tarjetas',
            items: [
              { titulo: 'Si hay garúa', texto: 'Paseo corto, con paradas en cafés y locales del barrio.' },
              { titulo: 'Si está despejado', texto: 'Aprovecha para el atardecer y la vista amplia hacia el mar.' },
              { titulo: 'Si el cielo amenaza', texto: 'Prioriza el puente al inicio y deja el resto para el final.' },
              { titulo: 'Cualquier caso', texto: 'Revisa el pronóstico y ajusta la ruta el mismo día.' }
            ]
          },
          {
            tipo: 'aviso',
            html: 'El clima de la costa central puede cambiar en pocas horas. Ningún pronóstico garantiza un atardecer despejado, así que plantea la salida con flexibilidad y no dependas de una sola condición.'
          }
        ]
      },
      {
        id: 'leer-el-cielo',
        h2: 'Cómo leer el cielo antes de salir',
        bloques: [
          {
            tipo: 'parrafo',
            html: 'En la costa central, el cielo da pistas útiles antes de salir. Un cielo uniformemente cubierto sugiere garúa; un cielo despejado por la mañana no garantiza un atardecer limpio, porque las condiciones pueden cambiar en pocas horas.'
          },
          {
            tipo: 'lista',
            items: [
              'Cielo gris y bajo: probable garúa y luz difusa.',
              'Cielo despejado temprano: buen día, pero revisa el pronóstico.',
              'Cambios rápidos por la tarde: lleva una capa ligera.',
              'Humedad en la mañana: espera un piso más resbaladizo.'
            ]
          },
          {
            tipo: 'aviso',
            html: 'Estas señales son orientativas y no sustituyen al pronóstico. El clima de la costa cambia rápido, así que consulta fuentes como SENAMHI y Open-Meteo el mismo día y ajusta el plan.'
          }
        ]
      }
    ],
    faq: [
      { q: '¿Cuándo es la época de garúa en Barranco?', a: 'Entre mayo y octubre, con humedad alta, cielo cubierto y llovizna ligera; no es una estación de lluvias fuertes.' },
      { q: '¿Cómo afecta la garúa al barrio?', a: 'Aporta humedad, luz gris y un ambiente más silencioso; también vuelve más resbaladizos las veredas y escalones.' },
      { q: '¿Qué plan alternativo tengo si hay mal tiempo?', a: 'Un paseo corto con paradas bajo techo en cafés y locales del barrio, o dejar la visita al atardecer para un día despejado.' },
      { q: '¿La garúa arruina la visita?', a: 'No necesariamente: ofrece menos gente y una luz difusa especial, aunque resta color y exige más cuidado en el piso.' },
      { q: '¿Cómo es el verano en el puente?', a: 'De diciembre a abril hay cielos más despejados y menos humedad, con mejor luz pero mayor afluencia.' },
      { q: '¿Afecta la garúa al piso del puente?', a: 'Sí. La humedad puede volver resbaladiza la madera, así que conviene caminar con calma y usar calzado con buen agarre.' },
      { q: '¿Qué debo llevar en época de garúa?', a: 'Un cortavientos ligero, calzado con agarre y un paño para limpiar la lente si hay llovizna.' }
    ],
    fuentes: [
      { titulo: 'SENAMHI (Servicio Nacional de Meteorología e Hidrología del Perú)', texto: 'Información climática oficial del país.', href: 'https://www.senamhi.gob.pe' },
      { titulo: 'Open-Meteo', texto: 'Pronóstico meteorológico abierto para consultar antes de la visita.', href: 'https://open-meteo.com' },
      { titulo: 'Puente de los Suspiros, Barranco (PROMPERÚ)', texto: 'Contexto turístico del puente y de su entorno.', href: 'https://target2.promperu.gob.pe/teapuntas-lima-callao/distritos-con-historia/barranco/puente-de-los-suspiros' },
      { titulo: 'Perú Travel (PROMPERÚ)', texto: 'Información oficial de turismo del Perú y sus destinos.', href: 'https://www.peru.travel/es' }
    ],
    relacionadas: ['mejor-momento-para-visitar', 'que-hacer-en-barranco-con-garua', 'fotos-y-atardecer', 'horarios-y-entrada'],
    tipo: 'guia'
  }
];
