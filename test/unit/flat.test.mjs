import assert from 'node:assert/strict';
import test from 'node:test';
import { fromRows } from '../../src/library/flat.ts';

test('flat rows preserve sibling order, zero IDs and caller data', () => {
  const rows = [{ key: 3, parent_id: '0' }, { key: 0 }, { key: 1, parent_id: 0 }].map(Object.freeze);
  const root = fromRows(Object.freeze(rows), 'key');
  assert.deepEqual(root.children.map(node => node.key), [3, 1]);
  assert.notEqual(root, rows[1]);
  assert.equal(fromRows([]), null);
});

test('invalid flat relationships fail before rendering', () => {
  for (const rows of [[{}], [{ id: 0 }, { id: '0' }], [{ id: 1 }, { id: 2 }],
    [{ id: 1, parent_id: 2 }], [{ id: 0 }, { id: 1, parent_id: 2 }, { id: 2, parent_id: 1 }]]) {
    assert.throws(() => fromRows(rows));
  }
});