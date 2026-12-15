import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ChartHandle, ChartOptions, DataSource, GraphData, Hierarchy, NodeData } from '../src/library';
import { makeGraph } from '../src/library/graph.js';
import { fromRows } from '../src/library/flat';

export type Options = Omit<ChartOptions, 'data'>;
export type DataTab = 'hierarchy' | 'flat' | 'path' | 'relations' | 'source';
const identity = (data: DataSource) => data;
const pretty = (data: unknown) => JSON.stringify(data, null, 2);

function validate(data: unknown, key: string): asserts data is DataSource {
  const ids = new Set<string>();
  const visit = (value: unknown) => {
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error('Expected a node object.');
    const node = value as NodeData;
    const id = node[key];
    if ((typeof id !== 'string' || !id.trim()) && !Number.isFinite(id)) throw new Error(`Each node needs a "${key}" ID.`);
    if (ids.has(String(id))) throw new Error(`Duplicate node ID: ${id}`);
    ids.add(String(id));
    if (node.children !== undefined) {
      if (!Array.isArray(node.children)) throw new Error('Expected a children array.');
      visitLayer(node.children);
    }
  };
  const visitLayer = (layer: unknown[]) => {
    if (Array.isArray(layer[0])) {
      for (const group of layer) {
        if (!Array.isArray(group) || !group.length) throw new Error('Expected non-empty family groups.');
        group.forEach(visit);
      }
    } else layer.forEach(visit);
  };
  if (Array.isArray(data)) {
    visitLayer(data);
    if (!Array.isArray(data[0])) fromRows(data, key);
  } else visit(data);
}

