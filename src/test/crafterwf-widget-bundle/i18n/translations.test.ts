import { execFileSync } from 'child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Resolved from this file, so the spec runs from any working directory.
const SOURCE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../../crafterwf-widget-bundle');
const TRANSLATIONS_DIR = join(SOURCE_DIR, 'i18n', 'translations');
const ID_PREFIX = 'de.xima.craftercms.plugin.crafterwf.';
const CATALOGS = readdirSync(TRANSLATIONS_DIR).filter((file) => file.endsWith('.json'));

type AstElement = {
  type: number;
  value?: string;
  options?: Record<string, { value: AstElement[] }>;
  children?: AstElement[];
};

let workDir: string;
let sourceAst: Record<string, AstElement[]>;
const catalogAsts: Record<string, Record<string, AstElement[]>> = {};

function formatjs(args: string[]): void {
  execFileSync('formatjs', args, { stdio: ['ignore', 'ignore', 'inherit'] });
}

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf8')) as T;
}

/**
 * Compiles a flat catalog into ICU ASTs, which also fails on invalid message syntax.
 *
 * @param catalogPath flat JSON file mapping id to message
 * @param name file name of the compiled output inside the work directory
 * @return the AST of each message, keyed by id
 */
function compile(catalogPath: string, name: string): Record<string, AstElement[]> {
  const outFile = join(workDir, name);
  formatjs(['compile', catalogPath, '--ast', '--format', 'simple', '--out-file', outFile]);
  return readJson(outFile);
}

/**
 * Collects the argument and tag names a message uses, so a translation can be checked against its source.
 *
 * @param elements the message AST
 * @param names accumulator, also returned
 * @return the set of names
 */
function collectArgumentNames(elements: AstElement[], names = new Set<string>()): Set<string> {
  elements.forEach((element) => {
    // Type 0 is literal text and 7 the `#` of a plural, neither names an argument.
    if (element.type !== 0 && element.type !== 7 && element.value) {
      names.add(element.value);
    }
    Object.values(element.options ?? {}).forEach((option) => collectArgumentNames(option.value, names));
    collectArgumentNames(element.children ?? [], names);
  });
  return names;
}

/**
 * Renders the argument and tag names of a message as one comparable string.
 *
 * @param elements the message AST
 * @return the names, sorted and joined by comma, an empty string for a message without arguments
 */
function argumentNames(elements: AstElement[]): string {
  return Array.from(collectArgumentNames(elements)).sort().join(', ');
}

// Extracting and compiling runs the formatjs CLI once per catalog, which takes a few seconds.
beforeAll(() => {
  workDir = mkdtempSync(join(tmpdir(), 'crafterwf-i18n-'));
  const extractFile = join(workDir, 'extract.json');
  formatjs(['extract', `${SOURCE_DIR}/**/*.{ts,tsx}`, '--format', 'simple', '--out-file', extractFile]);
  sourceAst = compile(extractFile, 'source.ast.json');
  CATALOGS.forEach((file) => {
    catalogAsts[file] = compile(join(TRANSLATIONS_DIR, file), `${file}.ast.json`);
  });
}, 60_000);

afterAll(() => {
  rmSync(workDir, { recursive: true, force: true });
});

it('finds at least one translation catalog', () => {
  expect(CATALOGS.length).toBeGreaterThan(0);
});

it('uses the namespace prefix for every message id', () => {
  expect(Object.keys(sourceAst).filter((id) => !id.startsWith(ID_PREFIX))).toEqual([]);
});

describe.each(CATALOGS)('catalog %s', (file) => {
  it('contains every message id of the code', () => {
    expect(Object.keys(sourceAst).filter((id) => !(id in catalogAsts[file]))).toEqual([]);
  });

  it('contains no message id the code no longer uses', () => {
    expect(Object.keys(catalogAsts[file]).filter((id) => !(id in sourceAst))).toEqual([]);
  });

  it('uses the same arguments as the English text', () => {
    const mismatches = Object.keys(sourceAst)
      .filter((id) => id in catalogAsts[file])
      .filter((id) => argumentNames(sourceAst[id]) !== argumentNames(catalogAsts[file][id]))
      .map((id) => `${id} uses {${argumentNames(catalogAsts[file][id])}} instead of {${argumentNames(sourceAst[id])}}`);
    expect(mismatches).toEqual([]);
  });
});
