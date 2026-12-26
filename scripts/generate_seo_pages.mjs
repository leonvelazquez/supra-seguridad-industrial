import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const catalogPath = path.join(rootDir, 'catalog-data.js');
const indexPath = path.join(rootDir, 'index.html');
const sitemapPath = path.join(rootDir, 'sitemap.xml');

const LASTMOD = '2026-12-19';
const BASE_URL = 'https://supra.shoes';
const ANALYTICS_SNIPPET = `  <!-- Google Analytics 4 + Microsoft Clarity (SUPRA Seguridad Industrial) -->
  <script>
    window.SUPRA_GA4_ID = 'G-JRKW3SLQF7';
    window.SUPRA_CLARITY_ID = 'zs38az1120';
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.supraTrackWa = function (ctaLocation) {
      try {
        if (typeof gtag === 'function') {
          gtag('event', 'wa_click', { target: 'ventas_b2b', cta_location: String(ctaLocation || 'seo') });
        }
      } catch (_) {}
    };
    (function () {
      const isLocal = window.location.protocol === 'file:'
        || window.location.hostname === 'localhost'
        || window.location.hostname === '127.0.0.1';
      const isTest = new URLSearchParams(window.location.search).get('es_prueba') === '1';
      if (window.SUPRA_GA4_ID && !isLocal) {
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(window.SUPRA_GA4_ID);
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', window.SUPRA_GA4_ID, isTest ? { traffic_type: 'internal' } : {});
      }
      window.addEventListener('load', function () {
        if (isLocal || isTest) return;
        setTimeout(function () {
          try {
            (function (c, l, a, r, i, t, y) {
              c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
              t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
              y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
            })(window, document, 'clarity', 'script', window.SUPRA_CLARITY_ID);
          } catch (_) {}
        }, 1500);
      });
    })();
  </script>`;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function webpVariant(imgPath) {
  return imgPath.replace(/\.jpg$/i, '-480.webp');
}

function stripNormForProductSchema(text) {
  return String(text ?? '')
    .replace(/NOM-113-STPS-2009\s*(\(NYCE\))?/gi, '')
    .replace(/NOM-113/gi, '')
    .replace(/NYCE/gi, '')
    .replace(/certificad[oa]s?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();
}

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(catalogPath, 'utf8'), sandbox);
const catalog = sandbox.window.SUPRA_CATALOG;
if (!Array.isArray(catalog) || !catalog.length) {
  throw new Error('Could not load window.SUPRA_CATALOG');
}

const footwear = catalog.filter((x) => x.category !== 'accesorio');

