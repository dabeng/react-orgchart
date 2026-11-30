import assert from 'node:assert/strict';
import test from 'node:test';
import { ChartModel } from '../../src/library/model.js';

test('one-based layout uses private records and gives vertical layout priority', () => {
  const grandchild = Object.freeze({ id: 2 });
  const model = new ChartModel({ data: { id: 0, hybrid: true, children: [{ id: 1, children: [grandchild] }] }, compact: true });
  assert.equal(model.datasource.children[0].children[0].level, 3);
  assert.equal(model.datasource.children[0].children[0].vertical, true);
  assert.equal(model.options.direction, 't2b');
  assert.equal(grandchild.level, undefined);
});

test('invalid options do not replace the active model', () => {
  const model = new ChartModel({ data: { id: 1 }, drag: true, draggable: false, visibleLevel: false });
  assert.equal(model.options.draggable, false);
  assert.equal(model.options.visibleLevel, 1);
  assert.throws(() => model.init({ data: [], zoomoutLimit: 10 }), RangeError);
  assert.equal(model.datasource.id, 1);
});