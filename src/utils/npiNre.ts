/** SO1 is Non-Recurring Engineering, never a manufactured part. */
export const isNrePart = (part: unknown): boolean =>
  String(part ?? '').trim().toUpperCase() === 'SO1';

/** Call with the period/filter scope before the NPI-only switch; never add this amount to NPI revenue. */
export const computeNreStats = (rows: readonly { part: string; revenue: number }[]) => {
  const nre = rows.filter(row => isNrePart(row.part));
  return { lines: nre.length, revenue: nre.reduce((sum, row) => sum + row.revenue, 0) };
};