const PAGES = [
  {
    slug: 'calzado-dielectrico',
    title: 'Calzado Dieléctrico NOM-113 (11, 14 y 18 kV) · Fabricante en León | SUPRA',
    metaDesc: 'Calzado y botas dieléctricas certificadas NOM-113-STPS-2009 (11 kV, 14 kV y 18 kV) con casco de policarbonato libre de metal. Stock y sobre pedido directo de planta León. Cotización B2B.',
    h1: 'Calzado dieléctrico industrial en México (11 kV, 14 kV y 18 kV)',
    kicker: 'LÍNEA DE RIESGO ELÉCTRICO · FABRICANTE EN LEÓN, GTO.',
    directAnswer: 'El calzado dieléctrico SUPRA está diseñado para reducir el riesgo de choque eléctrico en mantenimiento industrial, subestaciones y líneas de producción, con modelos validados en 11,000 V, 14,000 V y 18,000 V y casco de protección en policarbonato 100% libre de metal.',
    ctaHref: '../?protection=18000#catalogo',
    ctaLabel: 'Filtrar dieléctricos en el catálogo →',
    waText: 'Hola SUPRA, quiero cotizar calzado dieléctrico NOM-113 (11/14/18 kV) para mi planta.',
    items: footwear.filter((x) => /dieléctric/i.test(x.protectionLabel || '')),
    faqs: [
      {
        q: '¿Qué niveles de protección dieléctrica fabrica SUPRA Seguridad Industrial?',
        a: 'SUPRA fabrica calzado industrial dieléctrico en tres niveles: 11,000 V, 14,000 V y 18,000 V, según el modelo y el compuesto de suela (poliuretano, TPU, hule o elastómero). Todos los modelos dieléctricos utilizan casco de protección en policarbonato no metálico.'
      },
      {
        q: '¿Cuál es la diferencia entre calzado dieléctrico y calzado antiestático ESD?',
        a: 'El calzado dieléctrico aísla al usuario frente a descargas eléctricas de alto voltaje, mientras que el calzado ESD disipa electricidad estática de forma controlada (100 kΩ – 1,000 MΩ) para proteger componentes electrónicos. Nunca deben intercambiarse entre sí porque cumplen funciones eléctricas opuestas.'
      },
      {
        q: '¿Qué modelos dieléctricos tienen disponibilidad en stock en planta León?',
        a: 'Entre los modelos dieléctricos con stock habitual en planta León destacan DOVEL-PUtPU, PANTHER-PUPU, CLOUD, tich-pu, Uniflex-pu, Euroflex-pu, DARKNESS, tiB-pu, wAR-h, GM-PU, P600-M, 012-pu y 012-h. La disponibilidad exacta por corrida se confirma al emitir la solicitud de cotización (RFQ).'
      },
      {
        q: '¿Cómo puedo solicitar fichas técnicas y dictámenes para auditoría de Seguridad e Higiene (EH&S)?',
        a: 'Desde cada ficha en el catálogo de supra.shoes puedes descargar la Ficha Técnica (TDS) en PDF al instante y solicitar los dictámenes NYCE vigentes de NOM-113-STPS-2009 junto con el certificado ISO 9001:2015 directamente al equipo de planta en León.'
      }
    ]
  },
  {
    slug: 'calzado-esd',
    title: 'Calzado Antiestático ESD NOM-113 (100 kΩ–1,000 MΩ) · Planta León | SUPRA',
    metaDesc: '10 modelos de calzado de seguridad antiestático ESD (100 kΩ–1,000 MΩ) para electrónica, ensamble automotriz y áreas EPA. MEGAOHM en stock y 9 modelos sobre pedido directo de fábrica.',
    h1: 'Calzado antiestático ESD industrial (100 kΩ – 1,000 MΩ)',
    kicker: 'CONTROL DE DESCARGA ELECTROSTÁTICA · PLANTA LEÓN, GTO.',
    directAnswer: 'La línea antiestática ESD de SUPRA disipa la carga electrostática corporal dentro del rango técnico de 100 kΩ a 1,000 MΩ para proteger tarjetas electrónicas, arneses y líneas de ensamble automotriz, combinando suelas conductivas de PU o hule con casco de protección en policarbonato.',
    ctaHref: '../?protection=esd#catalogo',
    ctaLabel: 'Filtrar modelos ESD en el catálogo →',
    waText: 'Hola SUPRA, quiero cotizar calzado antiestático ESD (100 kΩ–1,000 MΩ) para mi planta.',
    items: footwear.filter((x) => x.protection === 'esd' || /esd|antiestátic/i.test(x.protectionLabel || '')),
    faqs: [
      {
        q: '¿Qué rango de resistencia eléctrica cubre el calzado ESD de SUPRA?',
        a: 'La línea ESD de SUPRA opera en el rango disipativo de 100 kΩ a 1,000 MΩ, adecuado para áreas EPA (Electrostatic Protected Areas), manufactura electrónica, ensamble automotriz y líneas con componentes sensibles a descargas electrostáticas.'
      },
      {
        q: '¿Tienen calzado antiestático ESD en stock o solo sobre pedido?',
        a: 'El modelo MEGAOHM (borceguí ESD en micropiel hidrofugada con suela PU/PU antiestática) forma parte de la línea de stock en planta León. Además, fabricamos 9 modelos ESD adicionales sobre pedido (Pe-Tichvu5cpa, Pe-TiMw-esd-pu, Pe-TiCHw-esd-pu, P-101-PU-ESD, PE-402-PUPU-ESD, PE-ROPWOK-PUPU-ESD, PEC014AAAN-PU-ESD, PEC302AAAN-PU-ESD y WOLF-ESD) en versiones choclo, botín, bota Roper y borceguí.'
      },
      {
        q: '¿El calzado ESD se puede usar en trabajos con riesgo eléctrico de alto voltaje?',
        a: 'No. El calzado ESD está diseñado para conducir y disipar estática hacia el piso, por lo que no debe utilizarse ante riesgo de choque eléctrico de alto voltaje; para ese riesgo se requiere calzado dieléctrico.'
      },
      {
        q: '¿Cómo solicito cotización B2B o pruebas de desgaste (Wear Trial) para planta?',
        a: 'Puedes seleccionar los modelos ESD en el catálogo oficial de supra.shoes, ingresar tu matriz de tallas y enviar una Solicitud Formal de Cotización (RFQ) con folio asignado directo a ventas en planta León.'
      }
    ]
  },
  {
    slug: 'calzado-fundicion',
    title: 'Botín Fundidor NOM-113 y Suela Hule Acrilonitrilo · Directo de Fábrica | SUPRA',
    metaDesc: 'Botines fundidores sin agujetas (P401VUDG, PE402.1-DDAT, P401-PREMIER) con suela de hule acrilonitrilo para fundición, soldadura, metalmecánica y aceites. Cotización B2B planta León.',
    h1: 'Botín fundidor y calzado con suela de hule acrilonitrilo',
    kicker: 'FUNDICIÓN, SOLDADURA Y USO RUDO · PLANTA LEÓN, GTO.',
    directAnswer: 'Para operaciones de fundición, soldadura, metalmecánica y contacto con aceites o hidrocarburos, SUPRA fabrica botines fundidores sin agujetas (P401VUDG, PE402.1-DDAT y P401-PREMIER) y borceguíes de uso rudo con suela de hule acrilonitrilo y opción de protector metatarsal dieléctrico.',
    ctaHref: '../?q=acrilonitrilo#catalogo',
    ctaLabel: 'Buscar modelos acrilonitrilo en el catálogo →',
    waText: 'Hola SUPRA, quiero cotizar botín fundidor / calzado con suela de hule acrilonitrilo NOM-113 para mi planta.',
    items: footwear.filter((x) => /acrilonitrilo|fundi|hule/i.test([x.model, x.functionalTitle, x.description, JSON.stringify(x.specs || {})].join(' '))),
    faqs: [
      {
        q: '¿Qué características tienen los botines fundidores P401VUDG, PE402.1-DDAT y P401-PREMIER?',
        a: 'Son botines de seguridad estilo fundidor sin agujetas externas para evitar retención de chispas o escoria, equipados con suela de hule o doble densidad con patín de hule acrilonitrilo resistente a aceites, hidrocarburos y alta exigencia térmica en piso.'
      },
      {
        q: '¿Por qué elegir suela de hule acrilonitrilo en metalmecánica y fundición?',
        a: 'El hule con acrilonitrilo ofrece mayor resistencia a la abrasión, a hidrocarburos y a temperaturas de superficie frente a suelas convencionales, extendiendo la vida útil del calzado en plantas metalmecánicas, pailería y fundición.'
      },
      {
        q: '¿Se puede añadir protección metatarsal o plantilla anticlavo a estos modelos?',
        a: 'Sí. SUPRA cuenta con accesorios técnicos en stock como el PROTECTOR ARTI (protector metatarsal articulado 100% dieléctrico) y la PLANTA ANTICLAVO textil libre de metal, además de modelos con protección metatarsal integrada sobre pedido.'
      },
      {
        q: '¿Cuál es la disponibilidad de los botines fundidores?',
        a: 'Los botines fundidores (P401VUDG, PE402.1-DDAT y P401-PREMIER) y los modelos TOUGH-AN y TOUGH-PUAN se fabrican sobre pedido en nuestra planta de León, Guanajuato; el tiempo de entrega se confirma en la cotización formal según programación de planta.'
      }
    ]
  },
  {
    slug: 'calzado-logistica',
    title: 'Calzado de Seguridad en Stock NOM-113 para Logística y CEDIS | SUPRA',
    metaDesc: '14 modelos de calzado industrial certificado NOM-113-STPS-2009 en stock en planta León para logística, CEDIS y manufactura. Suelas ligeras PU/TPU y cotización directa B2B.',
    h1: 'Calzado de seguridad en stock para logística, almacén y manufactura',
    kicker: 'STOCK EN PLANTA LEÓN · LOGÍSTICA, CEDIS Y OPERACIÓN DIARIA',
    directAnswer: 'Para cuadrillas de logística, CEDIS, almacén y manufactura general que requieren dotación ágil y comodidad en jornadas de 8 a 12 horas, SUPRA mantiene 14 modelos de calzado industrial en stock en planta León y 3 accesorios técnicos, con suelas ligeras de poliuretano, TPU y elastómero antiderrapante.',
    ctaHref: '../?avail=stock#catalogo',
    ctaLabel: 'Ver los 14 modelos en stock →',
    waText: 'Hola SUPRA, quiero cotizar calzado de seguridad NOM-113 en stock para logística / almacén.',
    items: footwear.filter((x) => x.availability === 'stock'),
    faqs: [
      {
        q: '¿Qué modelos de calzado industrial mantiene SUPRA en stock en planta León?',
        a: 'La línea de stock en planta incluye 14 modelos de calzado (DOVEL-PUtPU, PANTHER-PUPU, CLOUD, tich-pu, Uniflex-pu, Euroflex-pu, DARKNESS, tiB-pu, wAR-h, GM-PU, MEGAOHM, P600-M, 012-pu y 012-h) más 3 accesorios técnicos (Planta Anticlavo, Protector Arti y Plantilla Confort de Poliuretano).'
      },
      {
        q: '¿Qué suela conviene para operadores que caminan todo el turno en almacén o CEDIS?',
        a: 'Las suelas de poliuretano (PU) y doble densidad PU/TPU ofrecen menor peso y mejor absorción de impacto en pisos de concreto pulido, ayudando a reducir fatiga en jornadas largas de picking, surtido y embarques.'
      },
      {
        q: '¿Pueden abastecer también calzado para personal de oficina y choferes en la misma planta?',
        a: 'Sí. A través de nuestra división de Manufactura Especial y Línea Corporativa fabricamos calzado ejecutivo y casual (Dress Shoe, Chelsea, Loafer y Sneaker) sin mínimos de compra para uso administrativo y oficina (sin certificación NOM-113-STPS).'
      },
      {
        q: '¿Cómo solicito una cotización con matriz de tallas para mi cuadrilla?',
        a: 'En el catálogo oficial de supra.shoes puedes agregar uno o varios modelos a tu cotización, capturar los pares por talla (corrida completa) y enviar la Solicitud Formal de Cotización (RFQ) con folio único y respaldo automático en PDF.'
      }
    ]
  }
];

