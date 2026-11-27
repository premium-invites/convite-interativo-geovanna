#!/usr/bin/env node
/**
 * PREMIUM INVITES STUDIO v1.2 - Prévia WhatsApp estática (Open Graph).
 * Roda no GitHub Actions e pode rodar localmente: node scripts/gerar-preview.mjs
 * Nunca muda o index.html-fonte. Publica o HTML renderizado em dist/index.html.
 * Lê SOMENTE o config.js, sem pedir nome de repositório ao usuário.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(DIR, 'dist');
const sourceConfig = path.join(DIR, 'config.js');
const sourceIndex = path.join(DIR, 'index.html');
const fail = message => { throw new Error(`PREMIUM INVITES: ${message}`); };
const trim = value => String(value ?? '').trim();
const escapeHTML = value => trim(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');

if (!fs.existsSync(sourceIndex) || !fs.existsSync(sourceConfig)) {
  fail('index.html ou config.js ausente na raiz do projeto.');
}

// Config.js é seu arquivo de configuração LOCAL, confiável e editado por você.
// Executado em contexto isolado apenas para recuperar window.CONFIG.
const sandbox = { window: {} };
try {
  vm.runInNewContext(fs.readFileSync(sourceConfig, 'utf8'), sandbox, { timeout: 2000, filename: 'config.js' });
} catch (error) {
  fail(`Não foi possível ler config.js (${error.message}). Verifique aspas, vírgulas e chaves.`);
}
const C = sandbox.window.CONFIG;
if (!C || typeof C !== 'object') fail('config.js não definiu window.CONFIG.');
const nome = trim(C.nome) || 'Convite Especial';
const idade = trim(C.idade);
const faixa = idade ? ` • ${idade}` : '';
const title = trim(C.preview?.titulo) || `${nome}${faixa} | Convite Especial`;
const description = trim(C.preview?.descricao) || `Você está convidado para celebrar com ${nome}! Abra o convite e confira os detalhes.`;
const imagePath = trim(C.preview?.imagem) || trim(C.artes?.previewWhatsApp);
if (!imagePath) fail('Defina artes.previewWhatsApp em config.js.');
if (/^[a-z]+:/i.test(imagePath) || imagePath.startsWith('//') || imagePath.startsWith('/') || imagePath.includes('\\')) {
  fail('Imagem deve ter caminho relativo dentro do repositório, ex.: assets/preview-whatsapp.jpeg');
}
const normalized = path.posix.normalize(imagePath);
if (normalized.startsWith('../') || normalized === '..') fail('Caminho da imagem não pode sair do repositório.');
const imageFile = path.join(DIR, ...normalized.split('/'));
if (!fs.existsSync(imageFile) || !fs.statSync(imageFile).isFile()) {
  fail(`Imagem de WhatsApp não encontrada: ${normalized}. Corrija artes.previewWhatsApp ou renomeie o arquivo.`);
}
const ext = path.extname(normalized).toLowerCase();
const mimeMap = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const mime = mimeMap[ext];
if (!mime) fail('Use JPEG (.jpg ou .jpeg), PNG ou WebP para a prévia. Preferência: JPEG 1200x630.');

const repo = trim(process.env.GITHUB_REPOSITORY || process.env.PREMIUM_REPOSITORIO);
let baseUrl = trim(C.preview?.urlBase);
if (baseUrl) {
  let parsed;
  try { parsed = new URL(baseUrl); } catch { fail('preview.urlBase não é uma URL válida.'); }
  if (parsed.protocol !== 'https:') fail('preview.urlBase deve começar com https://');
  baseUrl = parsed.href.endsWith('/') ? parsed.href : parsed.href + '/';
} else if (repo) {
  const parts = repo.split('/');
  if (parts.length !== 2 || !parts[0] || !parts[1]) fail('GITHUB_REPOSITORY inválido; formato esperado: usuario/repositorio.');
  const [owner, name] = parts;
  const userSite = name.toLowerCase() === `${owner.toLowerCase()}.github.io`;
  baseUrl = `https://${owner.toLowerCase()}.github.io/${userSite ? '' : encodeURIComponent(name) + '/'}`;
} else {
  fail('Fora do GitHub Actions, defina PREMIUM_REPOSITORIO=usuario/nome-do-repositorio para simular o build.');
}
const pageUrl = new URL('./', baseUrl).href;
const imageURL = new URL(normalized.split('/').map(encodeURIComponent).join('/'), pageUrl).href;

// Lê JPEG (sem pacotes externos) apenas para publicar as dimensões corretas.
function readJPEGSize(file) {
  const b = fs.readFileSync(file);
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let p = 2; p < b.length - 10;) {
    if (b[p] !== 0xff) { p++; continue; }
    const marker = b[p + 1];
    if ([0xd8, 0xd9, 0x01].includes(marker)) { p += 2; continue; }
    const length = b.readUInt16BE(p + 2);
    if (length < 2) break;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      return { width: b.readUInt16BE(p + 7), height: b.readUInt16BE(p + 5) };
    }
    p += length + 2;
  }
  return null;
}
function readPNGSize(file) {
  const b = fs.readFileSync(file);
  if (b.length < 24 || b.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
const size = mime === 'image/jpeg' ? readJPEGSize(imageFile) : mime === 'image/png' ? readPNGSize(imageFile) : null;
if (size && (size.width !== 1200 || size.height !== 630)) {
  console.warn(`AVISO: imagem tem ${size.width}x${size.height}; recomendamos 1200x630 pixels.`);
}
if (mime === 'image/jpeg' && !size) fail('A imagem parece não ser um JPEG válido.');

const imageAlt = `Prévia do convite de ${nome}`;
const lines = [
  '<!-- PREMIUM INVITES v1.2 | Metatags geradas automaticamente no GitHub Pages -->',
  `  <meta name="description" content="${escapeHTML(description)}">`,
  '  <meta property="og:type" content="website">',
  '  <meta property="og:locale" content="pt_BR">',
  '  <meta property="og:site_name" content="Premium Invites">',
  `  <meta property="og:title" content="${escapeHTML(title)}">`,
  `  <meta property="og:description" content="${escapeHTML(description)}">`,
  `  <meta property="og:url" content="${escapeHTML(pageUrl)}">`,
  `  <meta property="og:image" content="${escapeHTML(imageURL)}">`,
  `  <meta property="og:image:secure_url" content="${escapeHTML(imageURL)}">`,
  `  <meta property="og:image:type" content="${mime}">`,
  ...(size ? [`  <meta property="og:image:width" content="${size.width}">`, `  <meta property="og:image:height" content="${size.height}">`] : []),
  `  <meta property="og:image:alt" content="${escapeHTML(imageAlt)}">`,
  '  <meta name="twitter:card" content="summary_large_image">',
  `  <meta name="twitter:title" content="${escapeHTML(title)}">`,
  `  <meta name="twitter:description" content="${escapeHTML(description)}">`,
  `  <meta name="twitter:image" content="${escapeHTML(imageURL)}">`,
  '<!-- /PREMIUM INVITES metatags -->'
].join('\n');

let html = fs.readFileSync(sourceIndex, 'utf8');
// Não duplica metatags se uma pessoa tiver personalizado o HTML manualmente.
if (/<meta\s+[^>]*property=["']og:/i.test(html)) {
  fail('index.html já contém tags og:. Use o index.html original do Master v1.2 para não duplicar os dados.');
}
const titlePattern = /<title\b[^>]*>[\s\S]*?<\/title>/i;
if (!titlePattern.test(html) || !/<\/head\s*>/i.test(html)) fail('index.html não possui <title> ou </head>.');
html = html.replace(titlePattern, `<title>${escapeHTML(title)}</title>\n${lines}`);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
const skip = new Set(['.git', '.github', 'node_modules', 'dist', 'scripts', 'documentacao', 'supabase', 'README.md', 'VERSAO.json', '.gitignore', 'ATUALIZACAO-EDITOR-v1.1.txt']);
for (const entry of fs.readdirSync(DIR, { withFileTypes: true })) {
  if (skip.has(entry.name) || entry.name.startsWith('ATUALIZACAO-')) continue;
  const from = path.join(DIR, entry.name), to = path.join(DIST, entry.name);
  if (entry.isDirectory()) fs.cpSync(from, to, { recursive: true, dereference: true });
  else if (entry.isFile()) fs.copyFileSync(from, to);
}
fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
console.log('PREMIUM INVITES — Prévia WhatsApp gerada com sucesso!');
console.log('Título: '+title);
console.log('Página: '+pageUrl);
console.log('Imagem: '+imageURL);
console.log('Destino dos arquivos publicados: dist/');
