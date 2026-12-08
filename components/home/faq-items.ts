/**
 * FAQ. Única fuente: la UI (HomeFaq, página /faq) y el JSON-LD la leen de aquí,
 * cada uno en su idioma. La home muestra solo las de HOME_ORDER (las que
 * resuelven objeciones de compra); /faq muestra todas. El JSON-LD
 * de cada página usa exactamente las preguntas visibles en ella.
 */
import type { Locale } from '@/lib/i18n/config'

export type FaqItem = { q: string; a: string }
export type FaqScope = 'home' | 'all'

const ES: FaqItem[] = [
  {
    q: '¿Buscas una agencia de software?',
    a: 'EXTRO es una empresa de ingeniería de software a medida, no una agencia de intermediarios: quien te atiende es quien escribe el código. Si estás comparando agencias de software, cotizamos por alcance, con precio fijo, y el código es tuyo desde el primer día.',
  },
  {
    q: '¿Trabajan con emprendimientos o solo con empresas grandes?',
    a: 'Con ambos. Un emprendimiento recibe el mismo nivel de ingeniería que una empresa; lo que cambia es el alcance. Ajustamos el proyecto a tu etapa y a tu presupuesto, sin sacrificar calidad.',
  },
  {
    q: '¿Cómo se define el precio?',
    a: 'Cotizamos por alcance y te damos un precio fijo antes de empezar. Si el alcance cambia en el camino, ajustamos la cotización solo con tu aprobación.',
  },
  {
    q: '¿Cuánto tarda un proyecto?',
    a: 'En las primeras 48 horas ves la primera versión funcionando, y cada semana te mostramos los avances en producción. El tiempo total depende del alcance.',
  },
  {
    q: '¿Quién es dueño del código?',
    a: 'Tú. El código, la base de datos y la infraestructura quedan a tu nombre desde el primer día, alojados donde decidas, con acceso completo.',
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'Puedes cerrar ahí o seguir con nosotros para mejoras, nuevas funciones y soporte. Cada nueva fase se cotiza con la misma transparencia.',
  },
  {
    q: '¿Y si no me gusta lo que recibo?',
    a: 'Incluimos soporte post-entrega de 1 a 3 meses según el tamaño del proyecto, para corregir lo que no te convenza. Revisamos contigo el avance de cada fase y ajustamos sobre la marcha.',
  },
  {
    q: '¿Trabajan con empresas que ya tienen equipo de tecnología?',
    a: 'Sí. Nos integramos con tu equipo actual para acelerar tu hoja de ruta o tomar proyectos específicos, sin reemplazar a nadie.',
  },
  {
    q: '¿Qué recibo en las primeras 48 horas?',
    a: 'Una primera versión funcionando. En las primeras 48 horas entendemos el problema contigo y ponemos en producción lo más importante de tu operación. Desde ahí, cada semana ves avances hasta completar el alcance acordado.',
  },
  {
    q: '¿Cómo veo el avance de mi proyecto?',
    a: 'Cada semana te mostramos lo construido funcionando en producción, no en una presentación. Revisas, das tu opinión y ajustamos en la siguiente entrega.',
  },
  {
    q: '¿Qué tipo de software desarrollan?',
    a: 'Software administrativo a la medida, apps móviles, apps web, ecommerce y pagos, automatizaciones con WhatsApp y alertas, IA y agentes, e integraciones con APIs y los sistemas que ya usas.',
  },
  {
    q: '¿Puedo cambiar el alcance a mitad del proyecto?',
    a: 'Sí. Como ves avances cada semana, puedes ajustar prioridades sobre la marcha. Si el cambio modifica el alcance, actualizamos la cotización y solo seguimos con tu aprobación.',
  },
]

const EN: FaqItem[] = [
  {
    q: 'Are you looking for a software agency?',
    a: 'EXTRO is a custom software engineering company, not an agency of intermediaries: the person you talk to is the person who writes the code. If you are comparing software agencies, we quote by scope at a fixed price, and the code is yours from day one.',
  },
  {
    q: 'Do you work with startups or only large companies?',
    a: 'Both. A startup gets the same level of engineering as an enterprise; what changes is the scope. We fit the project to your stage and your budget without sacrificing quality.',
  },
  {
    q: 'How is the price defined?',
    a: 'We quote by scope and give you a fixed price before we start. If the scope changes along the way, we adjust the quote only with your approval.',
  },
  {
    q: 'How long does a project take?',
    a: 'Within the first 48 hours you see the first working version, and every week we show you the progress in production. Total time depends on scope.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. The code, the database and the infrastructure are in your name from day one, hosted wherever you decide, with full access.',
  },
  {
    q: 'What happens after delivery?',
    a: 'You can stop there or stay with us for improvements, new features and support. Each new phase is quoted with the same transparency.',
  },
  {
    q: 'What if I do not like what I receive?',
    a: 'We include 1 to 3 months of post-launch support, depending on project size, to fix anything that does not work for you. We review the progress of every phase with you and adjust as we go.',
  },
  {
    q: 'Do you work with companies that already have a tech team?',
    a: 'Yes. We plug into your current team to speed up your roadmap or take specific projects, without replacing anyone.',
  },
  {
    q: 'What do I get in the first 48 hours?',
    a: 'A first working version. In the first 48 hours we understand the problem with you and ship the most important part of your operation to production. From there, you see progress every week until the agreed scope is complete.',
  },
  {
    q: 'How do I follow my project?',
    a: 'Every week we show you what was built running in production, not in a slide deck. You review it, give feedback and we adjust in the next delivery.',
  },
  {
    q: 'What kind of software do you build?',
    a: 'Custom back-office software, mobile apps, web apps, ecommerce and payments, WhatsApp automations and alerts, AI and agents, and integrations with APIs and the systems you already use.',
  },
  {
    q: 'Can I change the scope mid-project?',
    a: 'Yes. Since you see progress every week, you can reshuffle priorities along the way. If a change affects the scope, we update the quote and only continue with your approval.',
  },
]

// Orden de la home: primero la pregunta de "agencia" (keyword SEO) y luego las
// objeciones en el orden en que suelen aparecer en una llamada de venta.
const HOME_ORDER: Record<Locale, string[]> = {
  es: ['¿Buscas una agencia de software?', '¿Qué recibo en las primeras 48 horas?', '¿Cómo se define el precio?', '¿Cuánto tarda un proyecto?', '¿Quién es dueño del código?', '¿Y si no me gusta lo que recibo?', '¿Qué pasa después de la entrega?'],
  en: ['Are you looking for a software agency?', 'What do I get in the first 48 hours?', 'How is the price defined?', 'How long does a project take?', 'Who owns the code?', 'What if I do not like what I receive?', 'What happens after delivery?'],
}

export function getFaqItems(lang: Locale, scope: FaqScope = 'all'): FaqItem[] {
  const all = lang === 'en' ? EN : ES
  if (scope === 'all') return all
  return HOME_ORDER[lang].map((q) => all.find((item) => item.q === q)).filter((item): item is FaqItem => !!item)
}