function renderPage(p) {
  const canonicalUrl = `${BASE_URL}/${p.slug}/`;
  const otherLinks = PAGES.filter((x) => x.slug !== p.slug)
    .map((x) => `<a class="pill-link" href="../${x.slug}/">${esc(x.slug.replace('calzado-', '').replace(/^\w/, (c) => c.toUpperCase()))}</a>`)
    .join('\n          ');

  const cardsHtml = p.items.map((item, idx) => {
    const imgJpg = `../${item.images[0]}`;
    const imgWebp = `../${webpVariant(item.images[0])}`;
    const isStock = item.availability === 'stock';
    const sole = (item.specs && (item.specs.SUELA || item.specs['SUELA / MATERIAL'])) || 'Ver ficha técnica';
    const corrida = (item.specs && item.specs.CORRIDA) || 'Consultar corrida';
    const loadAttrs = idx === 0 ? 'fetchpriority="high" decoding="async"' : idx === 1 ? 'decoding="async"' : 'loading="lazy" decoding="async"';
    return `        <article class="prod-card">
          <a href="../#modelo=${encodeURIComponent(item.id)}" class="prod-img-wrap" aria-label="Ver ficha técnica de ${esc(item.model)}">
            <picture>
              <source type="image/webp" srcset="${esc(imgWebp)}" />
              <img src="${esc(imgJpg)}" alt="${esc(item.model)} — ${esc(item.functionalTitle)}" width="480" height="360" ${loadAttrs} />
            </picture>
          </a>
          <div class="prod-body">
            <div class="prod-top">
              <h3><a href="../#modelo=${encodeURIComponent(item.id)}">${esc(item.model)}</a></h3>
              <span class="badge ${isStock ? 'badge-stock' : 'badge-order'}">${isStock ? 'Stock en planta' : 'Sobre pedido'}</span>
            </div>
            <p class="prod-sub">${esc(item.functionalTitle)}</p>
            <div class="prod-meta">${esc(item.brand)} · ${esc(item.protectionLabel)}</div>
            <div class="prod-meta">Suela: ${esc(sole)} · Corrida ${esc(corrida)}</div>
            <a class="prod-cta" href="../#modelo=${encodeURIComponent(item.id)}">Ver ficha y cotizar →</a>
          </div>
        </article>`;
  }).join('\n');

  const tableRows = p.items.map((item) => {
    const sole = (item.specs && (item.specs.SUELA || item.specs['SUELA / MATERIAL'])) || 'Ver ficha';
    const corrida = (item.specs && item.specs.CORRIDA) || 'Consultar';
    const avail = item.availability === 'stock' ? 'Stock en planta' : 'Sobre pedido';
    return `            <tr>
              <td><a href="../#modelo=${encodeURIComponent(item.id)}"><strong>${esc(item.model)}</strong></a></td>
              <td>${esc(item.functionalTitle)}</td>
              <td>${esc(item.brand)}</td>
              <td>${esc(item.protectionLabel)}</td>
              <td>${esc(sole)}</td>
              <td>${esc(corrida)}</td>
              <td>${esc(avail)}</td>
            </tr>`;
  }).join('\n');

  const faqsHtml = p.faqs.map((f) => `        <details class="faq-item" open>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`).join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: p.title,
        description: p.metaDesc,
        inLanguage: 'es-MX',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        about: { '@id': `${BASE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: p.h1, item: canonicalUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: p.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.metaDesc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="icon" href="../favicon.ico" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="SUPRA Seguridad Industrial S.A. de C.V." />
  <meta property="og:locale" content="es_MX" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.metaDesc)}" />
  <meta property="og:image" content="${BASE_URL}/og-image-v2.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.title)}" />
  <meta name="twitter:description" content="${esc(p.metaDesc)}" />
  <meta name="twitter:image" content="${BASE_URL}/og-image-v2.jpg" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
${ANALYTICS_SNIPPET}
  <style>
    :root {
      --bg: #09090b;
      --surface: #111114;
      --border: rgba(255, 255, 255, 0.12);
      --ink: #fafafa;
      --muted: #a1a1aa;
      --body: #d4d4d8;
      --accent: #ed1c24;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--body);
      line-height: 1.6;
    }
    a { color: #ffffff; text-underline-offset: 3px; }
    a:hover { color: var(--accent); }
    header {
      border-bottom: 1px solid var(--border);
      background: rgba(9, 9, 11, 0.94);
      position: sticky;
      top: 0;
      z-index: 20;
      backdrop-filter: blur(8px);
      padding: 0.9rem 1.25rem;
    }
    .wrap { max-width: 1180px; margin: 0 auto; }
    .hdr-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
    .nav-links { display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap; }
    .back-link, .pill-link {
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      padding: 0.45rem 0.85rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      color: #e4e4e7;
    }
    .back-link:hover, .pill-link:hover { border-color: var(--accent); color: #fff; }
    main { padding: 2.5rem 1.25rem 4rem; }
    .breadcrumb { font-size: 0.85rem; color: var(--muted); margin-bottom: 1rem; }
    .breadcrumb a { color: var(--muted); text-decoration: none; }
    .breadcrumb a:hover { color: #fff; }
    .kicker {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.6rem;
    }
    h1 {
      color: var(--ink);
      font-size: clamp(1.75rem, 3.6vw, 2.6rem);
      line-height: 1.14;
      margin: 0 0 1rem;
      letter-spacing: -0.02em;
    }
    .lead {
      font-size: 1.05rem;
      color: var(--body);
      max-width: 78ch;
      margin: 0 0 1.5rem;
    }
    .cta-row { display: flex; gap: 0.85rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      background: var(--accent);
      color: #fff;
      font-weight: 700;
      font-size: 0.92rem;
      text-decoration: none;
    }
    .btn-primary:hover { background: #c8161d; color: #fff; }
    .btn-secondary {
      display: inline-flex;
      align-items: center;
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: #fff;
      font-weight: 600;
      font-size: 0.92rem;
      text-decoration: none;
    }
    .btn-secondary:hover { border-color: rgba(255,255,255,0.35); color: #fff; }
    h2 {
      color: var(--ink);
      font-size: 1.35rem;
      margin: 2.5rem 0 1rem;
      letter-spacing: -0.01em;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
      gap: 1.25rem;
    }
    .prod-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .prod-img-wrap {
      display: block;
      aspect-ratio: 4 / 3;
      background: #e5e7eb;
      overflow: hidden;
    }
    .prod-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .prod-body {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      flex: 1;
    }
    .prod-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; }
    .prod-top h3 { margin: 0; font-size: 1rem; color: var(--ink); }
    .prod-top h3 a { text-decoration: none; color: var(--ink); }
    .prod-top h3 a:hover { color: var(--accent); }
    .badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.15rem 0.5rem;
      border-radius: 4px;
      white-space: nowrap;
    }
    .badge-stock { background: rgba(16, 185, 129, 0.15); color: #34d399; }
    .badge-order { background: rgba(255, 255, 255, 0.08); color: #a1a1aa; }
    .prod-sub { margin: 0; font-size: 0.88rem; color: #e4e4e7; }
    .prod-meta { font-size: 0.8rem; color: var(--muted); }
    .prod-cta {
      margin-top: auto;
      padding-top: 0.65rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--accent);
      text-decoration: none;
    }
    .prod-cta:hover { text-decoration: underline; }
    .table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface);
    }
    table { width: 100%; border-collapse: collapse; font-size: 0.86rem; text-align: left; }
    th, td { padding: 0.75rem 0.9rem; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-weight: 600; background: rgba(255,255,255,0.02); }
    tr:last-child td { border-bottom: 0; }
    .faq-list { display: grid; gap: 0.75rem; }
    .faq-item {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.25rem;
    }
    .faq-item summary {
      color: var(--ink);
      font-weight: 700;
      font-size: 0.98rem;
      cursor: pointer;
    }
    .faq-item p { margin: 0.65rem 0 0; font-size: 0.93rem; color: var(--body); }
    footer {
      border-top: 1px solid var(--border);
      padding: 2rem 1.25rem;
      font-size: 0.85rem;
      color: var(--muted);
    }
    .footer-row { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; align-items: center; }
  </style>
</head>
<body>
  <header>
    <div class="wrap hdr-row">
      <a href="../" aria-label="Volver al inicio de SUPRA Seguridad Industrial">
        <img src="../supra_logo_oficial_480.webp" alt="SUPRA Seguridad Industrial S.A. de C.V." width="110" height="34" decoding="async" style="display:block;height:34px;width:auto;" />
      </a>
      <nav class="nav-links" aria-label="Navegación de líneas por riesgo">
        <a class="back-link" href="../">← Catálogo completo</a>
          <a class="pill-link" href="../guia-nom-113/">Guía NOM-113</a>
          ${otherLinks}
      </nav>
    </div>
  </header>

  <main>
    <div class="wrap">
      <div class="breadcrumb"><a href="../">Inicio</a> / ${esc(p.h1)}</div>
      <div class="kicker">${esc(p.kicker)}</div>
      <h1>${esc(p.h1)}</h1>
      <p class="lead">${esc(p.directAnswer)}</p>
      <div class="cta-row">
        <a class="btn-primary" href="${esc(p.ctaHref)}">${esc(p.ctaLabel)}</a>
        <a class="btn-secondary" href="https://wa.me/524772169531?text=${encodeURIComponent(p.waText)}" target="_blank" rel="noopener noreferrer" onclick="window.supraTrackWa && window.supraTrackWa('seo_${esc(p.slug)}')">Cotizar por WhatsApp</a>
        <a class="btn-secondary" href="../#contacto">Contactar a planta León</a>
      </div>

      <h2>Modelos oficiales (${p.items.length} referencias)</h2>
      <div class="grid">
${cardsHtml}
      </div>

      <h2>Especificaciones técnicas comparadas</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Descripción</th>
              <th>Marca</th>
              <th>Protección</th>
              <th>Suela</th>
              <th>Corrida</th>
              <th>Disponibilidad</th>
            </tr>
          </thead>
          <tbody>
${tableRows}
          </tbody>
        </table>
      </div>

      <h2>Preguntas frecuentes para Compras y Seguridad Industrial (EH&amp;S)</h2>
      <div class="faq-list">
${faqsHtml}
      </div>
    </div>
  </main>

  <footer>
    <div class="wrap footer-row">
      <div>
        <strong style="color:#fff;">SUPRA Seguridad Industrial S.A. de C.V.</strong> · León de los Aldama, Guanajuato, México · ISO 9001:2015 (A501QA25-SGC-0805)
      </div>
      <div class="nav-links">
        <a href="../">Inicio</a>
        <a href="../guia-nom-113/">Guía NOM-113</a>
        <a href="../privacidad/">Aviso de Privacidad</a>
        <a href="mailto:info@supra.shoes">info@supra.shoes</a>
        <a href="https://wa.me/524772169531?text=${encodeURIComponent(p.waText)}" target="_blank" rel="noopener noreferrer" onclick="window.supraTrackWa && window.supraTrackWa('seo_${esc(p.slug)}_footer')">WhatsApp Ventas</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

// 1. Write the 4 static risk pages (A-10)
for (const p of PAGES) {
  const dir = path.join(rootDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderPage(p), 'utf8');
  console.log(`Generated ${p.slug}/index.html (${p.items.length} items)`);
}

// 1b. Write the AEO Pillar Guide: /guia-nom-113/ (using only published site data, zero per-model dictamen numbers per C-04)
function renderGuiaNom113() {
  const canonicalUrl = `${BASE_URL}/guia-nom-113/`;
  const title = 'Guía NOM-113-STPS-2009: Dieléctrico vs ESD vs Fundición para Auditorías STPS | SUPRA';
  const metaDesc = 'Tabla comparativa para auditorías STPS y comités de EH&S en México: diferencias entre calzado dieléctrico (11–18 kV), antiestático ESD (100 kΩ–1,000 MΩ) y botín fundidor con suela de hule 30% acrilonitrilo.';

  const dielecPage = PAGES.find((x) => x.slug === 'calzado-dielectrico');
  const esdPage = PAGES.find((x) => x.slug === 'calzado-esd');
  const fundPage = PAGES.find((x) => x.slug === 'calzado-fundicion');
  const logPage = PAGES.find((x) => x.slug === 'calzado-logistica');

  const dielecStockCount = dielecPage.items.filter((x) => x.availability === 'stock').length;
  const dielecOrderCount = dielecPage.items.length - dielecStockCount;
  const esdStockCount = esdPage.items.filter((x) => x.availability === 'stock').length;
  const esdOrderCount = esdPage.items.length - esdStockCount;

  const faqs = [
    {
      q: '¿Se puede usar calzado antiestático ESD en trabajos con riesgo eléctrico de alto voltaje?',
      a: 'No. El calzado ESD está diseñado para disipar electricidad estática hacia el piso dentro del rango de 100 kΩ a 1,000 MΩ, por lo que conduce corriente de forma controlada y no protege contra choque eléctrico de alto voltaje. Para riesgo eléctrico se requiere calzado dieléctrico (11 kV, 14 kV o 18 kV) con casco de policarbonato libre de metal.'
    },
    {
      q: '¿Qué pruebas mecánicas y eléctricas de NOM-113-STPS-2009 cubre la línea industrial de SUPRA?',
      a: 'La línea industrial de SUPRA (47 modelos certificados NOM-113-STPS-2009 bajo el organismo NYCE, más 3 accesorios técnicos) contempla resistencia al impacto en puntera de 101.7 J y compresión estática de 1,135 Kg con casco de policarbonato, además de protección dieléctrica (11,000 V, 14,000 V y 18,000 V) o antiestática ESD (100 kΩ – 1,000 MΩ) según el modelo.'
    },
    {
      q: '¿Por qué en fundición y soldadura se recomienda botín fundidor sin agujetas y suela de hule acrilonitrilo?',
      a: 'El diseño tipo botín fundidor sin agujetas externas (como P401VUDG, PE402.1-DDAT y P401-PREMIER) evita que chispas o escoria queden atrapadas en el empeine, mientras que la suela de hule acrilonitrilo resiste mejor la abrasión, aceites, hidrocarburos y exigencia térmica en piso frente a suelas convencionales.'
    },
    {
      q: '¿Cómo obtener fichas técnicas y dictámenes NYCE vigentes para una auditoría de la STPS o alta de proveedor?',
      a: 'Desde el catálogo en supra.shoes puedes descargar al instante la Ficha Técnica (TDS) en PDF de cada modelo. Al enviar una Solicitud Formal de Cotización (RFQ), el equipo comercial de planta en León integra al expediente los extractos vigentes de dictámenes de laboratorio NYCE / EMA aplicables y el certificado ISO 9001:2015 (A501QA25-SGC-0805).'
    },
    {
      q: '¿El calzado corporativo o ejecutivo de SUPRA cuenta con certificación NOM-113-STPS-2009?',
      a: 'No. La Línea Ejecutiva y Uniforme Corporativo (Dress Shoe, Chelsea, Loafer y Sneaker) es de uso administrativo / oficina sin puntera ni certificación NOM-113-STPS. Para personal que ingresa a piso operativo con requerimiento normativo, debe seleccionarse exclusivamente calzado de la división Calzado Industrial (NOM-113).'
    }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#article`,
        url: canonicalUrl,
        headline: 'Guía NOM-113-STPS-2009: Dieléctrico vs ESD vs Fundición para auditorías STPS',
        description: metaDesc,
        inLanguage: 'es-MX',
        datePublished: LASTMOD,
        dateModified: LASTMOD,
        author: { '@id': `${BASE_URL}/#organization` },
        publisher: { '@id': `${BASE_URL}/#organization` },
        isPartOf: { '@id': `${BASE_URL}/#website` },
        about: [
          { '@type': 'Thing', name: 'NOM-113-STPS-2009' },
          { '@type': 'Thing', name: 'Calzado dieléctrico industrial' },
          { '@type': 'Thing', name: 'Calzado antiestático ESD' },
          { '@type': 'Thing', name: 'Botín fundidor con suela de hule acrilonitrilo' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guía NOM-113-STPS-2009', item: canonicalUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const faqsHtml = faqs.map((f) => `        <details class="faq-item" open>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`).join('\n');

  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="icon" href="../favicon.ico" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="SUPRA Seguridad Industrial S.A. de C.V." />
  <meta property="og:locale" content="es_MX" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:image" content="${BASE_URL}/og-image-v2.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(metaDesc)}" />
  <meta name="twitter:image" content="${BASE_URL}/og-image-v2.jpg" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
${ANALYTICS_SNIPPET}
  <style>
    :root {
      --bg: #09090b;
      --surface: #111114;
      --border: rgba(255, 255, 255, 0.12);
      --ink: #fafafa;
      --muted: #a1a1aa;
      --body: #d4d4d8;
      --accent: #ed1c24;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--body);
      line-height: 1.6;
    }
    a { color: #ffffff; text-underline-offset: 3px; }
    a:hover { color: var(--accent); }
    header {
      border-bottom: 1px solid var(--border);
      background: rgba(9, 9, 11, 0.94);
      position: sticky;
      top: 0;
      z-index: 20;
      backdrop-filter: blur(8px);
      padding: 0.9rem 1.25rem;
    }
    .wrap { max-width: 1180px; margin: 0 auto; }
    .hdr-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
    .nav-links { display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap; }
    .back-link, .pill-link {
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      padding: 0.45rem 0.85rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      color: #e4e4e7;
    }
    .back-link:hover, .pill-link:hover { border-color: var(--accent); color: #fff; }
    main { padding: 2.5rem 1.25rem 4rem; }
    .breadcrumb { font-size: 0.85rem; color: var(--muted); margin-bottom: 1rem; }
    .breadcrumb a { color: var(--muted); text-decoration: none; }
    .breadcrumb a:hover { color: #fff; }
    .kicker {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.6rem;
    }
    h1 {
      color: var(--ink);
      font-size: clamp(1.75rem, 3.6vw, 2.6rem);
      line-height: 1.14;
      margin: 0 0 1rem;
      letter-spacing: -0.02em;
    }
    .lead {
      font-size: 1.05rem;
      color: var(--body);
      max-width: 80ch;
      margin: 0 0 1.5rem;
    }
    .cta-row { display: flex; gap: 0.85rem; flex-wrap: wrap; margin-bottom: 2.25rem; }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      background: var(--accent);
      color: #fff;
      font-weight: 700;
      font-size: 0.92rem;
      text-decoration: none;
    }
    .btn-primary:hover { background: #c8161d; color: #fff; }
    .btn-secondary {
      display: inline-flex;
      align-items: center;
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: #fff;
      font-weight: 600;
      font-size: 0.92rem;
      text-decoration: none;
    }
    .btn-secondary:hover { border-color: rgba(255,255,255,0.35); color: #fff; }
    h2 {
      color: var(--ink);
      font-size: 1.35rem;
      margin: 2.5rem 0 0.85rem;
      letter-spacing: -0.01em;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      margin: 1.5rem 0 2rem;
    }
    .kpi-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.1rem 1.25rem;
    }
    .kpi-label { font-size: 0.8rem; color: var(--muted); }
    .kpi-val { font-size: 1.35rem; font-weight: 700; color: var(--ink); margin-top: 0.25rem; }
    .kpi-note { font-size: 0.82rem; color: var(--muted); margin-top: 0.35rem; }
    .table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface);
    }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; text-align: left; }
    th, td { padding: 0.85rem 1rem; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { color: var(--ink); font-weight: 700; background: rgba(255,255,255,0.03); }
    tr:last-child td { border-bottom: 0; }
    .warn-box {
      margin-top: 1.25rem;
      padding: 1rem 1.25rem;
      border-radius: 10px;
      border: 1px solid rgba(237, 28, 36, 0.35);
      background: rgba(237, 28, 36, 0.08);
      color: #f4f4f5;
      font-size: 0.92rem;
    }
    .cards-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 1.1rem;
    }
    .info-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.25rem;
    }
    .info-card h3 { margin: 0 0 0.5rem; font-size: 1.02rem; color: var(--ink); }
    .info-card p, .info-card li { font-size: 0.9rem; color: var(--body); }
    .info-card ul, .info-card ol { margin: 0.5rem 0 0; padding-left: 1.2rem; display: grid; gap: 0.45rem; }
    .faq-list { display: grid; gap: 0.75rem; }
    .faq-item {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.25rem;
    }
    .faq-item summary {
      color: var(--ink);
      font-weight: 700;
      font-size: 0.98rem;
      cursor: pointer;
    }
    .faq-item p { margin: 0.65rem 0 0; font-size: 0.93rem; color: var(--body); }
    footer {
      border-top: 1px solid var(--border);
      padding: 2rem 1.25rem;
      font-size: 0.85rem;
      color: var(--muted);
    }
    .footer-row { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; align-items: center; }
  </style>
</head>
<body>
  <header>
    <div class="wrap hdr-row">
      <a href="../" aria-label="Volver al inicio de SUPRA Seguridad Industrial">
        <img src="../supra_logo_oficial_480.webp" alt="SUPRA Seguridad Industrial S.A. de C.V." width="110" height="34" decoding="async" style="display:block;height:34px;width:auto;" />
      </a>
      <nav class="nav-links" aria-label="Navegación de guías técnicas">
        <a class="back-link" href="../">← Catálogo completo</a>
        <a class="pill-link" href="../calzado-dielectrico/">Dieléctrico</a>
        <a class="pill-link" href="../calzado-esd/">ESD</a>
        <a class="pill-link" href="../calzado-fundicion/">Fundición</a>
        <a class="pill-link" href="../calzado-logistica/">Logística</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="wrap">
      <div class="breadcrumb"><a href="../">Inicio</a> / Guía NOM-113-STPS-2009</div>
      <div class="kicker">GUÍA TÉCNICA DE REFERENCIA PARA AUDITORÍAS STPS Y COMITÉS EH&amp;S</div>
      <h1>NOM-113-STPS-2009: Dieléctrico vs ESD vs Fundición</h1>
      <p class="lead">
        Referencia práctica para responsables de Seguridad e Higiene (EH&amp;S) y Compras Industriales en México. Compara la función eléctrica, construcción de suela, compatibilidad operativa y disponibilidad en planta León de la línea industrial de SUPRA Seguridad Industrial S.A. de C.V. (47 modelos certificados NOM-113-STPS-2009 bajo NYCE + 3 accesorios técnicos, con sistema de gestión ISO 9001:2015).
      </p>
      <div class="cta-row">
        <a class="btn-primary" href="../#catalogo">Explorar catálogo paramétrico (47 + 3) →</a>
        <a class="btn-secondary" href="https://wa.me/524772169531?text=${encodeURIComponent('Hola SUPRA, necesito asesoría técnica NOM-113-STPS-2009 y expediente NYCE/ISO para auditoría en mi planta.')}" target="_blank" rel="noopener noreferrer" onclick="window.supraTrackWa && window.supraTrackWa('seo_guia_nom_113')">Consultar por WhatsApp</a>
        <a class="btn-secondary" href="../#contacto">Solicitar expediente EH&amp;S a planta León</a>
      </div>

      <div class="kpi-grid" aria-label="Parámetros base NOM-113 e ISO 9001">
        <div class="kpi-card">
          <div class="kpi-label">Impacto en puntera (casco policarbonato)</div>
          <div class="kpi-val">101.7 J</div>
          <div class="kpi-note">NOM-113-STPS-2009 · Organismo NYCE</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Compresión estática</div>
          <div class="kpi-val">1,135 Kg</div>
          <div class="kpi-note">Protección de puntera no metálica</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Cobertura eléctrica por línea</div>
          <div class="kpi-val">11–18 kV · ESD</div>
          <div class="kpi-note">Dieléctrico o disipativo 100 kΩ–1,000 MΩ</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Sistema de Gestión de Calidad</div>
          <div class="kpi-val">ISO 9001:2015</div>
          <div class="kpi-note">Cert. A501QA25-SGC-0805 (vig. 01/10/2028)</div>
        </div>
      </div>

      <h2>Tabla comparativa: Dieléctrico vs ESD vs Fundición</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Criterio de auditoría STPS</th>
              <th>Calzado Dieléctrico</th>
              <th>Calzado Antiestático ESD</th>
              <th>Fundición, Soldadura y Uso Rudo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Función principal</strong></td>
              <td>Aislamiento eléctrico frente a riesgo de choque en mantenimiento, subestaciones y líneas energizadas.</td>
              <td>Disipación controlada de carga electrostática corporal hacia piso conductivo en áreas EPA.</td>
              <td>Protección mecánica y térmica en piso frente a chispas, escoria, aceites, hidrocarburos y abrasión.</td>
            </tr>
            <tr>
              <td><strong>Parámetro eléctrico publicado</strong></td>
              <td><strong>11,000 V, 14,000 V y 18,000 V</strong> según modelo y compuesto de suela.</td>
              <td><strong>100 kΩ a 1,000 MΩ</strong> (100 kΩ – 1,000,000 kΩ).</td>
              <td>Modelos con casco de policarbonato no metálico; ver ficha técnica de cada SKU para especificación eléctrica.</td>
            </tr>
            <tr>
              <td><strong>Casco de protección</strong></td>
              <td>Policarbonato 100% libre de metal (101.7 J impacto · 1,135 Kg compresión).</td>
              <td>Policarbonato (101.7 J impacto · 1,135 Kg compresión).</td>
              <td>Policarbonato (101.7 J impacto · 1,135 Kg compresión) y opción metatarsal.</td>
            </tr>
            <tr>
              <td><strong>Suela y construcción clave</strong></td>
              <td>Poliuretano (PU), doble densidad PU/TPU, hule o elastómero antiderrapante.</td>
              <td>PU antiestática o hule conductivo con plantilla de costuras conductivas.</td>
              <td><strong>Hule acrilonitrilo</strong> y botín fundidor sin agujetas externas (<code>P401VUDG</code>, <code>PE402.1-DDAT</code>, <code>P401-PREMIER</code>).</td>
            </tr>
            <tr>
              <td><strong>Sectores típicos</strong></td>
              <td>Energía, subestaciones, mantenimiento eléctrico industrial, manufactura general.</td>
              <td>Electrónica, ensamble automotriz, arneses, cuartos limpios y áreas EPA.</td>
              <td>Fundición, soldadura, pailería, metalmecánica y contacto con hidrocarburos.</td>
            </tr>
            <tr>
              <td><strong>Regla crítica en auditoría</strong></td>
              <td><strong>No sustituye al ESD</strong> en áreas de ensamble electrónico sensible.</td>
              <td><strong>Prohibido en alto voltaje</strong> (conduce estática hacia el piso).</td>
              <td>Evitar agujetas expuestas en vaciado/soldadura; complementar con metatarsal si el análisis de riesgo lo exige.</td>
            </tr>
            <tr>
              <td><strong>Disponibilidad en planta León</strong></td>
              <td>${dielecStockCount} modelos en stock + ${dielecOrderCount} sobre pedido (${dielecPage.items.length} referencias).</td>
              <td>${esdStockCount} modelo en stock (<code>MEGAOHM</code>) + ${esdOrderCount} sobre pedido (${esdPage.items.length} referencias).</td>
              <td>Botines fundidores y modelos acrilonitrilo sobre pedido (${fundPage.items.length} referencias con suela hule/acrilonitrilo); accesorios en stock.</td>
            </tr>
            <tr>
              <td><strong>Guía detallada de modelos</strong></td>
              <td><a href="../calzado-dielectrico/">Ver catálogo dieléctrico →</a></td>
              <td><a href="../calzado-esd/">Ver catálogo ESD →</a></td>
              <td><a href="../calzado-fundicion/">Ver catálogo fundición →</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="warn-box">
        <strong>Regla de oro para dictámenes y auditorías STPS:</strong> Nunca intercambies calzado Dieléctrico y calzado ESD entre cuadrillas porque cumplen funciones eléctricas opuestas. Asimismo, los extractos vigentes de dictámenes de laboratorio NYCE / EMA por modelo se integran directamente al expediente de cada cotización formal (no se publican números de dictamen genéricos por SKU en web).
      </div>

      <h2>Checklist práctico para comités de Seguridad e Higiene (EH&amp;S)</h2>
      <div class="cards-2">
        <div class="info-card">
          <h3>1. Validación por puesto y matriz de riesgo</h3>
          <ol>
            <li>Separa claramente cuadrillas con riesgo de choque eléctrico (<strong>Dieléctrico</strong>) de líneas electrónicas EPA (<strong>ESD</strong>).</li>
            <li>Para logística, CEDIS y almacén con jornadas de 8–12 horas, evalúa los <a href="../calzado-logistica/">${logPage.items.length} modelos en stock en planta León</a> con suelas ligeras de PU, PU/TPU y EVA-hule.</li>
            <li>Asegura que el calzado administrativo u oficina (Línea Corporativa sin puntera y sin NOM-113-STPS) no ingrese a zonas operativas con uso obligatorio de EPP.</li>
          </ol>
        </div>

        <div class="info-card">
          <h3>2. Expediente documental y pruebas en planta</h3>
          <ul>
            <li><strong>Fichas Técnicas (TDS):</strong> descargables en PDF por modelo directo desde el catálogo de <a href="../#catalogo">supra.shoes</a>.</li>
            <li><strong>Calidad de planta:</strong> Certificado ISO 9001:2015 <code>A501QA25-SGC-0805</code> (The Quality Alliance / EMA), vigente del 02/10/2025 al 01/10/2028.</li>
            <li><strong>Dictámenes NYCE:</strong> solicita los extractos vigentes correspondientes a tus modelos en la Solicitud Formal de Cotización (RFQ).</li>
            <li><strong>Pruebas de desgaste (Wear Trials):</strong> coordina muestras en piso operativo antes de licitar tu dotación anual.</li>
          </ul>
        </div>
      </div>

      <h2>Accesorios técnicos en stock para complementar tu matriz de EPP</h2>
      <div class="cards-2">
        <div class="info-card">
          <h3>PROTECTOR ARTI (Metatarsal)</h3>
          <p>Protector metatarsal articulado 100% dieléctrico en stock para reforzar zonas de caída de objetos pesados sobre el empeine.</p>
        </div>
        <div class="info-card">
          <h3>PLANTA ANTICLAVO</h3>
          <p>Plantilla textil resistente a perforación, 100% libre de metal, en stock en planta León para construcción, patios y reciclaje.</p>
        </div>
        <div class="info-card">
          <h3>PLANTILLA CONFORT DE POLIURETANO</h3>
          <p>Plantilla ergonómica antifatiga en stock para renovar soporte y amortiguación en turnos extendidos de manufactura y almacén.</p>
        </div>
      </div>

      <h2>Preguntas frecuentes para auditorías STPS y Compras B2B</h2>
      <div class="faq-list">
${faqsHtml}
      </div>
    </div>
  </main>

  <footer>
    <div class="wrap footer-row">
      <div>
        <strong style="color:#fff;">SUPRA Seguridad Industrial S.A. de C.V.</strong> · León de los Aldama, Guanajuato, México · ISO 9001:2015 (A501QA25-SGC-0805)
      </div>
      <div class="nav-links">
        <a href="../">Inicio</a>
        <a href="../calzado-dielectrico/">Dieléctrico</a>
        <a href="../calzado-esd/">ESD</a>
        <a href="../calzado-fundicion/">Fundición</a>
        <a href="../calzado-logistica/">Logística</a>
        <a href="../privacidad/">Aviso de Privacidad</a>
        <a href="mailto:info@supra.shoes">info@supra.shoes</a>
        <a href="https://wa.me/524772169531?text=${encodeURIComponent('Hola SUPRA, necesito asesoría técnica NOM-113-STPS-2009 y expediente NYCE/ISO para auditoría en mi planta.')}" target="_blank" rel="noopener noreferrer" onclick="window.supraTrackWa && window.supraTrackWa('seo_guia_nom_113_footer')">WhatsApp Ventas</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

const guiaDir = path.join(rootDir, 'guia-nom-113');
fs.mkdirSync(guiaDir, { recursive: true });
fs.writeFileSync(path.join(guiaDir, 'index.html'), renderGuiaNom113(), 'utf8');
console.log('Generated guia-nom-113/index.html (AEO pillar guide)');

// 2. Build Product JSON-LD ItemList (A-09) — STRICT C-04 RULE: ZERO norm/NOM/NYCE claims in Product objects
const productGraph = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${BASE_URL}/#catalog-products`,
  name: 'Catálogo de Calzado Industrial y Accesorios SUPRA Seguridad Industrial',
  numberOfItems: catalog.length,
  itemListElement: catalog.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: {
      '@type': 'Product',
      '@id': `${BASE_URL}/#product-${encodeURIComponent(item.id)}`,
      sku: item.model,
      name: `${item.model} — ${stripNormForProductSchema(item.functionalTitle)}`,
      description: stripNormForProductSchema(item.description || item.functionalTitle),
      image: `${BASE_URL}/${item.images[0]}`,
      brand: {
        '@type': 'Brand',
        name: item.brand
      },
      manufacturer: {
        '@id': `${BASE_URL}/#organization`
      },
      category: item.category === 'accesorio' ? 'Accesorio de calzado industrial' : 'Calzado de seguridad industrial',
      url: `${BASE_URL}/#modelo=${encodeURIComponent(item.id)}`
    }
  }))
};

