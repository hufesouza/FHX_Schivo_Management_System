/// <reference types="node" />
import { test } from 'node:test';
import { strictEqual } from 'node:assert';
import { buildInteractiveGroupData } from './npiInteractivePdf';
import type { NormRow, SiteDataset } from './npiOrderReport';

const row = (
  customer: string,
  part: string,
  revenue: number,
  status: string,
  date: string,
  isNpi = true,
): NormRow => ({
  customer,
  po: `PO-${revenue}`,
  part,
  revenue,
  status,
  commodity: '',
  date: new Date(`${date}T12:00:00`),
  isNpi,
  isNre: part === 'SO1',
});

const dataset = (site: string, rows: NormRow[]): SiteDataset => ({
  site,
  fileName: `${site}.xlsx`,
  rows,
  hasNpiCol: true,
  source: 'database',
});

const total = (site: { totals: Record<string, number> }, months: { k: string }[]) =>
  months.reduce((sum, month) => sum + (site.totals[month.k] || 0), 0);

test('annual site figures aggregate every month in the selected year and keep NRE separate', () => {
  const waterford = dataset('waterford', [
    row('Acme', 'P-100', 1000, 'C', '2026-01-15'),
    row('Acme', 'P-100', 500, 'O', '2026-11-20'),
    row('Acme', 'SO1', 300, 'C', '2026-03-10', false),
    row('Acme', 'P-OLD', 9000, 'C', '2025-12-20'),
  ]);
  const plainview = dataset('plainview', [
    row('Beta', 'P-200', 200, 'O', '2026-02-10'),
  ]);

  const data = buildInteractiveGroupData([
    { ds: waterford, label: 'Schivo Waterford', companyRevenue: 10000 },
    { ds: plainview, label: 'Schivo PlainView', companyRevenue: 5000 },
  ], '2026', true, { projectedRevenue: 15000, npviBenchmark: 0, planYear: '2026' });

  const [group, waterfordBlock, plainviewBlock] = data.sites;
  strictEqual(total(group, data.months), 1700);
  strictEqual(total(waterfordBlock, data.months), 1500);
  strictEqual(total(plainviewBlock, data.months), 200);
  strictEqual(waterfordBlock.custTotals.Acme, 1500);
  strictEqual(data.months.reduce((sum, month) => sum + (waterfordBlock.nreTotals[month.k] || 0), 0), 300);
  strictEqual(data.months.some(month => month.k === '2025-12'), false);
});
