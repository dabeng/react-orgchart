// Graph validation, ranking and orthogonal routing adapted from OrgChart v9 (MIT).
import type { ChartOptions, GraphData, GraphEdge, Id } from './types.js';
import type { NodeData } from './flat.js';

type GraphOptions = Partial<ChartOptions> & { nodeId: string };
interface GraphHost {
  graph?: GraphModel;
  nodeIndex: WeakMap<NodeData, HTMLElement>;
  options: GraphOptions & { nodeTitle: string };
  listeners: AbortController;
  scheduleMinimapUpdate(refresh: boolean): void;
}
const isPlainObject = (value: unknown): value is Record<string, unknown> => Object.prototype.toString.call(value) === '[object Object]';
const isElementNode = (target: EventTarget | null): target is Element => !!target && 'nodeType' in target && target.nodeType === 1;

interface GraphVertex {
  data: NodeData;
  parents: Set<GraphVertex>;
  children: Map<GraphVertex, GraphEdge>;
  rank: number;
  collapsed: boolean;
}
interface GraphModel {
  data: GraphData;
  byId: Map<string, GraphVertex>;
  order: GraphVertex[];
  refresh?: () => void;
}

function makeGraph(data: unknown, opts: GraphOptions): GraphModel | undefined {
  const format = opts.dataFormat ?? 'auto';
  if (format === 'tree') return;
  if (format !== 'auto' && format !== 'graph') throw new TypeError('dataFormat must be auto, tree or graph');
  if (format === 'auto' && (!isPlainObject(data) || !('nodes' in data && 'edges' in data) || 'children' in data
    || (opts.nodeId !== 'nodes' && opts.nodeId !== 'edges' && opts.nodeId in data))) return;
  if (!isPlainObject(data) || !Array.isArray(data.nodes) || !Array.isArray(data.edges)) throw new TypeError('Graph data requires nodes and edges arrays');
  if (opts.edgeTypes !== undefined) {
    if (!isPlainObject(opts.edgeTypes)) throw new TypeError('edgeTypes must be a mapping of relationship types');
    for (const [kind, style] of Object.entries(opts.edgeTypes)) {
      if (!isPlainObject(style) || (style.label !== undefined && typeof style.label !== 'string')
        || (style.lineStyle !== undefined && style.lineStyle !== 'solid' && style.lineStyle !== 'dashed')) {
        throw new TypeError(`Invalid edgeTypes entry: ${kind}; expected a label and/or a solid or dashed lineStyle`);
      }
    }
  }
  if (opts.direction !== 't2b' || opts.compact || opts.verticalLevel || opts.draggable || opts.sortableSiblings) {
    throw new Error('Graph mode uses a top-down layout without tree drag or sibling sorting');
  }
  const graph: GraphModel = { data: { nodes: [], edges: [] }, byId: new Map(), order: [] };
  const validId = (id: unknown): id is Id => typeof id === 'string' ? id.length > 0 : typeof id === 'number' && Number.isFinite(id);
  for (const item of data.nodes) {
    if (!isPlainObject(item) || !validId(item[opts.nodeId])) throw new TypeError('Graph nodes require a nonempty string or finite numeric ID');
    if ('children' in item || 'parent_id' in item) throw new Error('Graph nodes use edges, not children or parent_id');
    const id = String(item[opts.nodeId]);
    if (graph.byId.has(id)) throw new Error('Duplicate graph node ID: ' + id);
    const record = { ...item };
    graph.data.nodes.push(record);
    graph.byId.set(id, { data: record, parents: new Set(), children: new Map(), rank: 0, collapsed: item.collapsed === true });
  }
  for (const edge of data.edges) {
    if (!isPlainObject(edge) || !validId(edge.from) || !validId(edge.to)) throw new TypeError('Graph edges require from and to node IDs');
    const from = graph.byId.get(String(edge.from)), to = graph.byId.get(String(edge.to));
    if (!from || !to) throw new Error(`Unknown graph edge endpoint: ${edge.from} -> ${edge.to}`);
    if (from.children.has(to)) throw new Error(`Duplicate graph edge: ${edge.from} -> ${edge.to}`);
    if (edge.kind !== undefined && typeof edge.kind !== 'string') throw new TypeError('Graph edge kind must be a string');
    const record: GraphEdge = { ...edge, from: edge.from, to: edge.to };
    from.children.set(to, record);
    to.parents.add(from);
    graph.data.edges.push(record);
  }
  // Longest-path rank: a card is below every parent, including parents reached on a deeper path.
  const remaining = new Map<GraphVertex, number>();
  for (const v of graph.byId.values()) {
    remaining.set(v, v.parents.size);
    if (!v.parents.size) graph.order.push(v);
  }
  for (let i = 0; i < graph.order.length; i++) {
    const v = graph.order[i];
    for (const child of v.children.keys()) {
      child.rank = Math.max(child.rank, v.rank + 1);
      const n = remaining.get(child)! - 1;
      remaining.set(child, n);
      if (!n) graph.order.push(child);
    }
  }
  if (graph.order.length !== graph.byId.size) throw new Error('Graph contains a reporting cycle');
  for (const v of graph.order) if (v.rank + 1 >= Number(opts.visibleLevel ?? 999)) v.collapsed = true;
  return graph;
}

