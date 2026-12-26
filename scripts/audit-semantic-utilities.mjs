import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.resolve(projectRoot, process.argv[2] ?? 'src');
const utilityPrefixes = [
  'bg', 'text', 'border', 'outline', 'ring', 'shadow', 'font', 'leading',
  'decoration', 'divide', 'placeholder', 'caret', 'accent', 'fill', 'stroke',
];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (/\.(astro|tsx?|jsx?|css|html|vue|svelte)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const files = await walk(sourceRoot);
const definitions = new Map();
const customUtilities = new Set();
const utilityStyles = new Map();
const themeValues = new Map();
const themeOverrides = new Map();
for (const file of files.filter((item) => item.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  for (const theme of css.matchAll(/@theme(?:\s+inline)?\s*\{([^}]*)\}/g)) {
    for (const variable of theme[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      themeValues.set(variable[1], variable[2].trim());
    }
  }
  for (const block of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = block[1].trim();
    if (!selector.includes(':root') && !selector.includes('[data-theme=')) continue;
    const target = selector.includes('[data-theme=') ? themeOverrides : themeValues;
    const themeName = selector.match(/data-theme=['"]([^'"]+)/)?.[1] ?? 'default';
    const values = selector.includes('[data-theme=')
      ? (themeOverrides.get(themeName) ?? new Map())
      : themeValues;
    for (const variable of block[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) values.set(variable[1], variable[2].trim());
    if (selector.includes('[data-theme=')) themeOverrides.set(themeName, values);
  }
  for (const match of css.matchAll(/--([\w-]+)\s*:/g)) {
    const name = match[1];
    const namespace = name.match(/^(color|shadow|font-family|line-height)-(.+)$/);
    if (namespace) {
      const [, kind, token] = namespace;
      const prefixes = kind === 'color' ? utilityPrefixes.filter((p) => p !== 'shadow' && p !== 'font' && p !== 'leading')
        : kind === 'shadow' ? ['shadow'] : kind === 'font-family' ? ['font'] : ['leading'];
      for (const prefix of prefixes) {
        const utility = `${prefix}-${token}`;
        add(utility, utility);
        const property = prefix === 'bg' ? 'background-color' : prefix === 'text' ? 'color'
          : prefix === 'border' || prefix === 'divide' ? 'border-color' : prefix === 'outline' ? 'outline-color'
            : prefix === 'ring' ? '--tw-ring-color' : prefix === 'shadow' ? '--tw-shadow' : null;
        if (property) utilityStyles.set(utility, `${property}: var(--${name})`);
      }
    }
  }
  for (const match of css.matchAll(/@utility\s+([\w-]+)/g)) {
    add(match[1], match[1]);
    customUtilities.add(match[1]);
    const body = css.slice(match.index + match[0].length).match(/^\s*\{([^}]*)\}/)?.[1];
    if (body) utilityStyles.set(match[1], body.trim().replace(/\s+/g, ' '));
  }
}

function resolveValue(value, variables) {
  return value.replace(/var\((--[\w-]+)\)/g, (whole, name) => {
    const replacement = variables.get(name);
    return replacement ? resolveValue(replacement, variables) : whole;
  });
}

function styleFor(utility) {
  const style = utilityStyles.get(utility);
  if (!style) return null;
  const [property, value] = style.split(/:\s*(.*)/s);
  if (!value || !property) return style;
  const base = new Map(themeValues);
  const defaultStyle = `${property}: ${resolveValue(value, base)}`;
  const themedStyles = [...themeOverrides].map(([name, overrides]) => {
    const variables = new Map(base);
    for (const [key, replacement] of overrides) variables.set(key, replacement);
    return `${name}: ${resolveValue(value, variables)}`;
  });
  return themedStyles.length ? `${defaultStyle}; ${themedStyles.join('; ')}` : defaultStyle;
}

function add(needle, utility) {
  if (!definitions.has(needle)) definitions.set(needle, utility);
}

const results = new Map([...definitions].map(([needle, utility]) => [utility, { utility, count: 0, locations: [] }]));
for (const file of files) {
  const source = await readFile(file, 'utf8');
  const relative = path.relative(projectRoot, file).replaceAll('\\', '/');
  const lines = source.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (/^\s*@utility\b/.test(line)) return;
    for (const [needle, utility] of definitions) {
      // Match full utility tokens, optionally preceded by variants (e.g. md:hover:bg-surface).
      const pattern = new RegExp(`(?<![\\w-])(?:[\\w-]+:)*${needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'g');
      const matches = [...line.matchAll(pattern)];
      if (!matches.length) continue;
      const result = results.get(utility);
      result.count += matches.length;
      result.locations.push({ file: relative, line: index + 1, count: matches.length });
    }
  });
}

const report = [...results.values()]
  .filter((item) => item.count > 0 || customUtilities.has(item.utility))
  .sort((a, b) => b.count - a.count || a.utility.localeCompare(b.utility));
console.log(`Semantic Tailwind utilities in ${path.relative(projectRoot, sourceRoot) || '.'}`);
console.log('Counts include each class occurrence; variants such as hover: and md: are included.');
for (const item of report) {
  console.log(`\n${item.utility}: ${item.count}`);
  const style = styleFor(item.utility);
  if (style) console.log(`  style: ${style}`);
  if (!item.locations.length) console.log('  (unused)');
  else for (const location of item.locations) {
    console.log(`  ${location.file}:${location.line}${location.count > 1 ? ` (${location.count} uses)` : ''}`);
  }
}
