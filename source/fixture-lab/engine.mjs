// Pure synthetic state; never reads/writes live storage.
export const ERROR_CODES = Object.freeze([
  'timeout',
  'auth',
  'rate_limit',
  'offline',
  'schema_error'
]);

export const NORMALIZED_KEYS = Object.freeze([
  'signal_id',
  'normalized_value',
  'unit',
  'source_name',
  'source_url',
  'source_time',
  'fetched_at',
  'record_timezone',
  'record_date'
]);

export async function verifyBytes(bytes, expected) {
  const hash = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)]
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('') === expected;
}

export const initial = () => ({
  status: 'empty',
  error_code: 'none',
  last: null,
  rows: []
});

export function replay(state, input) {
  if (!input || typeof input !== 'object') {
    throw new Error('Invalid synthetic input');
  }
  if (input.error) {
    if (!ERROR_CODES.includes(input.error)) {
      throw new Error(`Unsupported error_code: ${input.error}`);
    }
    return {
      ...state,
      status: state.last ? 'stale' : 'error',
      error_code: input.error
    };
  }
  if (!Number.isFinite(input.value) || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    throw new Error('Invalid synthetic input');
  }
  const row = {
    id: `synthetic|${input.date}`,
    date: input.date,
    value: input.value
  };
  const rows = [...state.rows.filter((r) => r.id !== row.id), row].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
  return {
    ...state,
    status: 'fresh',
    error_code: 'none',
    last: row,
    rows
  };
}

export const delta = (s) =>
  s.rows.length < 2 ? null : s.rows.at(-1).value - s.rows.at(-2).value;

export function validateOfficialNormalizedReading(reading) {
  if (!reading || typeof reading !== 'object' || Array.isArray(reading)) {
    throw new TypeError('schema_error: reading must be an object');
  }
  const actualKeys = Object.keys(reading).sort();
  const expectedKeys = [...NORMALIZED_KEYS].sort();
  if (
    actualKeys.length !== expectedKeys.length ||
    actualKeys.some((k, idx) => k !== expectedKeys[idx])
  ) {
    throw new TypeError('schema_error: normalized keys mismatch');
  }
  if (typeof reading.signal_id !== 'string' || !/^[a-z0-9][a-z0-9._-]*$/.test(reading.signal_id)) {
    throw new TypeError('schema_error: invalid signal_id');
  }
  if (typeof reading.normalized_value !== 'number' || !Number.isFinite(reading.normalized_value)) {
    throw new TypeError('schema_error: normalized_value must be finite number');
  }
  if (typeof reading.unit !== 'string' || !reading.unit.trim()) {
    throw new TypeError('schema_error: invalid unit');
  }
  if (typeof reading.source_name !== 'string' || !reading.source_name.trim()) {
    throw new TypeError('schema_error: invalid source_name');
  }
  if (typeof reading.source_url !== 'string' || !reading.source_url.startsWith('https://')) {
    throw new TypeError('schema_error: invalid source_url');
  }
  if (reading.source_time !== null && Number.isNaN(Date.parse(reading.source_time))) {
    throw new TypeError('schema_error: invalid source_time');
  }
  if (Number.isNaN(Date.parse(reading.fetched_at))) {
    throw new TypeError('schema_error: invalid fetched_at');
  }
  if (reading.record_timezone !== 'Asia/Seoul') {
    throw new TypeError('schema_error: record_timezone must be Asia/Seoul');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reading.record_date)) {
    throw new TypeError('schema_error: invalid record_date');
  }
  return true;
}