function requireTree(chart: GraphHost) {
  if (chart.graph) throw new Error('This tree operation is not defined for graphs. Edit nodes/edges and call init({ data }) instead.');
}

function setGraphCollapsed(chart: GraphHost, node: HTMLElement, collapsed: boolean) {
  const graph = chart.graph;
  const v = graph?.byId.get(node.id);
  if (!v || chart.nodeIndex.get(v.data) !== node || !graph) return;
  v.collapsed = collapsed;
  graph.refresh?.();
}

interface GraphSlot {
  vertex?: GraphVertex;
  up: GraphSlot[];
  down: GraphSlot[];
  rank: number;
  x: number;
  width: number;
  height: number;
}
interface GraphHop {
  a: GraphSlot;
  b: GraphSlot;
  start: number;
  end: number;
  track: number;
  shown: boolean;
}

function orderGraphRanks(ranks: GraphSlot[][]) {
  const sweep = (down: boolean) => {
    for (let i = 0; i < ranks.length; i++) {
      const row = ranks[down ? i : ranks.length - 1 - i];
      const score = (slot: GraphSlot) => {
        const neighbors = down ? slot.up : slot.down;
        return neighbors.length ? neighbors.reduce((sum, n) => sum + n.x, 0) / neighbors.length : slot.x;
      };
      row.sort((a, b) => score(a) - score(b));
      row.forEach((s, j) => { s.x = (j + 0.5) / row.length; });
    }
  };
  ranks.forEach(row => row.forEach((s, i) => { s.x = (i + 0.5) / row.length; }));
  for (let i = 0; i < 3; i++) { sweep(true); sweep(false); }
}

function positionGraphRanks(ranks: GraphSlot[][]) {
  const gap = 24;
  const widths = ranks.map(row => row.reduce((sum, s) => sum + s.width + gap, -gap));
  const width = widths.reduce((max, w) => Math.max(max, w), 0);
  ranks.forEach((row, i) => {
    let left = (width - widths[i]) / 2;
    for (const s of row) { s.x = left + s.width / 2; left += s.width + gap; }
  });
  // Pull cards towards their neighbors, keeping the established order and clearances.
  for (let pass = 0; pass < 6; pass++) {
    for (let i = 0; i < ranks.length; i++) {
      const row = ranks[pass % 2 ? ranks.length - 1 - i : i];
      let left = 0;
      for (const s of row) {
        const degree = s.up.length + s.down.length;
        const wanted = degree ? (s.up.reduce((sum, n) => sum + n.x, 0)
          + s.down.reduce((sum, n) => sum + n.x, 0)) / degree : s.x;
        s.x = Math.max(left + s.width / 2, wanted);
        left = s.x + s.width / 2 + gap;
      }
      let right = width;
      for (let j = row.length - 1; j >= 0; j--) {
        const s = row[j];
        s.x = Math.min(s.x, right - s.width / 2);
        right = s.x - s.width / 2 - gap;
      }
    }
  }
  return width;
}

