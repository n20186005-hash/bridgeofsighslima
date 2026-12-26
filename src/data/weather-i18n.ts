import type { Locale } from '../i18n';

export const weatherI18n: Record<Locale, {
  section: { eyebrow: string; h2: string; lead: string };
  cards: { title: string; text: string }[];
  forecast: { title: string; region: string; detail: string };
}> = {
  es: {
    section: {
      eyebrow: 'Clima y mejor época',
      h2: 'El clima de Lima en Barranco',
      lead: 'El microclima de Lima condiciona la experiencia de visita: conviene saber qué tiempo encontrará antes de planear la caminata por el puente, la Bajada de Baños y los miradores.'
    },
    cards: [
      { title: 'Un desierto con niebla costera', text: 'Lima está en la costa desértica del Pacífico, pero su clima es templado casi todo el año. Entre mayo y octubre domina la <em>garúa</em> (niebla costera): cielos grises y humedad que se siente fría. Entre diciembre y abril predominan el sol y el calor húmedo.' },
      { title: 'Mejor época para ir', text: 'El verano (diciembre a abril) ofrece los cielos más despejados y la mejor luz para fotografías y atardeceres. En invierno el puente también se visita con comodidad: bastan una capa ligera y calzado cerrado. Todo el año conviene revisar la previsión antes de salir.' },
      { title: 'Qué llevar', text: 'Chaqueta o chalina ligera (por la brisa del mar y la garúa), calzado cómodo y antideslizante para los desniveles, protector solar y agua en verano, y una cámara para la luz dorada de la tarde.' }
    ],
    forecast: {
      title: 'Pronóstico oficial',
      region: 'Lima Metropolitana y Callao',
      detail: 'Consulte la previsión oficial de la zona antes de salir. Las condiciones pueden variar en Barranco.',
    },
  },
  en: {
    section: {
      eyebrow: 'Climate and best season',
      h2: 'Lima’s climate in Barranco',
      lead: 'Lima’s microclimate shapes the visit experience: it helps to know what weather to expect before planning the walk across the bridge, the Bajada de Baños and the viewpoints.'
    },
    cards: [
      { title: 'A desert with coastal fog', text: 'Lima lies on the Pacific desert coast, yet its climate is mild almost all year. Between May and October the <em>garúa</em> (coastal fog) dominates: grey skies and a humidity that feels cold. Between December and April the sun and humid heat prevail.' },
      { title: 'Best time to go', text: 'Summer (December to April) brings the clearest skies and the best light for photos and sunsets. In winter the bridge is also visited comfortably: a light layer and closed shoes are enough. Year-round, check the forecast before heading out.' },
      { title: 'What to bring', text: 'A light jacket or scarf (for the sea breeze and garúa), comfortable non-slip shoes for the slopes, sunscreen and water in summer, and a camera for the golden afternoon light.' }
    ],
    forecast: {
      title: 'Official forecast',
      region: 'Metropolitan Lima and Callao',
      detail: 'Check the official regional forecast before leaving. Conditions in Barranco can vary.',
    },
  },
};
