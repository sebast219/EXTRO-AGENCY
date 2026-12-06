import { Resend } from 'resend'
import { getServerEnv } from '@/lib/env'
import { log, captureException } from '@/lib/observability/logger'

/**
 * Módulo unificado de correo EXTRO.
 *
 * Diseño: el de la página "Correos" del lienzo EXTRO Web 1:1 (sobrio, oscuro).
 * - Fondo #050505, tarjeta #0a0a0b, bordes #27272a, texto #fafafa / #a1a1aa.
 * - Cabecera con degradado #0044CC → #000000 (color sólido de respaldo para
 *   clientes que ignoran degradados).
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
  border: '#1f1f22',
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

function paragraph(text: string): string {
  return `<p style="margin:0 0 28px;font-family:${FONT_SANS};font-size:15.5px;line-height:1.7;color:${C.muted}">${escapeHtml(text)}</p>`
}

/** Tres celdas grandes: día, fecha y hora. */
function dateCells(cells: { label: string; value: string }[]): string {
  const tds = cells
    .map((cell, i) => {
      const divider = i < cells.length - 1 ? `border-right:1px solid ${C.line};` : ''
      return `<td class="cell" valign="top" width="${Math.floor(100 / cells.length)}%" style="padding:16px 18px;${divider}">
          <div style="font-family:${FONT_MONO};font-size:11px;color:${C.muted};margin:0 0 10px">${String(i + 1).padStart(2, '0')} · ${escapeHtml(cell.label)}</div>
          <div style="font-family:${FONT_DISPLAY};font-size:22px;font-weight:600;letter-spacing:-0.02em;line-height:1.2;color:${C.text}">${escapeHtml(cell.value)}</div>
        </td>`
    })
    .join('')
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:12px;border-collapse:separate;margin:0 0 20px">
      <tr>${tds}</tr>
    </table>`
}

/** Lista de datos: etiqueta mono a la izquierda, valor a la derecha. */
function rowsHtml(rows: Row[]): string {
  const trs = rows
    .map((r) => {
      const value = r.href
        ? `<a href="${escapeHtml(r.href)}" style="color:${C.body};text-decoration:none">${escapeHtml(r.value)}</a>`
        : escapeHtml(r.value)
      return `<tr>
          <td class="row-label" valign="top" width="130" style="padding:12px 16px 12px 0;border-bottom:1px solid ${C.line};font-family:${FONT_MONO};font-size:12px;line-height:1.6;color:${C.muted};padding-top:14px">${escapeHtml(r.label)}</td>
          <td valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};font-family:${FONT_SANS};font-size:14.5px;line-height:1.6;color:${C.body};word-break:break-word;white-space:pre-wrap">${value}</td>
        </tr>`
    })
    .join('')
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line};margin:0 0 28px">${trs}</table>`
}

/** Bloque de texto libre (mensaje o notas del cliente). */
function quoteBlock(label: string, text: string): string {
  return `<div style="margin:0 0 28px">
      <div style="font-family:${FONT_MONO};font-size:12px;color:${C.muted};margin:0 0 10px">${escapeHtml(label)}</div>
      <div style="padding:18px 20px;border-radius:12px;background:${C.inset};border:1px solid rgba(255,255,255,0.08);font-family:${FONT_SANS};font-size:14.5px;line-height:1.7;color:${C.muted};white-space:pre-wrap;word-break:break-word">${escapeHtml(text)}</div>
    </div>`
}

