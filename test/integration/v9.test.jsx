import { createRef, StrictMode, useState } from 'react';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { OrgChart } from '../../src/library';

afterEach(cleanup);
const graph = { nodes: ['a', 'b', 'c', 'd'].map(id => ({ id, name: id.toUpperCase() })), edges: [
  { from: 'a', to: 'c', kind: 'project', share: 20 }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' },
] };

test('one React card per vertex, shared-path collapse, scoped queries and complete graph export', () => {
  const ref = createRef();
  const view = render(<StrictMode><OrgChart data={graph} ref={ref} edgeTypes={{ project: { label: 'Delivery', lineStyle: 'dashed' } }} /></StrictMode>);
  const api = ref.current, node = id => api.chart.querySelector('#' + id);
  expect(api.chart.querySelectorAll('.node')).toHaveLength(4);
  expect(api.chart.querySelectorAll('path[d]')).toHaveLength(3);
  expect(api.chart.querySelector('.graph-legend').textContent).toBe('Delivery');
  expect(api.chart.querySelector('path[data-kind=project]').getAttribute('stroke-dasharray')).toBe('6 4');
  expect(api.getParents(node('c')).map(n => n.id)).toEqual(['a', 'b']);
  expect(api.getParent(node('c'))).toBeNull();
  expect(api.getParent(node('d'))).toBe(node('c'));
  expect(api.getParents(node('c').cloneNode())).toEqual([]);
  api.hideChildren(node('c'));
  fireEvent.click(node('a').querySelector('.graph-toggle'));
  expect(api.getNodeState(node('c')).visible).toBe(true);
  api.hideChildren(node('b'));
  expect(api.getNodeState(node('c')).visible).toBe(false);
  api.showChildren(node('a'));
  expect(api.getNodeState(node('c')).visible).toBe(true);
  expect(api.getNodeState(node('d')).visible).toBe(false);
  const edge = api.getEdges({ from: 'a', to: 'c', kind: 'project' })[0];
  edge.share = 0;
  expect(api.getGraph()).toEqual(graph);
  expect(api.getHierarchy()).toMatch(/getGraph/);
  expect(api.getFlatDatasource()).toMatch(/getGraph/);
  for (const fn of ['addChildren', 'addParent', 'addAncestors', 'addSiblings', 'removeNodes', 'moveNode', 'hideParent', 'showSiblings']) {
    expect(() => api[fn](node('c'), [])).toThrow(/tree operation/);
  }
  view.rerender(<OrgChart ref={ref} data={{ id: 'root', name: 'Root' }} />);
  expect(ref.current.chart.querySelector('svg')).toBeNull();
  expect(ref.current.getParents(ref.current.chart.querySelector('.node'))).toEqual([]);
});

function Counter({ name }) {
  const [count, set] = useState(0);
  return <button onClick={() => set(count + 1)}>{name}: {count}</button>;
}
test('destroy releases graph queries; init restores the latest datasource, not stale cards', () => {
  const ref = createRef();
  render(<OrgChart ref={ref} data={graph} />);
  const api = ref.current, oldCard = api.chart.querySelector('#c');
  act(() => api.updateNode('c', { name: 'Updated report' }));
  act(() => api.destroy());
  expect(api.chart).toBeNull();
  expect(() => api.getGraph()).toThrow(/requires a graph/);
  expect(() => api.getEdges()).toThrow(/requires a graph/);
  act(() => api.init());
  const card = api.chart.querySelector('#c');
  expect(card).not.toBe(oldCard);
  expect(api.getParents(oldCard)).toEqual([]);
  expect(api.getParents(card).map(node => node.id)).toEqual(['a', 'b']);
  expect(card.querySelector('.title').textContent).toBe('Updated report');
});
test('updateNode preserves JSX state and hidden relationships; only its own template is evaluated', () => {
  const ref = createRef(), template = vi.fn(data => <Counter name={data.name} />);
  const createNode = vi.fn();
  render(<OrgChart data={graph} ref={ref} nodeTemplate={template} createNode={createNode} />);
  const api = ref.current, card = api.chart.querySelector('#c');
  const button = card.querySelector('button');
  fireEvent.click(button);
  api.hideChildren(card);
  template.mockClear();
  const listener = vi.fn();
  api.chart.addEventListener('update.orgchart', listener);
  act(() => expect(api.updateNode('c', { name: '<Leader>', note: 'changed' })).toBe(card));
  expect(card.querySelector('button')).toBe(button);
  expect(button.textContent).toBe('<Leader>: 1');
  expect(api.chart.querySelector('#d').classList.contains('hidden')).toBe(true);
  expect(template).toHaveBeenCalledTimes(1);
  expect(createNode).toHaveBeenCalledTimes(4);
  expect(listener.mock.calls[0][0].detail.node).toBe(card);
  expect(listener.mock.calls[0][0].detail.data.note).toBe('changed');
  expect(api.getGraph().nodes[2].name).toBe('<Leader>');
  expect(graph.nodes[2].name).toBe('C');
  expect(() => api.updateNode('c', { name: 'bad', id: 'other' })).toThrow();
  expect(api.updateNode('absent', {})).toBeNull();
});

test('positioned batches stay together around family groups and do not replace anchor elements', () => {
  const ref = createRef(), family = [[{ id: 'a' }, { id: 'b' }]];
  render(<OrgChart ref={ref} data={family} nodeTemplate={n => `<b>${n.name ?? n.id}</b>`} />);
  const api = ref.current, anchor = api.chart.querySelector('#b');
  act(() => api.addSiblings(anchor, [{ id: 'first' }], 'before'));
  act(() => api.addSiblings(anchor, [[{ id: 'c' }, { id: 'd' }]], 'after'));
  act(() => api.updateNode('b', { name: 'Renamed' }));
  expect(api.chart.querySelector('#b')).toBe(anchor);
  expect(anchor.querySelectorAll('b')).toHaveLength(1);
  expect(anchor.querySelector('b').textContent).toBe('Renamed');
  expect(api.getHierarchy()).toEqual([[{ id: 'first' }], [{ id: 'a' }, { id: 'b' }], [{ id: 'c' }, { id: 'd' }]]);
  expect(() => api.addSiblings(anchor.cloneNode(), [], 'before')).toThrow();
  expect(() => api.addSiblings(anchor, [], 'middle')).toThrow();
  expect(family).toEqual([[{ id: 'a' }, { id: 'b' }]]);
});