function renderGraph(chart: GraphHost, el: HTMLElement, graph: GraphModel) {
  const doc = el.ownerDocument, svgNS = 'http://www.w3.org/2000/svg';
  const stage = el.querySelector<HTMLElement>('.graph-stage')!;
  const svg = stage.querySelector('svg')!;
  const ranks: GraphSlot[][] = [];
  const slots = new Map<GraphVertex, GraphSlot>();
  const addSlot = (rank: number, vertex?: GraphVertex): GraphSlot => {
    const slot = { rank, vertex, up: [], down: [], x: 0, width: 12, height: 0 };
    (ranks[rank] ||= []).push(slot);
    return slot;
  };
  const cards = new Map<GraphVertex, HTMLElement>();
  const toggles = new Map<GraphVertex, HTMLButtonElement>();
  for (const v of graph.order) {
    slots.set(v, addSlot(v.rank, v));
    const card = chart.nodeIndex.get(v.data)!;
    cards.set(v, card);
    if (v.children.size) toggles.set(v, card.querySelector<HTMLButtonElement>(':scope > .graph-toggle')!);
  }
  const paths: { from: GraphVertex; to: GraphVertex; path: SVGPathElement; hops: GraphHop[] }[] = [];
  const gaps: GraphHop[][] = ranks.map(() => []);
  const styles = new Map(Object.entries(chart.options.edgeTypes ?? {}));
  for (const from of graph.order) {
    for (const [to, edge] of from.children) {
      const path = svg.appendChild(doc.createElementNS(svgNS, 'path'));
      path.setAttribute('data-from', String(from.data[chart.options.nodeId]));
      path.setAttribute('data-to', String(to.data[chart.options.nodeId]));
      if (edge.kind !== undefined) {
        path.setAttribute('data-kind', edge.kind);
        if (styles.get(edge.kind)?.lineStyle === 'dashed') path.setAttribute('stroke-dasharray', '6 4');
      }
      const hops: GraphHop[] = [];
      let a = slots.get(from)!;
      // Virtual slots reserve a passage through each intervening rank, not extra employees.
      for (let rank = from.rank + 1; rank <= to.rank; rank++) {
        const b = rank === to.rank ? slots.get(to)! : addSlot(rank);
        const hop = { a, b, start: 0, end: 0, track: 0, shown: true };
        a.down.push(b); b.up.push(a);
        gaps[rank - 1].push(hop); hops.push(hop);
        a = b;
      }
      paths.push({ from, to, path, hops });
    }
  }
  orderGraphRanks(ranks);
  // DOM/tab order follows visual order; the original graph and its edge order stay intact.
  for (const row of ranks) for (const s of row) if (s.vertex) stage.appendChild(cards.get(s.vertex)!);
  const visible = new Set<GraphVertex>();
  let active: GraphVertex | undefined;
  const highlight = (v?: GraphVertex) => {
    active = v;
    for (const [peer, card] of cards) {
      card.classList.toggle('graph-muted', !!v && peer !== v && !v.parents.has(peer) && !v.children.has(peer));
      card.classList.toggle('graph-selected', peer === v);
    }
    // Presentation attributes also survive SVG serialization during PNG/PDF export.
    for (const { from, to, path } of paths) {
      const related = v === from || v === to;
      path.setAttribute('opacity', !v || related ? '1' : '0.2');
      path.setAttribute('stroke-width', v && related ? '3' : '2');
    }
  };
  const vertexAt = (target: EventTarget | null) => {
    const card = isElementNode(target) ? target.closest<HTMLElement>('.node') : null;
    return card && stage.contains(card) ? graph.byId.get(card.id) : undefined;
  };
  const listen = <K extends keyof HTMLElementEventMap>(type: K, handler: (e: HTMLElementEventMap[K]) => void) =>
    el.addEventListener(type, handler, { signal: chart.listeners.signal });
  listen('focusin', e => highlight(vertexAt(e.target)));
  listen('focusout', e => { if (!vertexAt(e.relatedTarget)) highlight(); });
  listen('click', e => highlight(vertexAt(e.target)));
  listen('keydown', e => { if (e.key === 'Escape') highlight(); });

  const draw = () => {
    for (const [v, card] of cards) {
      if (card.classList.contains('hidden')) continue;
      const s = slots.get(v)!;
      s.width = card.offsetWidth; s.height = card.offsetHeight;
    }
    const width = positionGraphRanks(ranks);
    // Keep consecutive virtual slots on one vertical line whenever their clearances overlap.
    for (const { hops } of paths) {
      if (hops.length < 2) continue;
      let left = 0, right = width;
      for (const { b } of hops.slice(0, -1)) {
        const row = ranks[b.rank], j = row.indexOf(b);
        left = Math.max(left, j ? row[j-1].x + row[j-1].width / 2 + 12 : 6);
        right = Math.min(right, j+1 < row.length ? row[j+1].x - row[j+1].width / 2 - 12 : width - 6);
      }
      if (left <= right) {
        const x = Math.max(left, Math.min(right, hops[0].a.x));
        for (let i = 0; i + 1 < hops.length; i++) hops[i].b.x = x;
      }
    }
    const heights = ranks.map(row => row.reduce((max, s) => Math.max(max, s.height), 0));
    const tops = [0];
    for (let rank = 0; rank < ranks.length; rank++) {
      const hops = gaps[rank];
      const tracks: number[] = [];
      // Fan out ports in the same order as their neighbors. Unrelated horizontal
      // spans may share a track only if there is daylight between them.
      const occupied = new Map<number, GraphHop>();
      const reserve = (x: number, h: GraphHop, room: number) => {
        const near = Math.round(x);
        for (let delta = 0; delta <= room; delta += 4) {
          for (const candidate of delta ? [near - delta, near + delta] : [near]) {
            if ([-2, -1, 0, 1, 2].every(dx => !occupied.has(candidate + dx) || occupied.get(candidate + dx) === h)) {
              occupied.set(candidate, h);
              return candidate;
            }
          }
        }
        return near;
      };
      // A vertical arrival must not coincide with another edge's vertical departure.
      // Reserve through-lines first; a real card has more room to shift its ports.
      for (const h of hops) if (!h.a.vertex) occupied.set(Math.round(h.a.x), h);
      for (const h of hops) if (!h.b.vertex) h.b.x = reserve(h.b.x, h, 4);
      const port = (h: GraphHop, s: GraphSlot, neighbors: GraphSlot[], other: GraphSlot) => {
        if (!s.vertex) return Math.round(s.x);
        const pitch = Math.min(10, s.width / (neighbors.length + 1));
        const x = s.x + (neighbors.indexOf(other) - (neighbors.length - 1) / 2) * pitch;
        return reserve(x, h, Math.min(12, s.width / 2 - Math.abs(x - s.x) - 2));
      };
      for (const s of ranks[rank]) s.down.sort((a, b) => a.x - b.x);
      for (const s of ranks[rank + 1] || []) s.up.sort((a, b) => a.x - b.x);
      for (const h of hops) {
        h.start = port(h, h.a, h.a.down, h.b);
        h.end = port(h, h.b, h.b.up, h.a);
      }
      const spans = hops.filter(h => h.start !== h.end)
        .sort((a, b) => Math.min(a.start, a.end) - Math.min(b.start, b.end));
      for (const h of spans) {
        const left = Math.min(h.start, h.end);
        let i = tracks.findIndex(right => right + 5 < left);
        if (i < 0) i = tracks.length;
        h.track = i;
        tracks[i] = Math.max(h.start, h.end);
      }
      tops.push(tops[rank] + heights[rank] + 30 + tracks.length * 8);
    }
    let height = 0;
    for (const [v, card] of cards) {
      const s = slots.get(v)!;
      card.style.left = `${Math.round(s.x - s.width / 2)}px`;
      card.style.top = `${tops[s.rank]}px`;
      if (visible.has(v)) height = Math.max(height, tops[s.rank] + s.height);
    }
    stage.style.width = `${width}px`; stage.style.height = `${height}px`;
    svg.setAttribute('width', String(width)); svg.setAttribute('height', String(height));
    const color = doc.defaultView!.getComputedStyle(el).getPropertyValue('--oc-line-color').trim() || '#ac4444';
    for (const { from, to, hops } of paths) {
      const shown = visible.has(from) && visible.has(to) && !from.collapsed;
      for (const h of hops) h.shown = shown;
    }
    const trackY = (h: GraphHop) => tops[h.a.rank] + heights[h.a.rank] + 16 + h.track * 8;
    for (const { path, hops } of paths) {
      if (!hops[0].shown) { path.removeAttribute('d'); continue; }
      const first = hops[0];
      let d = `M ${first.start} ${tops[first.a.rank] + first.a.height}`;
      for (const h of hops) {
        const y = trackY(h), sign = Math.sign(h.end - h.start);
        d += ` V ${y}`;
        if (sign) {
          const cuts = new Set<number>();
          for (const other of gaps[h.a.rank]) {
            if (other === h || !other.shown) continue;
            const otherY = trackY(other);
            const x = y < otherY ? other.start : other.end;
            if ((x - h.start) * sign > 4 && (h.end - x) * sign > 4) cuts.add(x);
          }
          // Interrupt the horizontal stroke at a crossing; never imply a junction.
          let last = h.start;
          for (const x of [...cuts].sort((a, b) => sign * (a - b))) {
            if ((x - last) * sign > 3) d += ` H ${x - sign * 3}`;
            d += ` M ${x + sign * 3} ${y}`;
            last = x + sign * 3;
          }
          d += ` H ${h.end}`;
        }
        d += ` V ${tops[h.b.rank]}`;
      }
      path.setAttribute('d', d);
      path.setAttribute('stroke', color);
      path.setAttribute('fill', 'none');
    }
  };
  graph.refresh = () => {
    visible.clear();
    for (const v of graph.order) {
      if (!v.parents.size && chart.options.visibleLevel !== 0) visible.add(v);
      const shown = visible.has(v);
      cards.get(v)!.classList.toggle('hidden', !shown);
      if (shown) {
        if (!v.collapsed) for (const child of v.children.keys()) visible.add(child);
      }
      const button = toggles.get(v);
      if (button) {
        button.textContent = v.collapsed ? '+' : '−';
        button.setAttribute('aria-expanded', String(!v.collapsed));
        button.setAttribute('aria-label', `${v.collapsed ? 'Expand' : 'Collapse'} reports: ${v.data[chart.options.nodeTitle] ?? v.data[chart.options.nodeId]}`);
      }
    }
    highlight(active && visible.has(active) ? active : undefined);
    draw();
    chart.scheduleMinimapUpdate(true);
  };
  chart.listeners.signal.addEventListener('abort', () => { svg.replaceChildren(); graph.refresh = undefined; }, { once: true });
  draw(); // Measure even the cards that start collapsed.
  graph.refresh();
  const Resize = doc.defaultView!.ResizeObserver;
  if (Resize) {
    const observer = new Resize(draw);
    observer.observe(el);
    cards.forEach(card => observer.observe(card));
    chart.listeners.signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }
}

export { makeGraph, requireTree, renderGraph, setGraphCollapsed };