/** Botón blanco centrado con una línea de apoyo debajo. */
function ctaButton(href: string, label: string, caption?: string): string {
  const captionHtml = caption
    ? `<div style="font-family:${FONT_MONO};font-size:12px;color:${C.muted};margin:12px 0 0;word-break:break-all">${escapeHtml(caption)}</div>`
    : ''
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 28px">
      <tr><td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" bgcolor="${C.button}" style="border-radius:10px;background:${C.button};box-shadow:0 0 0 6px rgba(255,255,255,0.05),0 18px 50px -12px rgba(0,102,255,0.6)">
              <a href="${escapeHtml(href)}" style="display:inline-block;padding:0 28px;line-height:52px;font-family:${FONT_SANS};font-size:15px;font-weight:600;color:${C.buttonText};text-decoration:none;border-radius:10px">${escapeHtml(label)}&nbsp;&nbsp;&rarr;</a>
            </td>
          </tr>
        </table>
        ${captionHtml}
      </td></tr>
    </table>`
}

/** Aviso discreto (borde punteado gris). */
function notice(text: string): string {
  return `<div style="margin:0 0 28px;padding:14px 18px;border-radius:12px;border:1px dashed #3f3f46;font-family:${FONT_SANS};font-size:13.5px;line-height:1.6;color:${C.body}">${escapeHtml(text)}</div>`
}

/** Nota final separada por una línea. */
function closingNote(text: string): string {
  return `<p style="margin:0;padding-top:22px;border-top:1px solid ${C.line};font-family:${FONT_SANS};font-size:13.5px;line-height:1.7;color:${C.muted}">${escapeHtml(text)}</p>`
}

/* ============================================================
   LAYOUT PRINCIPAL
   ============================================================ */

function layout(opts: {
  lang: 'es' | 'en'
  preheader: string
  title: string
  subtitle: string
  body: string
  /** 'lg' para el título corto de la confirmación (44px), 'md' para los avisos internos (40px). */
  heroSize?: 'lg' | 'md'
}): string {
  const lg = opts.heroSize === 'lg'
  const es = opts.lang === 'es'
  const tagline = es ? 'Empresa de ingeniería de software' : 'Software engineering company'
  const rights = es ? 'Todos los derechos reservados.' : 'All rights reserved.'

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
      .hero { padding-top:40px !important; padding-bottom:34px !important; }
      .hero-title { font-size:30px !important; }
      .cell { display:block !important; width:auto !important; border-right:0 !important; border-bottom:1px solid ${C.line} !important; }
      .cell:last-child { border-bottom:0 !important; }
      .row-label { width:88px !important; }
      .foot { display:block !important; width:auto !important; text-align:left !important; }
      .foot-r { padding-top:0 !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page}">${escapeHtml(opts.preheader)}</div>
  <!-- El fondo negro ya no ocupa todo el ancho del cliente: va en un marco de 640px con esquinas redondas. -->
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
                <td class="px hero" align="center" bgcolor="${C.card}" style="padding:52px 40px 44px;text-align:center;background-color:${C.card};background-image:${C.heroGlow};border-bottom:1px solid rgba(255,255,255,0.08);border-radius:15px 15px 0 0">
                  <h1 class="hero-title" style="margin:0 0 14px;font-family:${FONT_DISPLAY};font-size:${lg ? 44 : 40}px;font-weight:600;line-height:${lg ? 1 : 1.05};letter-spacing:-0.045em;color:#ffffff">${escapeHtml(opts.title)}</h1>
                  <p style="margin:0;font-family:${FONT_SANS};font-size:${lg ? 17 : 16}px;font-weight:500;color:#bfbfbf;color:rgba(255,255,255,0.75)">${escapeHtml(opts.subtitle)}</p>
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
        <tr>
          <td style="padding:20px 0 0">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${C.card}" style="background:${C.card};border:1px solid rgba(255,255,255,0.08);border-radius:16px">
              <tr>
                <td class="px foot" valign="bottom" style="padding:28px 32px">
                  <table role="presentation" cellpadding="0" cellspacing="0">
                    <tr>
                      <td valign="middle" style="padding-right:10px"><img src="${ICON_URL}" width="24" height="24" alt="" style="display:block;width:24px;height:24px;border-radius:999px;border:0" /></td>
                      <td valign="middle" style="font-family:${FONT_DISPLAY};font-size:20px;font-weight:700;letter-spacing:-0.04em;color:${C.text}">${BRAND}</td>
                    </tr>
                  </table>
                  <div style="margin-top:10px;font-family:${FONT_SANS};font-size:13px;color:${C.muted}">${tagline}</div>
                </td>
                <td class="px foot foot-r" valign="bottom" align="right" style="padding:28px 32px;text-align:right;font-family:${FONT_SANS};font-size:13px;line-height:1.6;color:${C.muted}">
                  <a href="mailto:hola@extro.com.co" style="color:${C.text};text-decoration:none">hola@extro.com.co</a><br />
                  Medellín, Colombia
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:20px 0 0;font-family:${FONT_MONO};font-size:11px;color:${C.muted}">
            © 2026 ${BRAND}. ${rights}
          </td>
        </tr>

      </table>
      </td></tr>
     </table>
    </td></tr>
  </table>
</body></html>`
}

const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1)

/* ============================================================
   PLANTILLAS
   ============================================================ */

export function contactNotification(f: {
  name: string
  email: string
  project: string
  message: string
}) {
  const firstName = f.name.split(' ')[0]
  const rows: Row[] = [
    { label: 'Nombre', value: f.name },
    { label: 'Email', value: f.email, href: `mailto:${f.email}` },
  ]
  if (f.project) rows.push({ label: 'Proyecto', value: f.project })

  return layout({
    lang: 'es',
    preheader: `Nuevo mensaje de ${f.name} desde extro.com.co`,
    title: `${f.name} quiere construir algo`,
    subtitle: 'Recibido desde el formulario de contacto de extro.com.co',
    body: `
      ${rowsHtml(rows)}
      ${quoteBlock('Mensaje', f.message)}
      ${ctaButton(`mailto:${f.email}`, `Responder a ${firstName}`, f.email)}
      ${closingNote(`Al responder, el correo va directo a ${firstName}.`)}`,
  })
}

