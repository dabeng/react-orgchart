import { StrictMode, createRef } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import OrgChart from '../../src/library';

afterEach(cleanup);
const tree = { id: 0, name: '<title>', children: [{ id: 1, name: 'Team' }] };

test('adding siblings centers an only child but appends to an existing sibling group', () => {
  const ref = createRef();
  render(<OrgChart ref={ref} data={tree} />);
  const api = ref.current;
  const parent = api.chart.querySelector('.node');
  const [child] = api.getChildren(parent);
  act(() => api.addSiblings(child, [{ id: 2 }, { id: 3 }]));
  act(() => api.addSiblings(child, [{ id: 4 }]));
  expect(api.getChildren(parent).map(node => node.id)).toEqual(['2', '1', '3', '4']);
});

test('failed exports reject, dispatch an error, release the mask and permit retry', async () => {
  const capture = vi.fn().mockRejectedValueOnce(new Error('capture failed')).mockResolvedValue(document.createElement('canvas'));
  vi.doMock('html2canvas', () => ({ default: capture }));
  try {
    const ref = createRef();
    render(<OrgChart ref={ref} data={tree} exportButton />);
    const api = ref.current;
    const handler = vi.fn();
    api.chart.addEventListener('export-error.orgchart', handler);
    vi.spyOn(api, 'exportPNG').mockImplementation(() => {});
    const first = api.export();
    expect(api.export()).toBe(false);
    await expect(first).rejects.toThrow('capture failed');
    expect(handler.mock.calls[0][0].detail.error.message).toBe('capture failed');
    expect(api.chartContainer.querySelector('.mask').classList.contains('hidden')).toBe(true);
    await expect(api.export()).resolves.toBeInstanceOf(HTMLCanvasElement);
  } finally { vi.doUnmock('html2canvas'); }
});

test('hiding a parent settles the transition on the current instance', () => {
  const ref = createRef();
  render(<OrgChart ref={ref} data={tree} />);
  const api = ref.current;
  const parent = api.chart.querySelector('.node');
  api.hideParent(api.getChildren(parent)[0]);
  parent.dispatchEvent(new Event('transitionend', { bubbles: true }));
  expect(parent.classList.contains('sliding')).toBe(false);
  expect(parent.classList.contains('hidden')).toBe(true);
});

test('StrictMode: createNode sees safe text and no controls; selection is instance-local', () => {
  const createNode = vi.fn(node => expect(node.querySelector('.edge')).toBeNull());
  const first = render(<StrictMode><OrgChart data={tree} createNode={createNode} /></StrictMode>);
  const second = render(<OrgChart data={tree} />);
  const root = first.container.querySelector('.node');
  expect(root.querySelector('.title').textContent).toBe('<title>');
  expect(createNode).toHaveBeenCalledTimes(2);
  fireEvent.mouseEnter(root);
  expect(root.querySelector('.bottomEdge')).not.toBeNull();
  fireEvent.click(root);
  fireEvent.mouseLeave(root);
  expect(root.classList.contains('focused')).toBe(true);
  expect(root.querySelector('.edge')).toBeNull();
  expect(second.container.querySelector('.focused')).toBeNull();
});

test('edits are synchronous, immutable, and retained through layout changes and destroy/init', () => {
  const ref = createRef();
  render(<OrgChart ref={ref} data={tree} />);
  const api = ref.current;
  const root = api.chart.querySelector('.node');
  act(() => api.addChildren(root, [{ id: 2, name: 'Design' }]));
  expect(api.getChildren(root).map(node => node.id)).toEqual(['1', '2']);
  expect(api.getHierarchy()).toEqual({ id: '0', children: [{ id: '1' }, { id: '2' }] });
  expect(tree.children).toHaveLength(1);
  act(() => api.setOptions('direction', 'l2r'));
  expect(api.getFlatDatasource().map(row => row.parent_id)).toEqual([null, 0, 0]);
  act(() => api.destroy());
  expect(api.chart).toBeNull();
  act(() => api.init());
  expect(api.chart.querySelectorAll('.node')).toHaveLength(3);
});

test('UL data, JSX templates, prop removal and live navigation settings', () => {
  const list = document.createElement('ul');
  list.innerHTML = '<li data-key="root">Director<ul><li data-key="team">Team</li></ul></li>';
  const ref = createRef();
  const template = data => <strong>{data.name}</strong>;
  const props = { data: list, nodeId: 'key', ref, nodeTemplate: template };
  const view = render(<OrgChart {...props} visibleLevel={1} />);
  const api = ref.current;
  const chart = api.chart;
  expect(chart.querySelector('#root strong').textContent).toBe('Director');
  expect(api.getNodeState(chart.querySelector('#root'), 'children').visible).toBe(false);
  act(() => api.setOptions('pan', true));
  expect(api.chart).toBe(chart);
  view.rerender(<OrgChart {...props} />);
  expect(api.getNodeState(api.chart.querySelector('#root'), 'children').visible).toBe(true);
  expect(list.querySelectorAll('li')).toHaveLength(2);
});

test('grouped family edits and exports follow the member, not the household', () => {
  const ref = createRef();
  render(<OrgChart ref={ref} nodeId="key" data={[[{ key: 'partner' }, { key: 'owner', children: [[{ key: 'child' }]] }]]} />);
  const api = ref.current;
  const member = id => api.chart.querySelector('#' + id);
  expect(api.getParent(member('child'))).toBe(member('owner'));
  expect(api.getSiblings(member('partner'))).toEqual([member('owner')]);
  act(() => api.addParent(member('child'), { key: 'middle' }));
  expect(api.getHierarchy()).toEqual([[{ id: 'partner' }, { id: 'owner', children: [[{ id: 'middle', children: [[{ id: 'child' }]] }]] }]]);
  act(() => api.removeNodes(member('partner')));
  expect(api.getFlatDatasource().map(({ key, parent_id, family_id }) => [key, parent_id, family_id])).toEqual([
    ['owner', null, 'family-1'], ['middle', 'owner', 'family-2'], ['child', 'middle', 'family-3']
  ]);
});