const productJsonLdBlock = `<!-- PRODUCT_JSONLD_START -->
  <script type="application/ld+json">
${JSON.stringify(productGraph, null, 2)}
  </script>
  <!-- PRODUCT_JSONLD_END -->`;

let indexHtml = fs.readFileSync(indexPath, 'utf8');
const prodPattern = /<!-- PRODUCT_JSONLD_START -->[\s\S]*?<!-- PRODUCT_JSONLD_END -->/;
if (prodPattern.test(indexHtml)) {
  indexHtml = indexHtml.replace(prodPattern, productJsonLdBlock);
} else {
  const insertBefore = '</head>';
  if (!indexHtml.includes(insertBefore)) throw new Error('</head> not found in index.html');
  indexHtml = indexHtml.replace(insertBefore, `  ${productJsonLdBlock}\n${insertBefore}`);
}
fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log(`Synced Product JSON-LD (${catalog.length} products, norm-free per C-04) into index.html`);

// 3. Update sitemap.xml
const sitemapUrls = [
  { loc: `${BASE_URL}/`, priority: '1.0', changefreq: 'weekly' },
  { loc: `${BASE_URL}/guia-nom-113/`, priority: '0.95', changefreq: 'monthly' },
  ...PAGES.map((p) => ({ loc: `${BASE_URL}/${p.slug}/`, priority: '0.9', changefreq: 'weekly' }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <xhtml:link rel="alternate" hreflang="es-MX" href="${u.loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${u.loc}" />
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
console.log(`Updated sitemap.xml with ${sitemapUrls.length} URLs`);
