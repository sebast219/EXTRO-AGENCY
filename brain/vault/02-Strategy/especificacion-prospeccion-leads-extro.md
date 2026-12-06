---
date: 2026-11-17
type: strategy
tags: [strategy, lead-generation, outbound, icp, sales]
ai-first: true
status: approved
---

# Especificación maestra de prospección de leads de EXTRO

## For future Claude
Esta nota es la **versión maestra aprobada** (2026-11-17) de la base de datos de prospección que [[EXTRO]] entrega a su vendedora bilingüe (ES/EN) para outbound. La aprobó el fundador [[Sebastián Yepes]] en la sesión de 2026-11-17, tras dos rondas de ajustes. Se guarda para que cualquier extracción, enriquecimiento o redacción de secuencias parta de estos criterios. **Caveat:** los filtros de [[Vibe Prospecting]] (`vpai`) **no estaban comprobados** al escribirla; si la auditoría de filtros cambia algo, actualiza esta nota. El público sigue siendo una hipótesis hasta medir reuniones reales (ver [[estrategia-contenido-web-extro]]).

## Objetivo
Identificar **300 empresas** con oportunidades reales para EXTRO y convertirlas en **reuniones calificadas**. No se trata de juntar 600 correos.

## 1. Público
- B2B, empresas privadas con un decisor contactable y al menos un problema operativo, tecnológico o comercial (Excel/WhatsApp/papel, sistemas desconectados, necesidad de web, CRM, app, portal, automatización, IA o modernización de infraestructura).
- Con o sin web, con o sin área de tecnología.

| Tamaño | Tratamiento |
|---|---|
| 5-200 empleados | Objetivo principal |
| 201-500 | Solo con oportunidad clara; marcar `excepcion_tamano` |
| >500 | Excluidas |

Exclusiones: agencias de software, marketing o diseño (competencia) y entidades públicas.

## 2. Necesidad antes que oferta
- **Si hay un problema concreto identificado, ese problema manda**, sin importar el orden de ofertas.
- El orden **Web → CRM → Software a medida** es una prioridad comercial **solo para oportunidades sin una necesidad mayor identificada**. Web y CRM son puertas de entrada (venta rápida y rentable, as of 2026-11 según el fundador), no lo que necesita cada empresa.

## 3. Sectores, reparto y mercados

| Sector | Empresas | Entrada | Crecimiento |
|---|---|---|---|
| Servicios profesionales (contables, abogados, consultoras, viajes) | 60 | Web, CRM | Portal de clientes, automatizaciones |
| Construcción e inmobiliarias | 60 | Web, CRM | Gestión de obras, app de campo |
| Comercio, distribución y logística | 60 | CRM | Inventario, pedidos, ERP, integraciones |
| Salud y educación | 45 | Web | Agendas, portales, IA y WhatsApp |
| Startups y tecnología | 45 | Web | MVP, apps, APIs, nube, suscripción USD |
| Restaurantes y hostelería | 30 | Web | Pedidos, reservas, domicilios, WhatsApp |

- Mercados: **60 % LATAM hispanohablante** (empezar por Colombia y México) y **40 % EE. UU. y Canadá angloparlantes**.
- Ubicación filtrada por **sede principal** (limitación de la herramienta).
- Máximo **2 contactos por empresa** (hasta 600): un decisor general y el responsable del área del problema.

| Prioridad | Cargos |
|---|---|
| Alta | CEO, Founder/Co-Founder, Owner, Managing Director, General Manager, COO, CTO |
| Media-alta | Commercial Director, Sales Director, Operations Manager |
| Media | Marketing Director (sobre todo webs) |

Calidad: solo correo profesional verificado; teléfono o correo personal solo con aprobación del fundador; deduplicar por empresa y correo.

## 4. Capacidad de inversión
Valor `alta / media / baja / desconocida` + la señal pública que lo justifica (tamaño, expansión, contrataciones, inversión, infraestructura, actividad comercial). **Nunca una cifra inventada.**

## 5. Niveles de prospecto
- **Ideal:** necesidad visible y capacidad de contratar.
- **Potencial:** crece y muestra señales de que necesitará tecnología.
- **Exploratorio:** encaja con el perfil, sin necesidad concreta conocida.

## 6. Estructura de datos (relacionadas por `business_id`)

**`companies.csv`** (una fila por empresa)
- Identidad: `business_id`, empresa, web, sector, empleados, `excepcion_tamano`, ciudad, país
- Mercado: `market` (LATAM / NA), `timezone`, `currency`, idioma
- Diagnóstico: nivel, problema detectado, origen del problema (señal pública / hipótesis), capacidad de inversión, señal de inversión
- Venta: oferta sugerida (por necesidad), oferta de entrada, gancho comercial
- Oportunidad: `opportunity_stage` (estado único de la empresa)
- Trazabilidad: `source_url`, `last_verified_at`

**`contacts.csv`** (una fila por decisor)
- `prospect_id`, `business_id`, nombre, cargo, prioridad del cargo
- correo profesional, `email_language`, LinkedIn, teléfono (si se aprueba)
- `contact_stage`, fecha del último contacto, notas
- `source_url`, `last_verified_at`

Ningún problema se presenta como hecho sin señal pública.

## 7. Embudo
Etapas: prospecto → contactado → respondió → reunión → diseño conceptual → propuesta → cierre → continuidad.
- `contact_stage` registra la conversación con cada persona.
- `opportunity_stage` en `companies.csv` registra el estado de la empresa, así dos contactos de la misma empresa no tienen embudos contradictorios. La etapa de la empresa es la más avanzada que haya alcanzado cualquiera de sus contactos.

Métrica principal: **reuniones calificadas por cada 100 empresas prospectadas**, por sector y oferta. Secundarias: valor de proyectos cerrados y conversión a suscripción por sector.

## 8. Ejecución
1. Instalar `vpai` y autenticar.
2. Auditar qué filtros existen realmente (tamaño, sector, geografía, cargos, verificación de correo).
3. Estimar créditos de la muestra.
4. Muestra de validación: 5 empresas por sector = 30 empresas, hasta 60 contactos.
5. Revisión: calidad, duplicados, pertinencia, fuentes.
6. Estimar créditos de la extracción completa; **no se ejecuta sin aprobación del costo**.
7. Extracción completa: 300 empresas, hasta 600 contactos.
8. Entrega: `companies.csv`, `contacts.csv` y secuencias ES/EN con opción de baja. Los envíos los hace la vendedora; Claude no envía nada.

## Cumplimiento (no verificado, confirmar con asesor)
Colombia: Ley 1581 de 2012 (Habeas Data). EE. UU.: CAN-SPAM (remitente identificado y opción de baja). Canadá: CASL, más estricta con el consentimiento; revisar antes de escribir a contactos canadienses.

## Fuentes
- Decisiones: respuestas del fundador en la sesión de 2026-11-17.
- Herramienta: https://www.vibeprospecting.ai/ (CLI `@vibeprospecting/vpai`).
