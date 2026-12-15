import { execFileSync } from 'child_process';
import { mkdtempSync, readdirSync, readFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Resolved from this file, so the script runs from any working directory.
const I18N_DIR = dirname(fileURLToPath(import.meta.url));
const SOURCE_DIR = dirname(I18N_DIR);
const TRANSLATIONS_DIR = join(I18N_DIR, 'translations');
const ID_PREFIX = 'org.rd.plugin.crafterwf.';

type AstElement = { type: number; value?: string; options?: Record<string, { value: AstElement[] }>; children?: AstElement[] };

const workDir = mkdtempSync(join(tmpdir(), 'crafterwf-i18n-'));
const failures: string[] = [];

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
 * @return the sorted set of names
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

const extractFile = join(workDir, 'extract.json');
formatjs(['extract', `${SOURCE_DIR}/**/*.{ts,tsx}`, '--ignore', '**/*.test.ts', '--format', 'simple', '--out-file', extractFile]);
const sourceAst = compile(extractFile, 'source.ast.json');
const sourceIds = Object.keys(sourceAst);

sourceIds
  .filter((id) => !id.startsWith(ID_PREFIX))
  .forEach((id) => failures.push(`id without the ${ID_PREFIX} prefix: ${id}`));

readdirSync(TRANSLATIONS_DIR)
  .filter((file) => file.endsWith('.json'))
  .forEach((file) => {
    const translationAst = compile(join(TRANSLATIONS_DIR, file), `${file}.ast.json`);
    sourceIds
      .filter((id) => !(id in translationAst))
      .forEach((id) => failures.push(`${file}: missing ${id}`));
    Object.keys(translationAst)
      .filter((id) => !(id in sourceAst))
      .forEach((id) => failures.push(`${file}: obsolete ${id}`));
    sourceIds
      .filter((id) => id in translationAst)
      .forEach((id) => {
        const expected = Array.from(collectArgumentNames(sourceAst[id])).sort().join(', ');
        const actual = Array.from(collectArgumentNames(translationAst[id])).sort().join(', ');
        if (expected !== actual) {
          failures.push(`${file}: ${id} uses {${actual}} instead of {${expected}}`);
        }
      });
  });

if (failures.length) {
  throw new Error(`Translation catalogs are out of sync:\n${failures.join('\n')}`);
}

console.log('translations tests passed');