export function replayOfficialFixture(state, fixture) {
  if (!fixture || typeof fixture !== 'object' || !fixture.transport) {
    throw new TypeError('Invalid official fixture structure');
  }
  const t = fixture.transport;
  if (t.mode === 'timeout') return replay(state, { error: 'timeout' });
  if (t.mode === 'offline') return replay(state, { error: 'offline' });
  if (t.status === 401 || t.status === 403) return replay(state, { error: 'auth' });
  if (t.status === 429) return replay(state, { error: 'rate_limit' });
  if (t.status >= 200 && t.status < 300) {
    try {
      validateOfficialNormalizedReading(fixture.payload);
      const p = fixture.payload;
      const row = {
        id: `demo-${p.signal_id}-${p.record_date}`,
        signal_id: p.signal_id,
        date: p.record_date,
        value: p.normalized_value,
        unit: p.unit,
        source_name: p.source_name,
        source_url: p.source_url,
        source_time: p.source_time,
        fetched_at: p.fetched_at,
        record_timezone: p.record_timezone
      };
      const rows = [...state.rows.filter((r) => r.id !== row.id), row].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
      return {
        ...state,
        status: 'fresh',
        error_code: 'none',
        last: row,
        rows
      };
    } catch {
      return replay(state, { error: 'schema_error' });
    }
  }
  return replay(state, { error: 'schema_error' });
}

export function runOfficialSequences(fixturesById) {
  const requiredIds = [
    'T04-NORMAL-D1-A',
    'T04-NORMAL-D1-B',
    'T04-NORMAL-D2',
    'T04-TIMEOUT',
    'T04-AUTH-401',
    'T04-RATE-429',
    'T04-OFFLINE',
    'T04-SCHEMA-BREAK',
    'T04-RECOVER-D2'
  ];
  for (const id of requiredIds) {
    if (!fixturesById[id]) {
      throw new Error(`Missing official fixture: ${id}`);
    }
  }

  const steps = [];
  const recordStep = (group, fixture, state) => {
    const d = delta(state);
    const exp = fixture.expected;
    const passed =
      state.status === exp.freshness &&
      state.error_code === exp.error_code &&
      state.rows.length === exp.row_count &&
      (state.last ? state.last.value : null) === exp.stored_value &&
      d === exp.delta;
    steps.push({
      group,
      fixture_id: fixture.fixture_id,
      description_ko: fixture.description_ko,
      status: state.status,
      error_code: state.error_code,
      row_count: state.rows.length,
      stored_value: state.last ? state.last.value : null,
      delta: d,
      expected: exp,
      passed
    });
    return state;
  };

  // 1) 정상 시퀀스 (reset -> D1-A -> D1-B -> D2)
  let s = initial();
  for (const id of ['T04-NORMAL-D1-A', 'T04-NORMAL-D1-B', 'T04-NORMAL-D2']) {
    s = replayOfficialFixture(s, fixturesById[id]);
    recordStep('normal', fixturesById[id], s);
  }

  // 2) 5종 실패 시퀀스 (각각 reset -> D1-A -> D1-B -> 실패 fixture)
  for (const failId of [
    'T04-TIMEOUT',
    'T04-AUTH-401',
    'T04-RATE-429',
    'T04-OFFLINE',
    'T04-SCHEMA-BREAK'
  ]) {
    let fs = initial();
    fs = replayOfficialFixture(fs, fixturesById['T04-NORMAL-D1-A']);
    fs = replayOfficialFixture(fs, fixturesById['T04-NORMAL-D1-B']);
    fs = replayOfficialFixture(fs, fixturesById[failId]);
    recordStep('failure', fixturesById[failId], fs);
  }

  // 3) 복구 시퀀스 (reset -> D1-A -> D1-B -> TIMEOUT -> RECOVER-D2)
  let rs = initial();
  rs = replayOfficialFixture(rs, fixturesById['T04-NORMAL-D1-A']);
  rs = replayOfficialFixture(rs, fixturesById['T04-NORMAL-D1-B']);
  rs = replayOfficialFixture(rs, fixturesById['T04-TIMEOUT']);
  rs = replayOfficialFixture(rs, fixturesById['T04-RECOVER-D2']);
  recordStep('recovery', fixturesById['T04-RECOVER-D2'], rs);

  return {
    total_steps: steps.length,
    passed_steps: steps.filter((x) => x.passed).length,
    all_passed: steps.every((x) => x.passed),
    steps
  };
}

