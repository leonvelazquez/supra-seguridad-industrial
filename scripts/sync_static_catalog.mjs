import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const catalogPath = path.join(rootDir, 'catalog-data.js');
const indexPath = path.join(rootDir, 'index.html');

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(catalogPath, 'utf8'), sandbox);

const catalog = sandbox.window.SUPRA_CATALOG;
if (!Array.isArray(catalog) || catalog.length === 0) {
  throw new Error('Could not load window.SUPRA_CATALOG from catalog-data.js');
}

const rows = catalog
  .map((item) => {
    const avail = item.availability === 'stock' ? 'Stock en planta' : 'Sobre pedido';
    const suela = (item.specs && (item.specs.SUELA || item.specs['SUELA / MATERIAL'])) || (item.category === 'accesorio' ? 'N/A (accesorio)' : 'No especificada');
    const proteccion = item.protectionLabel || (item.specs && (item.specs['DIELÉCTRICO'] || item.specs['ANTIESTÁTICO'])) || 'Accesorio técnico';
    const nom = item.nom || 'NOM-113-STPS-2009';
    return `          <tr><td>${escapeHtml(item.model)}</td><td>${escapeHtml(item.functionalTitle)}</td><td>${escapeHtml(item.brand)}</td><td>${escapeHtml(proteccion)}</td><td>${escapeHtml(nom)}</td><td>${escapeHtml(suela)}</td><td>${escapeHtml(avail)}</td></tr>`;
  })
  .join('\n');

const footwearCount = catalog.filter((item) => item.category !== 'accesorio').length;
const accCount = catalog.length - footwearCount;

const block = `<!-- STATIC_CATALOG_START -->
    <div class="sr-only" aria-label="Índice completo del catálogo oficial SUPRA (${footwearCount} modelos certificados NOM-113-STPS-2009 + ${accCount} accesorios técnicos)">
      <h3>Catálogo oficial completo SUPRA Seguridad Industrial (${catalog.length} referencias)</h3>
      <table>
        <thead>
          <tr><th>Código</th><th>Descripción</th><th>Marca</th><th>Protección</th><th>Norma</th><th>Suela</th><th>Disponibilidad</th></tr>
        </thead>
        <tbody>
${rows}
        </tbody>
      </table>
    </div>
    <!-- STATIC_CATALOG_END -->`;

const html = fs.readFileSync(indexPath, 'utf8');
const pattern = /<!-- STATIC_CATALOG_START -->[\s\S]*?<!-- STATIC_CATALOG_END -->/;
if (!pattern.test(html)) {
  throw new Error('Markers STATIC_CATALOG_START / STATIC_CATALOG_END not found in index.html');
}

fs.writeFileSync(indexPath, html.replace(pattern, block), 'utf8');
console.log(`Synced ${catalog.length} catalog items from catalog-data.js into index.html`);
