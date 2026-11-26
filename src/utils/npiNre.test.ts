/// <reference types="node" />
import { test } from 'node:test';
import { strictEqual, deepStrictEqual } from 'node:assert';
import { isNrePart, computeNreStats } from './npiNre';

test('all SO1 items are NRE, including case and surrounding whitespace', () => {
  strictEqual(isNrePart('SO1'), true);
  strictEqual(isNrePart(' so1 '), true);
  strictEqual(isNrePart('SO10'), false);
  strictEqual(isNrePart('PART-SO1'), false);
  strictEqual(isNrePart(null), false);
});

test('NRE revenue sums only SO1 rows, including credit and zero lines', () => {
  deepStrictEqual(computeNreStats([
    { part: 'SO1', revenue: 5418.75 },
    { part: 'so1', revenue: 401.09 },
    { part: 'SO1', revenue: -100 },
    { part: 'SO1', revenue: 0 },
    { part: 'SO10', revenue: 9000 },
  ]), { lines: 4, revenue: 5719.84 });
});