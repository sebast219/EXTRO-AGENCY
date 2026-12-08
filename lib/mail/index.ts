import { Resend } from 'resend'
import { getServerEnv } from '@/lib/env'
import { log, captureException } from '@/lib/observability/logger'

/**
 * Módulo unificado de correo EXTRO.
 *
 * Diseño: el de la página "Correos" del lienzo EXTRO Web 1:1 (sobrio, oscuro).
 * - Fondo #050505, tarjeta #0a0a0b, bordes #27272a, texto #fafafa / #a1a1aa.
 * - Cabecera oscura con un resplandor azul abajo (la tarjeta lisa queda como
 *   respaldo en clientes que ignoran degradados).
 * - Orden: confirmación, contexto, datos clave, acción principal, detalles y
 *   cierre. Los avisos internos llevan un pie compacto.
 * - Space Grotesk (títulos), Inter (texto), JetBrains Mono (etiquetas), con
 *   respaldos del sistema: la mayoría de clientes no carga fuentes web.
 *
 * Todo va en tablas y estilos inline para que Gmail y Outlook lo respeten.
 */

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

const BRAND = 'EXTRO'
const ASSETS = 'https://extro.com.co'
/**
 * Logo e ícono van incrustados en el correo (adjuntos inline con Content-ID),
 * no enlazados: así se ven aunque el cliente bloquee imágenes remotas
 * (Outlook lo hace por defecto) o no haya conexión al abrirlo.
 */
export const MAIL_IMAGES = [
  { cid: 'extro-logo', filename: 'extro-logo.png', url: `${ASSETS}/images/brand/extro-logo.png` },
  { cid: 'extro-icon', filename: 'extro-icon.png', url: `${ASSETS}/icon.png` },
] as const

const LOGO_URL = 'cid:extro-logo'
const ICON_URL = 'cid:extro-icon'

const FONT_DISPLAY = "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif"
const FONT_SANS = "Inter, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

const C = {
  page: '#050505',
  card: '#0a0a0b',
  inset: '#0c0c0d',
  line: '#27272a',
  text: '#fafafa',
  body: '#e4e4e7',
  muted: '#a1a1aa',
  /** Resplandor azul de la cabecera: dos elipses ancladas abajo, sobre la tarjeta. */
  heroGlow:
    'radial-gradient(ellipse 60% 70% at 50% 92%,rgba(0,40,140,0.5) 0%,rgba(0,24,90,0.22) 45%,rgba(10,10,11,0) 75%),' +
    'radial-gradient(ellipse 70% 80% at 50% 100%,rgba(0,102,255,0.22) 0%,rgba(0,102,255,0.06) 50%,rgba(10,10,11,0) 78%)',
  button: '#fafafa',
  buttonText: '#18181b',
}

export type Row = { label: string; value: string; href?: string }

/* ============================================================
   COMPONENTES BASE
   ============================================================ */

/** Separación vertical entre bloques del cuerpo (28px, como en el lienzo). */
const GAP = 28

function paragraph(text: string): string {
  return `<p style="margin:0 0 ${GAP}px;font-family:${FONT_SANS};font-size:15.5px;line-height:1.7;color:${C.muted}">${escapeHtml(text)}</p>`
}

/** Etiqueta mono que encabeza cada sección. */
function sectionLabel(text: string): string {
  return `<div style="font-family:${FONT_MONO};font-size:12px;color:${C.muted};margin:0 0 10px">${escapeHtml(text)}</div>`
}

function section(label: string, inner: string): string {
  return `<div style="margin:0 0 ${GAP}px">${sectionLabel(label)}${inner}</div>`
}

/** Lista de datos: etiqueta mono a la izquierda, valor a la derecha. */
function rowsHtml(rows: Row[]): string {
  const trs = rows
    .map((r) => {
      const value = r.href
        ? `<a href="${escapeHtml(r.href)}" style="color:${C.body};text-decoration:none">${escapeHtml(r.value)}</a>`
        : escapeHtml(r.value)
      return `<tr>
          <td class="row-label" valign="top" width="130" style="padding:14px 16px 12px 0;border-bottom:1px solid ${C.line};font-family:${FONT_MONO};font-size:12px;line-height:1.6;color:${C.muted}">${escapeHtml(r.label)}</td>
          <td valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};font-family:${FONT_SANS};font-size:14.5px;line-height:1.6;color:${C.body};word-break:break-word;white-space:pre-wrap">${value}</td>
        </tr>`
    })
    .join('')
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line}">${trs}</table>`
}

