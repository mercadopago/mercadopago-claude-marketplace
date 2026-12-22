#!/usr/bin/env node

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const resolver = fileURLToPath(new URL('./resolve-smartapps-country.mjs', import.meta.url));
const sites = [
  { name: 'Argentina', country: 'AR', siteId: 'MLA' },
  { name: 'Brasil', country: 'BR', siteId: 'MLB' },
  { name: 'Chile', country: 'CL', siteId: 'MLC' },
  { name: 'México', country: 'MX', siteId: 'MLM' },
  { name: 'Uruguay', country: 'UY', siteId: 'MLU' },
  { name: 'Colombia', country: 'CO', siteId: 'MCO' },
  { name: 'Perú', country: 'PE', siteId: 'MPE' },
];
const mexico = sites.find(({ siteId }) => siteId === 'MLM');

function resolveCountry(...args) {
  const output = execFileSync(process.execPath, [resolver, ...args], {
    cwd: tmpdir(),
    encoding: 'utf8',
  });
  return JSON.parse(output);
}

for (const site of sites) {
  test(site.name + ' resuelve tanto por Site ID como por ISO', () => {
    const expected = { status: 'resolved', ...site };
    assert.deepEqual(resolveCountry('--country=' + site.siteId), expected);
    assert.deepEqual(resolveCountry('--country=' + site.country), expected);
  });
}

test('recupera el país guardado y prioriza el argumento explícito', () => {
  const expected = { status: 'resolved', ...mexico };
  assert.deepEqual(resolveCountry('--saved-country=MX'), expected);
  assert.deepEqual(resolveCountry('--country= mlm ', '--saved-country=BR'), expected);
});

test('pide el país ante una entrada inválida, vacía o sin resolver', () => {
  const expected = { status: 'needs_country', options: sites };
  assert.deepEqual(resolveCountry(), expected);
  assert.deepEqual(resolveCountry('--saved-country=XX'), expected);
  assert.deepEqual(resolveCountry('--country=MXX', '--saved-country=MX'), expected);
  assert.deepEqual(resolveCountry('--country=', '--saved-country=MX'), expected);
});

test('ambos comandos usan la guía y la ayuda anuncia el Site ID', () => {
  const dedicated = readFileSync(new URL('../commands/smartapp-public-agentic.md', import.meta.url), 'utf8');
  const generic = readFileSync(new URL('../commands/mp-integrate.md', import.meta.url), 'utf8');
  const guidePath = new URL('../skills/mp-integrate/references/guides/smartapps.md', import.meta.url);
  const guide = readFileSync(guidePath, 'utf8');
  const tableLink = guide.match(/\]\(([^)]+#country-and-site-id-mapping)\)/);
  assert.ok(tableLink, 'La guía debe enlazar la tabla que usa el resolvedor.');
  const skill = readFileSync(new URL(tableLink[1], guidePath), 'utf8');
  assert.match(skill, /^### Country and Site ID mapping$/m);
  assert.match(guide, /\$\{CLAUDE_PLUGIN_ROOT\}\/scripts\/resolve-smartapps-country\.mjs/);
  assert.match(guide, /needs_country[\s\S]+AskUserQuestion[\s\S]+Other/);
  for (const command of [dedicated, generic]) {
    assert.match(command, /product=smartapps/);
    assert.match(command, /references\/guides\/smartapps\.md/);
  }
  const hint = dedicated.match(/^argument-hint: "([^"]+)"$/m)?.[1];
  assert.match(hint, /^\[country=<site-id>\]/);

  const catalogPath = new URL('../../../docs/components.json', import.meta.url);
  const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
  const command = catalog.components.find(({ name }) => name === '/mercadopago:smartapp-public-agentic');
  assert.equal(command?.argument_hint, hint);

  const readme = readFileSync(new URL('../../../README.md', import.meta.url), 'utf8');
  assert.match(readme, /\/mercadopago:smartapp-public-agentic country=MLM\b/);
});
