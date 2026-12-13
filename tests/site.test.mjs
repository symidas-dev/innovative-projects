import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const indexPath = path.join(rootDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');

describe('GitHub Pages static site checks', () => {
  it('has .nojekyll at the repository root', () => {
    assert.equal(fs.existsSync(path.join(rootDir, '.nojekyll')), true);
  });

  it('has valid index.html with English lang and title', () => {
    assert.match(html, /^<!DOCTYPE html>/i);
    assert.match(html, /<html\s+lang="en">/);
    assert.match(html, /<title>.+<\/title>/);
  });

  it('resolves all relative ./ asset references on disk', () => {
    const matches = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)];
    assert.ok(matches.length > 0, 'Expected at least one relative ./ asset reference');
    for (const [, relPath] of matches) {
      const fullPath = path.join(rootDir, relPath);
      assert.equal(fs.existsSync(fullPath), true, `Missing asset: ${relPath}`);
    }
  });

  it('does not use root-relative / asset paths that break under /innovative-projects/', () => {
    const rootRelMatches = [...html.matchAll(/(?:src|href)="\/[^/][^"]*"/g)];
    assert.equal(rootRelMatches.length, 0, 'Found root-relative asset path(s)');
  });

  it('renders 7 timeline stages with 1 active step and no leftover Spanish UI strings', () => {
    const stages = [...html.matchAll(/<li\s+class="stage\b/g)];
    assert.equal(stages.length, 7);

    const activeSteps = [...html.matchAll(/aria-current="step"/g)];
    assert.equal(activeSteps.length, 1);

    const spanishMarkers = [
      'En curso',
      'Cronología',
      'Equipo,',
      'Problema,',
      'Modelo de Negocio',
      'Plan Financiero',
      'Gobernanza',
      'Diseño del',
      'Ensayos',
    ];
    for (const marker of spanishMarkers) {
      assert.equal(html.includes(marker), false, `Found leftover Spanish text: ${marker}`);
    }
  });
});