/** Bloque de texto libre (mensaje o notas del cliente). */
function quoteBox(text: string): string {
  return `<div style="padding:18px 20px;border-radius:12px;background:${C.inset};border:1px solid rgba(255,255,255,0.08);font-family:${FONT_SANS};font-size:14.5px;line-height:1.7;color:${C.muted};white-space:pre-wrap;word-break:break-word">${escapeHtml(text)}</div>`
}

/** Caja con borde: fondo y color de borde configurables, con respaldo sólido. */
function box(inner: string, o: { border: string; bg?: string; solid?: string; padding?: string; center?: boolean }): string {
  const bg = o.bg ? `background-color:${o.solid ?? C.card};background-image:linear-gradient(${o.bg},${o.bg});` : ''
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate">
      <tr><td ${o.center ? 'align="center" ' : ''}${o.solid ? `bgcolor="${o.solid}" ` : ''}style="padding:${o.padding ?? '22px 24px'};border:1px solid ${o.border};border-radius:12px;${bg}${o.center ? 'text-align:center;' : ''}">${inner}</td></tr>
    </table>`
}

/** Botón blanco con resplandor azul. */
function button(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto">
      <tr>
        <td align="center" bgcolor="${C.button}" style="border-radius:10px;background:${C.button};box-shadow:0 0 0 6px rgba(255,255,255,0.05),0 18px 50px -12px rgba(0,102,255,0.6)">
          <a href="${escapeHtml(href)}" style="display:inline-block;padding:0 28px;line-height:52px;font-family:${FONT_SANS};font-size:15px;font-weight:600;color:${C.buttonText};text-decoration:none;border-radius:10px">${escapeHtml(label)}&nbsp;&nbsp;&rarr;</a>
        </td>
      </tr>
    </table>`
}

function caption(text: string): string {
  return `<div style="font-family:${FONT_MONO};font-size:12px;color:${C.muted};margin:14px 0 0;word-break:break-all">${escapeHtml(text)}</div>`
}

/** Botón centrado con el destino debajo. */
function ctaButton(href: string, label: string, captionText?: string, last = false): string {
  return `<div style="margin:0 0 ${last ? 0 : GAP}px;padding-top:4px;text-align:center">${button(href, label)}${captionText ? caption(captionText) : ''}</div>`
}

