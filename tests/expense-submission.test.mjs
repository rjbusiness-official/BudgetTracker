import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';
const source = await readFile(new URL('../src/utils/finance.ts', import.meta.url), 'utf8');
const context = { exports: {} };
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
const expense = (id, date, createdAt) => ({ id, date, createdAt, name: id, amount: 10, category: 'Food', paidBy: 'Ruru', paymentMethod: 'Cash', cutoffId: 'current' });
const state = expenses => ({ expenses, incomes: [], debtPayments: [], savingsTransactions: [], salarySavingsRecords: [], salaryAllocations: [], fundTransfers: [], receivables: [], receivablePayments: [] });
test('backdated expenses sort by submission time while retaining the chosen date', () => {
  const records = context.exports.buildTransactions(state([
    expense('earlier', '2026-11-29', '2026-11-29T01:00:00.000Z'),
    expense('later', '2026-11-20', '2026-11-29T02:00:00.000Z'),
  ]));
  assert.equal(records[0].id, 'tx-later');
  assert.equal(records[0].date, '2026-11-20');
});
test('legacy expense timestamps remain usable for ordering and display as dates only', () => {
  const records = context.exports.buildTransactions(state([
    expense('earlier', '2026-11-28'),
    expense('later', '2026-11-29T12:30'),
  ]));
  assert.equal(records[0].id, 'tx-later');
  assert.equal(records[0].date, '2026-11-29');
});
