import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
const source = await readFile(new URL('../src/utils/dashboardMonth.ts', import.meta.url), 'utf8');
const context = { exports: {}, require: () => ({}) };
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
test('dashboard rolls into December at midnight in Manila', () => {
  const month = context.exports.currentBudgetMonth;
  assert.equal(month(new Date('2026-11-30T15:59:59Z')), '2026-11');
  assert.equal(month(new Date('2026-11-30T16:00:00Z')), '2026-12');
  assert.equal(month(new Date('2026-12-31T16:00:00Z')), '2027-01');
});