const stripScheme = (url: string): string => url.replace(/^https?:\/\//, '')

/** Fecha destacada, hora y zona horaria agrupadas. */
function dateBlock(o: { headline: string; time: string; duration: string; note: string }): string {
  return box(
    `<div class="date-title" style="font-family:${FONT_DISPLAY};font-size:28px;font-weight:600;letter-spacing:-0.03em;line-height:1.1;color:${C.text}">${escapeHtml(o.headline)}</div>
     <div style="margin-top:8px;font-family:${FONT_SANS};font-size:16px;line-height:1.5;color:${C.body}"><strong style="font-weight:600;color:${C.text}">${escapeHtml(o.time)}</strong> · ${escapeHtml(o.duration)}</div>
     <div style="margin-top:8px;font-family:${FONT_SANS};font-size:13.5px;line-height:1.5;color:${C.muted}">${escapeHtml(o.note)}</div>`,
    { border: C.line },
  )
}

/** Acción principal del cliente: entrar a la videollamada. */
function meetBlock(o: { url: string; title: string; subtitle: string; label: string }): string {
  return box(
    `<div style="font-family:${FONT_SANS};font-size:15px;font-weight:600;color:${C.text}">${escapeHtml(o.title)}</div>
     <div style="margin:4px 0 16px;font-family:${FONT_SANS};font-size:13.5px;color:${C.muted}">${escapeHtml(o.subtitle)}</div>
     ${button(o.url, o.label)}
     ${caption(stripScheme(o.url))}`,
    { border: 'rgba(0,102,255,0.35)', bg: 'rgba(0,102,255,0.06)', solid: '#0a0f1a', padding: '24px', center: true },
  )
}

/** Aviso ámbar: algo requiere una acción del equipo. */
function warnBlock(o: { eyebrow: string; title: string; lines: string[]; last?: boolean }): string {
  const ps = o.lines
    .map(
      (t, i) =>
        `<p style="margin:8px 0 0;font-family:${FONT_SANS};font-size:14px;line-height:1.65;color:${i === 0 ? C.body : C.muted}">${escapeHtml(t)}</p>`,
    )
    .join('')
  return `<div style="margin:0 0 ${o.last ? 0 : GAP}px">${box(
    `<div style="font-family:${FONT_MONO};font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#fbbf24">${escapeHtml(o.eyebrow)}</div>
     <div style="margin-top:8px;font-family:${FONT_DISPLAY};font-size:18px;font-weight:600;letter-spacing:-0.02em;color:#fde68a">${escapeHtml(o.title)}</div>
     ${ps}`,
    { border: 'rgba(245,158,11,0.35)', bg: 'rgba(245,158,11,0.06)', solid: '#14100a', padding: '20px 22px' },
  )}</div>`
}

/** Aviso neutro, sin promesas: lo que el cliente puede hacer. */
function neutralBlock(text: string): string {
  return box(
    `<div style="font-family:${FONT_SANS};font-size:14px;line-height:1.65;color:${C.body}">${escapeHtml(text)}</div>`,
    { border: C.line, bg: C.inset, solid: C.inset, padding: '18px 20px' },
  )
}

/** Cierre: título corto y una o dos líneas, separado por una línea. */
function nextSteps(title: string, lines: string[]): string {
  const ps = lines
    .map(
      (t, i) =>
        `<p style="margin:8px 0 0;font-family:${FONT_SANS};font-size:${i === 0 ? 14 : 13.5}px;line-height:1.7;color:${C.muted}">${escapeHtml(t)}</p>`,
    )
    .join('')
  return `<div style="padding-top:22px;border-top:1px solid ${C.line}">
      <div style="font-family:${FONT_SANS};font-size:15px;font-weight:600;color:${C.text}">${escapeHtml(title)}</div>
      ${ps}
    </div>`
}

/* ============================================================
   LAYOUT PRINCIPAL
   ============================================================ */

function iconWordmark(size: 'lg' | 'sm'): string {
  const px = size === 'lg' ? 24 : 22
  return `<table role="presentation" cellpadding="0" cellspacing="0">
      <tr>
        <td valign="middle" style="padding-right:10px"><img src="${ICON_URL}" width="${px}" height="${px}" alt="" style="display:block;width:${px}px;height:${px}px;border-radius:${Math.round(px * 0.21)}px;border:0" /></td>
        <td valign="middle" style="font-family:${FONT_DISPLAY};font-size:${size === 'lg' ? 20 : 18}px;font-weight:700;letter-spacing:-0.04em;color:${C.text}">${BRAND}</td>
      </tr>
    </table>`
}

function layout(opts: {
  lang: 'es' | 'en'
  preheader: string
  title: string
  /** HTML ya escapado: puede llevar el nombre en negrita. */
  subtitleHtml: string
  body: string
  /** 'client': título 42px, pie completo con ©. 'internal': título 40px, pie compacto. */
  variant: 'client' | 'internal'
}): string {
  const client = opts.variant === 'client'
  const es = opts.lang === 'es'
  const tagline = es ? 'Ingeniería de software' : 'Software engineering'
  const rights = es ? 'Todos los derechos reservados.' : 'All rights reserved.'
  const mail = `<a href="mailto:consultas@extro.com.co" style="color:${C.text};text-decoration:none">consultas@extro.com.co</a>`

  const footer = client
    ? `<tr>
          <td style="padding:20px 0 0">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${C.card}" style="background:${C.card};border:1px solid rgba(255,255,255,0.08);border-radius:16px">
              <tr>
                <td class="px foot" valign="bottom" style="padding:28px 32px">
                  ${iconWordmark('lg')}
                  <div style="margin-top:10px;font-family:${FONT_SANS};font-size:13px;color:${C.muted}">${tagline}</div>
                </td>
                <td class="px foot foot-r" valign="bottom" align="right" style="padding:28px 32px;text-align:right;font-family:${FONT_SANS};font-size:13px;line-height:1.6;color:${C.muted}">
                  ${mail} · Medellín, Colombia
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:20px 0 0;font-family:${FONT_MONO};font-size:11px;color:${C.muted}">
            © 2026 ${BRAND}. ${rights}
          </td>
        </tr>`
    : `<tr>
          <td style="padding:20px 0 0">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${C.card}" style="background:${C.card};border:1px solid rgba(255,255,255,0.08);border-radius:16px">
              <tr>
                <td class="px foot" valign="middle" style="padding:22px 28px">${iconWordmark('sm')}</td>
                <td class="px foot foot-r" valign="middle" align="right" style="padding:22px 28px;text-align:right;font-family:${FONT_SANS};font-size:13px;line-height:1.6;color:${C.muted}">
                  ${tagline} · ${mail}
                </td>
              </tr>
            </table>
          </td>
        </tr>`

  return `<!DOCTYPE html>
<html lang="${opts.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>${escapeHtml(opts.title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />
  <style>
    body { margin:0; padding:0; }
    @supports ((-webkit-background-clip:text) or (background-clip:text)) {
      .hero-title {
        background:linear-gradient(180deg,#ffffff 0%,#ffffff 40%,rgba(255,255,255,0.55) 100%);
        -webkit-background-clip:text; background-clip:text;
        -webkit-text-fill-color:transparent; color:transparent !important;
      }
    }
    @media (max-width:620px) {
      .outer { padding:8px 8px 16px !important; }
      .frame { padding:20px 6px 24px !important; border-radius:18px !important; }
      .px { padding-left:18px !important; padding-right:18px !important; }
      .hero { padding-top:36px !important; padding-bottom:32px !important; }
      .hero-title { font-size:30px !important; }
      .date-title { font-size:24px !important; }
      .row-label { width:88px !important; }
      .foot { display:block !important; width:auto !important; text-align:left !important; }
      .foot-r { padding-top:0 !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page}">${escapeHtml(opts.preheader)}</div>
  <!-- El fondo negro no ocupa todo el ancho del cliente: va en un marco de 640px con esquinas redondas. -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr><td class="outer" align="center" style="padding:24px 12px 32px">
     <table role="presentation" width="640" cellpadding="0" cellspacing="0" bgcolor="${C.page}" style="width:100%;max-width:640px;background:${C.page};border-radius:24px">
      <tr><td class="frame" align="center" style="padding:36px 20px 40px;border-radius:24px">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">

        <!-- Logo -->
        <tr>
          <td style="padding:0 4px 20px">
            <img src="${LOGO_URL}" width="96" height="28" alt="${BRAND}" style="display:block;width:96px;height:28px;border:0;color:${C.text};font-family:${FONT_DISPLAY};font-size:20px;font-weight:700;letter-spacing:-0.04em" />
          </td>
        </tr>

        <!-- Tarjeta -->
        <tr>
          <td bgcolor="${C.card}" style="background:${C.card};border:1px solid rgba(255,255,255,0.1);border-radius:16px;overflow:hidden">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td class="px hero" align="center" bgcolor="${C.card}" style="padding:44px 40px 42px;text-align:center;background-color:${C.card};background-image:${C.heroGlow};border-bottom:1px solid rgba(255,255,255,0.08);border-radius:15px 15px 0 0">
                  <h1 class="hero-title" style="margin:0 0 14px;font-family:${FONT_DISPLAY};font-size:${client ? 42 : 40}px;font-weight:600;line-height:1.05;letter-spacing:-0.045em;color:#ffffff">${escapeHtml(opts.title)}</h1>
                  <p style="margin:0 auto;max-width:440px;font-family:${FONT_SANS};font-size:${client ? 17 : 16}px;line-height:1.55;font-weight:${client ? 500 : 400};color:#bfbfbf;color:rgba(255,255,255,0.75)">${opts.subtitleHtml}</p>
                </td>
              </tr>
              <tr>
                <td class="px" style="padding:36px 40px 40px">
                  ${opts.body}
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Pie -->
        ${footer}

      </table>
      </td></tr>
     </table>
    </td></tr>
  </table>
</body></html>`
}

const firstNameOf = (name: string): string => name.trim().split(/\s+/)[0]
const strong = (text: string): string => `<strong style="font-weight:600;color:#ffffff">${escapeHtml(text)}</strong>`
/** '10:00 AM' → '10:00 a. m.' en español. */
const localTime = (time: string, es: boolean): string =>
  es ? time.replace(/\s?AM$/i, ' a. m.').replace(/\s?PM$/i, ' p. m.') : time

/* ============================================================
   PLANTILLAS
   ============================================================ */

/** Aviso interno: alguien escribió desde el formulario de contacto. */
export function contactNotification(f: {
  name: string
  email: string
  project: string
  message: string
}) {
  const firstName = firstNameOf(f.name)
  const rows: Row[] = [
    { label: 'Nombre', value: f.name },
    { label: 'Correo', value: f.email, href: `mailto:${f.email}` },
  ]
  if (f.project) rows.push({ label: 'Proyecto', value: f.project })

  return layout({
    lang: 'es',
    variant: 'internal',
    preheader: `${f.name} escribió desde el formulario de contacto de extro.com.co`,
    title: 'Nuevo contacto recibido.',
    subtitleHtml: `${strong(f.name)} escribió desde el formulario de contacto de extro.com.co.`,
    body: `
      ${section('Detalles del contacto', rowsHtml(rows))}
      ${section('Mensaje', quoteBox(f.message))}
      ${ctaButton(`mailto:${f.email}`, `Responder a ${firstName}`, f.email)}
      ${nextSteps('Siguiente paso', [`Al responder, el correo va directo a ${firstName}.`])}`,
  })
}

/** Aviso interno: una reserva desde el calendario de la web. */
export function bookingNotification(f: {
  name: string
  email: string
  /** 'Jueves, 10 dic. 2026' */
  dateLabel: string
  /** '10:00 AM' */
  timeLabel: string
  notes: string
  meetUrl: string | null
}) {
  const rows: Row[] = [
    { label: 'Fecha', value: f.dateLabel },
    { label: 'Hora', value: localTime(f.timeLabel, true) },
    { label: 'Duración', value: '15 minutos' },
    { label: 'Correo', value: f.email, href: `mailto:${f.email}` },
  ]

  return layout({
    lang: 'es',
    variant: 'internal',
    preheader: `${f.name} · ${f.dateLabel} · ${localTime(f.timeLabel, true)}`,
    title: 'Nueva reunión agendada.',
    subtitleHtml: `${strong(f.name)} reservó una llamada introductoria desde el calendario de EXTRO.`,
    body: `
      ${section('Detalles de la reserva', rowsHtml(rows))}
      ${f.notes ? section('Notas del cliente', quoteBox(f.notes)) : ''}
      ${
        f.meetUrl
          ? ctaButton(f.meetUrl, 'Entrar a la reunión', stripScheme(f.meetUrl), true)
          : warnBlock({
              last: true,
              eyebrow: 'Acción requerida',
              title: 'Google Meet no generado',
              lines: [
                'La reserva se registró correctamente en Google Calendar, pero no fue posible generar el enlace de Google Meet.',
                'Verifica las credenciales y la configuración de Google Calendar para completar la videollamada.',
              ],
            })
      }`,
  })
}

/** Confirmación al cliente, en su idioma. */
export function bookingConfirmation(f: {
  name: string
  email: string
  notes: string
  /** 'Jueves, 10 de diciembre' / 'Thursday, December 10' */
  dateHeadline: string
  /** '10:00 AM' */
  timeLabel: string
  /** 'America/Bogota' */
  timeZone: string
  /** 'Hora de Colombia (GMT-5)' / 'Colombia time (GMT-5)' */
  timeZoneNote: string
  meetUrl: string | null
  locale: 'es' | 'en'
}) {
  const es = f.locale === 'es'
  const firstName = firstNameOf(f.name)
  const duration = es ? '15 minutos' : '15 minutes'

  const t = es
    ? {
        title: 'Tu reunión está confirmada.',
        greeting: `Hola, ${firstName}.`,
        intro:
          'Hemos reservado tu espacio para conocer tu proyecto, entender lo que necesitas y orientarte sobre su alcance y presupuesto.',
        details: 'Detalles de la reunión',
        link: 'Tu enlace de videollamada',
        meetSub: 'Enlace para unirte a la reunión',
        join: 'Unirse a la videollamada',
        noMeet:
          'No pudimos generar el enlace de la videollamada. Responde a este correo o escríbenos a consultas@extro.com.co y lo resolvemos antes de la reunión.',
        extra: 'Información adicional',
        email: 'Correo',
        tz: 'Zona horaria',
        dur: 'Duración',
        notes: 'Notas',
        change: '¿Necesitas cambiar tu reunión?',
        changeText: 'Responde a este correo y te ayudaremos a modificar la fecha u hora.',
        calendar: 'También recibirás una invitación de Google Calendar con los detalles de la reunión.',
      }
    : {
        title: 'Your meeting is confirmed.',
        greeting: `Hi, ${firstName}.`,
        intro:
          'We have reserved your slot to learn about your project, understand what you need and guide you on its scope and budget.',
        details: 'Meeting details',
        link: 'Your video call link',
        meetSub: 'Link to join the meeting',
        join: 'Join the video call',
        noMeet:
          'We could not generate the video call link. Reply to this email or write to consultas@extro.com.co and we will sort it out before the meeting.',
        extra: 'Additional information',
        email: 'Email',
        tz: 'Time zone',
        dur: 'Duration',
        notes: 'Notes',
        change: 'Need to change your meeting?',
        changeText: 'Reply to this email and we will help you change the date or time.',
        calendar: 'You will also receive a Google Calendar invitation with the meeting details.',
      }

  const rows: Row[] = [
    { label: t.email, value: f.email, href: `mailto:${f.email}` },
    { label: t.tz, value: f.timeZone },
    { label: t.dur, value: duration },
  ]
  if (f.notes) rows.push({ label: t.notes, value: f.notes })

  return layout({
    lang: f.locale,
    variant: 'client',
    preheader: t.intro,
    title: t.title,
    subtitleHtml: escapeHtml(t.greeting),
    body: `
      ${paragraph(t.intro)}
      ${section(
        t.details,
        dateBlock({ headline: f.dateHeadline, time: localTime(f.timeLabel, es), duration, note: f.timeZoneNote }),
      )}
      ${section(
        t.link,
        f.meetUrl
          ? meetBlock({ url: f.meetUrl, title: 'Google Meet', subtitle: t.meetSub, label: t.join })
          : neutralBlock(t.noMeet),
      )}
      ${section(t.extra, rowsHtml(rows))}
      ${nextSteps(t.change, [t.changeText, t.calendar])}`,
  })
}

/* ============================================================
   ENVÍO
   ============================================================ */

export type SendResult = { ok: true; id: string | null } | { ok: false; error: string }

let resend: Resend | null = null

export async function sendMail(opts: {
  to: string | string[]
  subject: string
  html: string
  replyTo?: string
  event: string
}): Promise<SendResult> {
  const env = getServerEnv()

  if (env.mailDryRun) {
    log.info('mail.dry_run', { event: opts.event, to: opts.to, subject: opts.subject })
    return { ok: true, id: null }
  }

  if (!env.RESEND_API_KEY) {
    return { ok: false, error: 'RESEND_API_KEY no definida. Usa MAIL_DRY_RUN=1 en desarrollo.' }
  }

  if (!resend) resend = new Resend(env.RESEND_API_KEY)

  try {
    const { data, error } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: Array.isArray(opts.to) ? opts.to : [opts.to],
      replyTo: opts.replyTo,
      subject: opts.subject,
      html: opts.html,
      attachments: MAIL_IMAGES.filter((img) => opts.html.includes(`cid:${img.cid}`)).map((img) => ({
        path: img.url,
        filename: img.filename,
        contentType: 'image/png',
        contentId: img.cid,
      })),
    })

    if (error) {
      await captureException(error, { event: `${opts.event}.resend_error` })
      return { ok: false, error: 'No se pudo enviar el correo.' }
    }

    log.info('mail.sent', { event: opts.event, id: data?.id })
    return { ok: true, id: data?.id ?? null }
  } catch (err) {
    await captureException(err, { event: `${opts.event}.resend_exception` })
    return { ok: false, error: 'No se pudo enviar el correo.' }
  }
}