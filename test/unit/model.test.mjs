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

test('graph detection, ranking and validation are transactional', () => {
  const data = { nodes: [{ key: 0 }, { key: 'middle' }, { key: 'last' }, { key: 'isolated' }],
    edges: [{ from: 0, to: 'last' }, { from: '0', to: 'middle' }, { from: 'middle', to: 'last', kind: 'mentor' }] };
  const model = new ChartModel({ data, nodeId: 'key' });
  assert.equal(model.graph.byId.get('last').rank, 2);
  assert.deepEqual(model.getGraph(), data);
  for (const patch of [
    { direction: 'r2l' }, { drag: true }, { compact: true }, { verticalLevel: 2 }, { sortableSiblings: true },
    { edgeTypes: { mentor: { lineStyle: 'wavy' } } }, { dataFormat: 'bad' },
    { data: { ...data, nodes: [...data.nodes, { key: '0' }] } }, { data: { ...data, nodes: [{ key: 0, children: [] }] } },
    ...[{ from: 'last', to: 0 }, { from: 0, to: 'last', kind: 'second' }, { from: 0, to: 'unknown' }]
      .map(edge => ({ data: { ...data, edges: [...data.edges, edge] } })),
  ]) {
    assert.throws(() => model.init(patch));
    assert.deepEqual(model.getGraph(), data);
  }
  model.init({ dataFormat: 'tree', data: { nodes: [], edges: [] } });
  assert.throws(() => model.getGraph(), /graph datasource/);
  model.init({ data });
  assert.equal(model.graph, undefined);
  model.init({ dataFormat: 'auto', data });
  assert.equal(model.getEdges({ from: '0' }).length, 2);
  assert.equal(new ChartModel({ data: { id: 'legacy', nodes: [], edges: [] } }).graph, undefined);
});