export function useDemo(initial: DataSource | null, base: Options, convert = identity) {
  const chart = useRef<ChartHandle>(null);
  const [data, setData] = useState<DataSource | null>(() => initial && convert(initial));
  const [overrides, setOverrides] = useState<Options>({});
  const options = { ...base, ...overrides };
  const key = options.nodeId ?? 'id';
  const [hierarchy, setHierarchy] = useState<Hierarchy | string | null>(null);
  const [graph, setGraph] = useState<GraphData | null>(null);
  const [rows, setRows] = useState<NodeData[]>([]);
  const [selectedId, select] = useState('');
  const [filter, setFilter] = useState('');
  const [tab, setTab] = useState<DataTab>('hierarchy');
  const [editor, setEditor] = useState(() => initial == null ? '' : pretty(initial));
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [revision, tick] = useState(0);
  const inspector = useRef<HTMLElement>(null);
  const start = useRef<number | null>(performance.now());
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const refresh = useCallback(() => {
    if (!mounted.current) return;
    const api = chart.current;
    const graph = api?.chart?.matches('.graph-chart') ? api.getGraph() : null;
    setGraph(graph);
    const snapshot = api?.chart && !graph ? api.getHierarchy(true) : null;
    setHierarchy(snapshot);
    const list = graph?.nodes ?? (api?.chart ? api.getFlatDatasource() : []);
    setRows(Array.isArray(list) ? list : []);
    tick(n => n + 1);
  }, []);
  const onInit = useCallback(() => {
    if (start.current !== null) {
      setElapsed(Math.round(performance.now() - start.current));
      start.current = null;
    }
    refresh();
  }, [refresh]);
  const listeners = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = listeners.current;
    if (!host) return;
    const controller = new AbortController();
    const opts = { signal: controller.signal };
    host.addEventListener('change.orgchart', refresh, opts);
    host.addEventListener('update.orgchart', refresh, opts);
    for (const relation of ['parent', 'children', 'siblings']) {
      for (const type of ['show', 'hide']) host.addEventListener(`${type}-${relation}.orgchart`, () => tick(n => n + 1), opts);
    }
    // Visibility changes settle on transitionend, after the control's click event.
    host.addEventListener('transitionend', event => { if (event.target instanceof Element && event.target.matches('.node') && event.propertyName === 'opacity') tick(n => n + 1); }, opts);
    return () => controller.abort();
  }, [refresh]);
  const currentOptions = useRef(options);
  currentOptions.current = options;
  const replace = useCallback((source: DataSource) => {
    const next = convert(source);
    const opts = currentOptions.current;
    if (!(next instanceof HTMLUListElement) && !makeGraph(next, { ...opts, nodeId: key, direction: opts.direction ?? 't2b', draggable: opts.draggable ?? opts.drag })) validate(next, key);
    start.current = performance.now();
    select(''); setFilter(''); setError('');
    setData(next instanceof HTMLUListElement ? next : structuredClone(next));
    if (!(source instanceof HTMLUListElement)) setEditor(pretty(source));
  }, [convert, key]);
  const attachList = useCallback((list: HTMLUListElement | null) => { if (list) replace(list); }, [replace]);
  useEffect(() => {
    if (data instanceof HTMLUListElement && typeof hierarchy === 'object' && hierarchy) setEditor(pretty(hierarchy));
  }, [data, hierarchy]);
  const byId = useMemo(() => new Map(rows.map(row => [String(row[key]), row])), [rows, key]);
  const selected = byId.get(selectedId);
  useEffect(() => {
    const surface = chart.current?.chart;
    if (!surface) return;
    for (const node of surface.querySelectorAll('.node.focused')) {
      if (node.id !== selectedId) node.classList.remove('focused');
    }
    if (selected) surface.querySelector(`[id="${CSS.escape(selectedId)}"].node`)?.classList.add('focused');
  }, [selectedId, selected, rows]);
  const lookup = (id: string) => chart.current?.chart?.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"].node`) ?? null;
  const path = useMemo(() => {
    const branch: NodeData[] = [];
    for (let row = selected; row; row = row.parent_id == null ? undefined : byId.get(String(row.parent_id))) branch.unshift(row);
    return branch;
  }, [byId, selected]);
  const selectedNode = selected ? lookup(selectedId) : null;
  const relations = selectedNode && chart.current ? Object.fromEntries((['parent', 'children', 'siblings'] as const).map(name =>
    [name, chart.current!.getNodeState(selectedNode, name)])) : {};
  const center = (node: HTMLElement) => {
    const api = chart.current;
    if (!api?.chartContainer || !api.chart) return;
    const frame = api.chartContainer.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const matrix = new DOMMatrix(getComputedStyle(api.chart).transform === 'none' ? undefined : getComputedStyle(api.chart).transform);
    matrix.e += frame.left + frame.width / 2 - rect.left - rect.width / 2;
    matrix.f += frame.top + frame.height / 2 - rect.top - rect.height / 2;
    api.chart.style.transform = matrix.toString();
    api.updateMinimap();
  };
  const inspect = (view: DataTab, scroll = false) => {
    setTab(view);
    if (scroll) requestAnimationFrame(() => { inspector.current?.scrollIntoView({ block: 'start' }); inspector.current?.querySelector('pre')?.focus({ preventScroll: true }); });
  };
  const run = async (action: () => unknown) => {
    setError('');
    try { await action(); } catch (value) { if (mounted.current) setError(value instanceof Error ? value.message : String(value)); }
  };
  // Mark the current matches and their ancestor path without mutating the datasource
  // (or destroying the user's expansion state when the filter is cleared).
  useEffect(() => {
    const surface = chart.current?.chart;
    const term = filter.trim().toLowerCase();
    if (!surface || !term) return;
    const marked = new Set<HTMLElement>();
    surface.dataset.filtering = '';
    const nodes = surface.querySelectorAll<HTMLElement>('.node');
    for (const node of nodes) {
      const row = byId.get(node.id);
      if (!row || ![row[options.nodeTitle ?? 'name'], row[options.nodeContent ?? 'title'], row[key]].join(' ').toLowerCase().includes(term)) continue;
      node.dataset.match = '';
      // Parent cards are siblings of their child list, not DOM ancestors.
      for (let parent: HTMLElement | null = node; parent; parent = chart.current!.getParent(parent)) {
        for (let el: HTMLElement | null = parent; el && el !== surface && !marked.has(el); el = el.parentElement) {
          marked.add(el); el.dataset.keep = '';
        }
      }
    }
    chart.current?.updateMinimap(true);
    return () => {
      delete surface.dataset.filtering;
      for (const el of marked) { delete el.dataset.keep; delete el.dataset.match; }
      chart.current?.updateMinimap(true);
    };
  }, [filter, byId, options.nodeTitle, options.nodeContent, key]);
  return { chart, chartProps: { ...options, ref: chart, data: data ?? {}, initCompleted: onInit, className: 'demo-chart' },
    data, options, key, setOverrides, replace, attachList, refresh, hierarchy, graph, rows, selected, selectedId, selectedNode,
    select, lookup, path, relations, filter, setFilter, editor, setEditor, tab, inspect, inspector, error, setError, elapsed,
    revision, listeners, center, run, apply: () => run(() => replace(JSON.parse(editor))) };
}
export type DemoState = ReturnType<typeof useDemo>;
