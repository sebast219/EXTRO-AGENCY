/* eslint-disable @next/next/no-img-element */
import { HOME_COPY } from '@/lib/i18n/home-copy'
import type { Locale } from '@/lib/i18n/config'

/**
 * Hero a pantalla completa, en la línea de SpaceX y Apple: el producto real
 * de fondo (un muro de proyectos en producción que se desplaza despacio), el
 * mensaje abajo a la izquierda alineado con el contenedor de 1152 px del resto
 * de secciones, y una franja de datos al pie. Decorativo: el muro es aria-hidden.
 */
const WALL: string[][] = [
  ['01', '05', '09', '13'],
  ['02', '06', '10', '14'],
  ['03', '07', '11', '15'],
  ['04', '08', '12', '01'],
  ['05', '13', '02', '10'],
]

const shot: React.CSSProperties = {
  display: 'block',
  width: '100%',
  aspectRatio: '1.53',
  objectFit: 'cover',
  objectPosition: '50% 0',
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,0.12)',
  background: '#111113',
}

export default function HomeHero({ lang }: { lang: Locale }) {
  const c = HOME_COPY[lang].hero
  const [firstLine, secondLine] = c.titleLines

  return (
    <section id="inicio" className="hx" style={{ position: 'relative', zIndex: 1, isolation: 'isolate', overflow: 'hidden', minHeight: '100svh', background: '#050505', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      {/* Muro de proyectos */}
      <div className="hx-wall" aria-hidden="true">
        <div className="hx-drift">
        <div className="hx-plane">
          {WALL.map((col, ci) => (
            <div key={ci} className={`hx-col ${ci % 2 ? 'hx-up' : 'hx-down'}`} style={{ animationDuration: `${70 + ci * 9}s` }}>
              {[...col, ...col].map((n, i) => (
                <img key={`${n}-${i}`} src={`/images/work/sm/work-${n}.webp`} alt="" decoding="async" fetchPriority={ci < 2 && i < 2 ? 'auto' : 'low'} style={shot} />
              ))}
            </div>
          ))}
        </div>
        </div>
      </div>
      {/* Velos: legibilidad a la izquierda, fundido al negro abajo y arriba */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.94) 40%, rgba(5,5,5,0.6) 64%, rgba(5,5,5,0.15) 100%)' }}></div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, background: 'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0) 22%, rgba(5,5,5,0) 58%, #050505 100%)' }}></div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, background: 'radial-gradient(ellipse 58% 42% at 28% 58%, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.55) 55%, transparent 100%)' }}></div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', width: '100%', maxWidth: 1152, margin: '0 auto', padding: '140px 24px 0', boxSizing: 'border-box' }}>
        <h1 style={{ margin: '0 0 28px', fontFamily: 'var(--font-space),sans-serif', fontWeight: 600, fontSize: 'clamp(36px, 5.8vw, 92px)', lineHeight: 0.94, letterSpacing: '-0.05em' }}>
          <span className="grad" style={{ display: 'block' }}>{firstLine}</span>{' '}
          <span className="hx-dim" style={{ display: 'block', maxWidth: '11em', textWrap: 'balance' }}>{secondLine}</span>
        </h1>
        <p className="h-in" style={{ margin: '0 0 36px', maxWidth: 540, fontSize: 'clamp(16px, 1.3vw, 19px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.62)', textWrap: 'pretty' }}>
          {c.subtitle}
        </p>
        <div className="h-in" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 28px' }}>
          <a href="#contacto" className="btn-w" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 54, padding: '0 10px 0 24px', borderRadius: 999, background: '#fafafa', color: '#09090b', fontSize: 15, fontWeight: 600, textDecoration: 'none', boxShadow: '0 0 0 6px rgba(255,255,255,0.05), 0 18px 50px -12px rgba(0,102,255,0.55)' }}>
            {c.primary}
            <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 999, background: '#09090b', color: '#fff' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </span>
          </a>
          <a href="#casos" className="hx-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#fff', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}>
            {c.secondary}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
          </a>
        </div>

        {/* Franja de datos */}
        <div className="h-in hx-stats" style={{ marginTop: 'clamp(48px, 8vh, 88px)', padding: '22px 0 28px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex' }}>
          <dl style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '16px clamp(28px, 5vw, 72px)' }}>
            {c.stats.map((s) => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4 }}>
                <dt style={{ fontFamily: 'var(--font-mono),monospace', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{s.label}</dt>
                <dd style={{ margin: 0, fontFamily: 'var(--font-space),sans-serif', fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 600, letterSpacing: '-0.03em', color: '#fff' }}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
