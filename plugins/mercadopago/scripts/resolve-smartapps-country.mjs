#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: {
    country: { type: 'string' },
    'saved-country': { type: 'string' },
  },
});
const skill = readFileSync(new URL('../skills/mp-integrate/SKILL.md', import.meta.url), 'utf8');
const [, section = ''] = skill.split(/^### Country and Site ID mapping[ \t]*$/m);
const [table] = section.trimStart().split(/\r?\n\r?\n/);
const rows = table.matchAll(/^\| ([^|]+?) \| \x60([A-Z]{2})\x60 \| \x60([A-Z]{3})\x60 \|/gm);
const countries = Array.from(rows, ([, name, country, siteId]) => ({ name, country, siteId }));

if (countries.length === 0) {
  throw new Error('No se pudo leer la tabla de países de SmartApps.');
}

const input = (values.country ?? values['saved-country'] ?? '').trim().toUpperCase();
const resolved = countries.find(({ country, siteId }) => input === country || input === siteId);

console.log(JSON.stringify(resolved
  ? { status: 'resolved', ...resolved }
  : { status: 'needs_country', options: countries }));
