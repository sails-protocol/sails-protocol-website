import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const htmlFiles = walk(dist).filter(path => path.endsWith('.html'));
const errors = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const name = relative(dist, file).replaceAll('\\', '/');
  if (name === 'index.html') continue;

  if (!html.includes('<link rel="canonical" href="https://sails.org/')) {
    errors.push(`${name}: canonical URL missing`);
  }
  for (const locale of ['en', 'pt-BR', 'es', 'x-default']) {
    if (!html.includes(`hreflang="${locale}"`)) errors.push(`${name}: hreflang ${locale} missing`);
  }

  for (const match of html.matchAll(/href="([/#][^"]*)"/g)) {
    const href = match[1].split('#')[0].split('?')[0];
    if (href.startsWith('/_astro/') || href === '/favicon.svg') continue;
    const destination = !href ? file : href.endsWith('/') ? join(dist, href, 'index.html') : join(dist, href);
    if (!existsSync(destination)) {
      errors.push(`${name}: broken internal link ${href}`);
      continue;
    }
    const anchor = match[1].split('#')[1];
    if (anchor && !readFileSync(destination,'utf8').includes(`id="${anchor}"`)) {
      errors.push(`${name}: missing anchor ${match[1]}`);
    }
  }
}

const localizedChecks = [
  ['pt-BR/index.html', 'Semânticas estáveis. Componentes substituíveis.'],
  ['es/index.html', 'Semánticas estables. Componentes reemplazables.'],
  ['en/explore-ai/index.html', 'Choose a question'],
  ['pt-BR/explore-ai/index.html', 'Escolha uma pergunta'],
  ['es/explore-ai/index.html', 'Elige una pregunta'],
];
for (const lang of ['en','pt-BR','es']) {
  const home = readFileSync(join(dist,lang,'index.html'),'utf8');
  for (const audience of ['wallets','fintechs','operators','developers','agents','traders']) {
    const path = `${lang}/solutions/${audience}/`;
    const page = readFileSync(join(dist,path,'index.html'),'utf8');
    if (home.split(`href="/${path}"`).length < 3) errors.push(`${path}: missing navigation or audience link`);
    if (!page.includes(`href="/${path}" aria-current="page"`)) errors.push(`${path}: missing current menu item`);
    for (const locale of ['en','pt-BR','es']) {
      if (!page.includes(`href="/${locale}/solutions/${audience}/"`)) errors.push(`${path}: missing switch to ${locale}`);
    }
  }
  for (const [route,count] of [['anatomy',6],['products/sails-market',4]]) {
    const file = `${lang}/${route}/index.html`;
    const html = readFileSync(join(dist,file),'utf8');
    const steps = [...html.matchAll(/<details\b[^>]*data-caption="([^"]+)"/g)];
    const symbols = html.match(/<g\b[^>]*data-symbol\b/g) ?? [];
    if (new Set(steps.map(step=>step[1])).size !== count || symbols.length !== count) {
      errors.push(`${file}: expected ${count} distinct steps with matching illustrations`);
    }
  }
}
for (const [file, expected] of localizedChecks) {
  if (!readFileSync(join(dist, file), 'utf8').includes(expected)) errors.push(`${file}: expected localized copy missing`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Site metadata, localization and internal links: PASS (${htmlFiles.length} pages)`);
