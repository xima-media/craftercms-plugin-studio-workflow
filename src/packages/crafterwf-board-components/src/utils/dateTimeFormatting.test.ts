function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

function assertEquals(actual: unknown, expected: unknown, message: string): void {
  assert(actual === expected, `${message}: expected ${expected}, got ${actual}`);
}

// The container runs in UTC, where a missing conversion would go unnoticed.
process.env.TZ = 'Europe/Berlin';
// Studio's i18n module, imported for formatting, touches localStorage and document when it loads.
Object.assign(globalThis, { localStorage: { getItem: () => null }, document: { addEventListener: () => undefined } });

async function run(): Promise<void> {
  const { toApiDateTime } = await import('./dateTimeFormatting');

  assertEquals(toApiDateTime('2026-12-20T10:30'), '2026-12-20T09:30:00.000Z', 'winter time input');
  assertEquals(toApiDateTime('2027-06-15T10:30'), '2027-06-15T08:30:00.000Z', 'summer time input');
  assertEquals(toApiDateTime('2026-12-20'), '2026-12-19T23:00:00.000Z', 'date alone is local midnight');
  assertEquals(toApiDateTime('2026-12-20T09:30:00Z'), '2026-12-20T09:30:00.000Z', 'server value keeps its instant');
  assertEquals(toApiDateTime(' 2026-12-20T10:30 '), '2026-12-20T09:30:00.000Z', 'input is trimmed');
  assertEquals(toApiDateTime(null), null, 'null');
  assertEquals(toApiDateTime(''), null, 'empty string');
  assertEquals(toApiDateTime('   '), null, 'blank string');
  assertEquals(toApiDateTime(' tomorrow '), 'tomorrow', 'unparsable value is passed on trimmed');

  console.log('dateTimeFormatting tests passed');
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

export {};
