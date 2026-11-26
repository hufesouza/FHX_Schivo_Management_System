/// <reference types="node" />
import { test } from 'node:test';
import { strictEqual, deepStrictEqual } from 'node:assert';
import { parseNpiOrderDate } from './npiOrderDate';
import { computeNreStats } from './npiNre';

test('ERP dates use day.month.year, including days above 12 and two-digit 2026', () => {
  for (const [text, month, day] of [['13.01.26', 1, 13], ['05.02.26', 2, 5], ['19.11.26', 11, 19], ['12.01.2026', 1, 12]] as const) {
    const date = parseNpiOrderDate(text);
    deepStrictEqual([date?.getFullYear(), (date?.getMonth() ?? -1) + 1, date?.getDate()], [2026, month, day]);
  }
  strictEqual(parseNpiOrderDate('31.02.26'), null);
});

test('ISO dates and Excel serial dates remain supported', () => {
  strictEqual(parseNpiOrderDate('2026-11-11T00:00:00.000Z')?.getFullYear(), 2026);
  const date = parseNpiOrderDate(46334);
  deepStrictEqual([date?.getFullYear(), date?.getMonth(), date?.getDate()], [2026, 10, 8]);
});

test('2026 NRE includes SO1 lines with dotted dates instead of dropping them', () => {
  const rows = [
    { part: 'SO1', revenue: 401.09, date: '13.01.26' },
    { part: 'SO1', revenue: 10000, date: '19.11.26' },
    { part: 'SO1', revenue: 5000, date: '19.11.25' },
  ].filter(row => parseNpiOrderDate(row.date)?.getFullYear() === 2026);
  deepStrictEqual(computeNreStats(rows), { lines: 2, revenue: 10401.09 });
});