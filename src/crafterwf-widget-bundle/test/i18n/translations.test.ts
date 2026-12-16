import { globSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { extract } from '@formatjs/cli-lib';
import {
  isLiteralElement,
  isPluralElement,
  isPoundElement,
  isSelectElement,
  isTagElement,
  type MessageFormatElement,
  parse
} from '@formatjs/icu-messageformat-parser';
import { beforeAll, describe, expect, it } from 'vite-plus/test';

// Resolved from this file, so the spec runs from any working directory.
const SOURCE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../src');
const TRANSLATIONS_DIR = join(SOURCE_DIR, 'i18n', 'translations');
const ID_PREFIX = 'de.xima.craftercms.plugin.crafterwf.';
const CATALOGS = readdirSync(TRANSLATIONS_DIR).filter((file) => file.endsWith('.json'));

/** English default message of every id the code defines, keyed by id. */
let sourceMessages: Record<string, string>;
const catalogMessages: Record<string, Record<string, string>> = {};

/**
 * Checks the ICU syntax of a message.
 *
 * @param message the ICU message
 * @return the parser's error message, `undefined` when the syntax is valid
 */
function syntaxError(message: string): string | undefined {
  try {
    parse(message);
    return undefined;
  } catch (error) {
    return (error as Error).message;
  }
}

/**
 * Lists every message of a catalog whose ICU syntax is invalid.
 *
 * @param messages the messages keyed by id
 * @return one entry `<id>: <error>` per invalid message, empty when all are valid
 */
function syntaxErrors(messages: Record<string, string>): string[] {
  return Object.entries(messages).flatMap(([id, message]) => {
    const error = syntaxError(message);
    return error === undefined ? [] : [`${id}: ${error}`];
  });
}

/**
 * Collects the argument and tag names a message uses, so a translation can be checked against its source.
 *
 * @param elements the message AST
 * @param names accumulator, also returned
 * @return the set of names
 */
function collectArgumentNames(elements: MessageFormatElement[], names = new Set<string>()): Set<string> {
  elements.forEach((element) => {
    if (isLiteralElement(element) || isPoundElement(element)) {
      return;
    }
    names.add(element.value);
    if (isSelectElement(element) || isPluralElement(element)) {
      Object.values(element.options).forEach((option) => collectArgumentNames(option.value, names));
    }
    if (isTagElement(element)) {
      collectArgumentNames(element.children, names);
    }
  });
  return names;
}

/**
 * Renders the argument and tag names of a message as one comparable string.
 *
 * @param message the ICU message, its syntax already checked
 * @return the names, sorted and joined by comma, an empty string for a message without arguments
 */
function argumentNames(message: string): string {
  return Array.from(collectArgumentNames(parse(message)))
    .sort()
    .join(', ');
}

beforeAll(async () => {
  const sourceFiles = globSync('**/*.{ts,tsx}', { cwd: SOURCE_DIR }).map((file) => join(SOURCE_DIR, file));
  sourceMessages = JSON.parse(await extract(sourceFiles, { format: 'simple' }));
  CATALOGS.forEach((file) => {
    catalogMessages[file] = JSON.parse(readFileSync(join(TRANSLATIONS_DIR, file), 'utf8'));
  });
});

it('finds at least one translation catalog', () => {
  expect(CATALOGS.length).toBeGreaterThan(0);
});

it('uses the namespace prefix for every message id', () => {
  expect(Object.keys(sourceMessages).filter((id) => !id.startsWith(ID_PREFIX))).toEqual([]);
});

it('has valid ICU syntax in every English text', () => {
  expect(syntaxErrors(sourceMessages)).toEqual([]);
});

describe.each(CATALOGS)('catalog %s', (file) => {
  it('contains every message id of the code', () => {
    expect(Object.keys(sourceMessages).filter((id) => !(id in catalogMessages[file]))).toEqual([]);
  });

  it('contains no message id the code no longer uses', () => {
    expect(Object.keys(catalogMessages[file]).filter((id) => !(id in sourceMessages))).toEqual([]);
  });

  it('has valid ICU syntax in every translation', () => {
    expect(syntaxErrors(catalogMessages[file])).toEqual([]);
  });

  it('uses the same arguments as the English text', () => {
    const mismatches = Object.keys(sourceMessages)
      .filter((id) => id in catalogMessages[file])
      // Invalid syntax is reported by its own test, the arguments of such a message cannot be read.
      .filter((id) => syntaxError(catalogMessages[file][id]) === undefined)
      .filter((id) => argumentNames(sourceMessages[id]) !== argumentNames(catalogMessages[file][id]))
      .map(
        (id) =>
          `${id} uses {${argumentNames(catalogMessages[file][id])}} instead of {${argumentNames(sourceMessages[id])}}`
      );
    expect(mismatches).toEqual([]);
  });
});