export function bookingNotification(f: {
  name: string
  email: string
  dateLabel: string
  timeLabel: string
  notes: string
  meetUrl: string | null
  weekday?: string
  /** '10 dic 2026': cabe en la celda de fecha. */
  dateShort?: string
  timeZoneLabel?: string
}) {
  const firstName = f.name.split(' ')[0]
  const rows: Row[] = [
    { label: 'Nombre', value: f.name },
    { label: 'Email', value: f.email, href: `mailto:${f.email}` },
  ]
  if (f.timeZoneLabel) rows.push({ label: 'Zona horaria', value: f.timeZoneLabel })

  const cells = f.weekday
    ? [
        { label: 'Día', value: capitalize(f.weekday) },
        { label: 'Fecha', value: f.dateShort ?? f.dateLabel },
        { label: 'Hora', value: f.timeLabel },
      ]
    : [
        { label: 'Fecha', value: f.dateLabel },
        { label: 'Hora', value: f.timeLabel },
      ]

  return layout({
    lang: 'es',
    preheader: `${f.name} · ${f.dateLabel} ${f.timeLabel}`,
    title: `${f.name} agendó una intro call`,
    subtitle: 'Desde el calendario de extro.com.co',
    body: `
      ${paragraph('Tienes una llamada de introducción de 15 minutos. La invitación de Google Calendar ya está en tu agenda.')}
      ${dateCells(cells)}
      ${rowsHtml(rows)}
      ${f.notes ? quoteBlock('Notas del cliente', f.notes) : ''}
      ${
        f.meetUrl
          ? ctaButton(f.meetUrl, 'Entrar a la reunión', f.meetUrl.replace(/^https?:\/\//, ''))
          : notice('No se generó el enlace de Meet. Revisa las credenciales de Google Calendar.')
      }
      ${closingNote(`Responde a este correo para escribirle directamente a ${firstName}.`)}`,
  })
}

export function bookingConfirmation(f: {
  name: string
  email: string
  notes: string
  dateLabel: string
  /** '10 dic 2026': cabe en la celda de fecha. */
  dateShort?: string
  weekday: string
  timeLabel: string
  timeZoneLabel: string
  meetUrl: string | null
  locale: 'es' | 'en'
}) {
  const es = f.locale === 'es'
  const firstName = f.name.split(' ')[0]

  const title = es ? 'Reunión confirmada' : 'Meeting confirmed'
  const greeting = es ? `Hola ${firstName},` : `Hi ${firstName},`
  const intro = es
    ? 'Tu llamada de introducción con EXTRO quedó confirmada. Son 15 minutos para entender qué quieres construir y darte un rango de precio cerrado.'
    : 'Your intro call with EXTRO is confirmed. It is 15 minutes to understand what you want to build and give you a fixed price range.'
  const joinLabel = es ? 'Entrar a la reunión' : 'Join the meeting'
  const noLink = es
    ? 'El enlace de la videollamada te llegará por correo antes de la reunión.'
    : 'We will email you the video call link before the meeting.'
  const calendarNote = es
    ? 'También recibes la invitación de calendario de Google con el recordatorio. Si necesitas mover la hora, responde a este correo.'
    : 'You also get the Google Calendar invite with a reminder. If you need to reschedule, just reply to this email.'

  const rows: Row[] = [
    { label: es ? 'Zona horaria' : 'Time zone', value: f.timeZoneLabel },
    { label: es ? 'Duración' : 'Duration', value: es ? '15 minutos' : '15 minutes' },
    { label: es ? 'Tu correo' : 'Your email', value: f.email, href: `mailto:${f.email}` },
  ]
  if (f.notes) rows.push({ label: es ? 'Notas' : 'Notes', value: f.notes })

  return layout({
    lang: f.locale,
    preheader: intro,
    title,
    subtitle: greeting,
    heroSize: 'lg',
    body: `
      ${paragraph(intro)}
      ${dateCells([
        { label: es ? 'Día' : 'Day', value: capitalize(f.weekday) },
        { label: es ? 'Fecha' : 'Date', value: f.dateShort ?? f.dateLabel },
        { label: es ? 'Hora' : 'Time', value: f.timeLabel },
      ])}
      ${rowsHtml(rows)}
      ${
        f.meetUrl
          ? ctaButton(f.meetUrl, joinLabel, f.meetUrl.replace(/^https?:\/\//, ''))
          : notice(noLink)
      }
      ${closingNote(calendarNote)}`,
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