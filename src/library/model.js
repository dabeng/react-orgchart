import { flushSync } from 'react-dom';
import { fromRows } from './flat.ts';
import { makeGraph, requireTree, renderGraph } from './graph.ts';
import { minimapMethods, viewportMethods, datasourceMethods, visibilityMethods, dragDropMethods, exportMethods,
  getState, setState, mergeChartOptions, findDataLocation, cloneDatasource, prepareNodeData, createTriggeredEvent, dropIntent } from './browser.js';

const defaults = {
  nodeId: 'id', nodeTitle: 'name', direction: 't2b', visibleLevel: 999, zoomoutLimit: 0.5, zoominLimit: 7,
  chartClass: '', exportScale: 2, exportFileextension: 'png', exportButtonName: 'Export', exportFilename: 'OrgChart',
  pan: false, zoom: false, minimap: false, draggable: false, toggleSiblingsResp: false, exportButton: false,
  icons: { theme: 'oci', parentNode: 'oci-menu', expandToUp: 'oci-chevron-up', collapseToDown: 'oci-chevron-down',
    collapseToLeft: 'oci-chevron-left', expandToRight: 'oci-chevron-right', backToCompact: 'oci-corner-top-left',
    backToLoose: 'oci-corner-bottom-right', collapsed: 'oci-plus-square', expanded: 'oci-minus-square', spinner: 'oci-spinner' }
};
const liveOptions = new Set(['pan', 'zoom', 'minimap', 'zoomoutLimit', 'zoominLimit', 'exportScale', 'exportFilename', 'exportFileextension']);

function normalize(data, id) {
  if (data?.tagName === 'UL') return datasourceMethods.buildJsonDS.call(datasourceMethods, data.firstElementChild);
  if (Array.isArray(data) && !Array.isArray(data[0])) return fromRows(data, id) ?? {};
  return cloneDatasource(data);
}

function append(parent, children, family) {
  (parent.children ??= []).push(...(family ? children.map(member => Array.isArray(member) ? member : [member]) : children));
}

function detach(location) {
  location.list.splice(location.index, 1);
  if (!location.list.length && location.outerList) location.outerList.splice(location.outerIndex, 1);
  if (!location.parent?.children?.length && location.parent) delete location.parent.children;
}

export class ChartModel {
  chart = null;
  chartContainer = null;
  nodeIndex = new WeakMap();
  keys = new WeakMap();
  cardUpdates = new WeakMap();
  nextKey = 0;
  generation = 0;
  active = true;
  version = 0;
  subscriptions = new Set();
  subscribe = listener => { this.subscriptions.add(listener); return () => this.subscriptions.delete(listener); };
  snapshot = () => this.version;

  constructor(options) {
    this.options = mergeChartOptions(defaults, options);
    this.graph = makeGraph(options.data, this.options);
    this.datasource = this.graph?.data ?? normalize(options.data, this.options.nodeId);
    this.prepare();
  }

  prepare() {
    const options = this.options;
    options.data = this.datasource;
    if (this.graph) return;
    prepareNodeData(this.datasource, true);
    const visit = (node, parent, level) => {
      node.level = level;
      if (parent) {
        node.parentId = parent[options.nodeId];
        if (parent.vertical || parent.hybrid) node.vertical = true;
        else if (parent.compact) node[node.children?.length ? 'compact' : 'associatedCompact'] = true;
      }
      if ((options.compact === true && node.children?.length) || (typeof options.compact === 'function' && options.compact(node))) node.compact = true;
      if (!this.keys.has(node)) this.keys.set(node, ++this.nextKey);
      node.children?.flat().forEach(child => visit(child, node, level + 1));
    };
    [this.datasource].flat(2).forEach(root => visit(root, null, 1));
    if (this.chart) setState(this.chart, 'datasource', this.datasource);
  }

  publish(sync = true) {
    this.version++;
    const notify = () => this.subscriptions.forEach(listener => listener());
    if (sync && this.subscriptions.size) flushSync(notify); else notify();
    this.scheduleMinimapUpdate(true);
  }

  edit() {
    const active = this.chart?.ownerDocument.activeElement;
    const focused = this.source(active?.closest('.node'));
    const selected = Array.from(this.chart?.querySelectorAll('.node.focused, .node.selected, .node.looseMode') ?? [], node => ({
      source: this.source(node), classes: ['focused', 'selected', 'looseMode'].filter(name => node.classList.contains(name))
    }));
    this.prepare();
    this.publish();
    for (const entry of selected) this.nodeIndex.get(entry.source)?.classList.add(...entry.classes);
    if (focused && !active.isConnected) this.nodeIndex.get(focused)?.focus({ preventScroll: true });
    this.chart?.dispatchEvent(createTriggeredEvent('change.orgchart'));
  }
  configure(overrides = {}, rebuild = false, sync = true) {
    overrides = Object.fromEntries(Object.entries(overrides).map(([key, value]) => [key, value === undefined ? defaults[key] : value]));
    const options = mergeChartOptions(defaults, this.options, overrides);
    const reset = rebuild || Object.keys(overrides).some(key => !liveOptions.has(key));
    if (reset) {
      // Validate before replacing a live chart, including when changing a graph-only option.
      const source = 'data' in overrides ? overrides.data : this.datasource;
      const graph = makeGraph(source, options);
      this.datasource = graph?.data ?? ('data' in overrides || this.graph ? normalize(source, options.nodeId) : source);
      this.graph = graph;
    }
    this.options = options;
    if (reset) {
      this.generation++;
      this.active = true;
      this.prepare();
    } else if (this.chart) {
      setState(this.chart, 'options', options);
      if ('pan' in overrides) options.pan ? this.bindPan() : this.unbindPan();
      if ('zoom' in overrides) options.zoom ? this.bindZoom() : this.unbindZoom();
      if ('minimap' in overrides) options.minimap ? this.attachMinimap() : this.detachMinimap();
    }
    this.publish(sync);
    return this;
  }
  init(options) { return this.configure(options, true); }
  setOptions(name, value) { return this.configure(typeof name === 'string' ? { [name]: value } : name); }
  destroy() {
    this.active = false;
    this.graph = undefined;
    this.publish();
    return this;
  }
  source(node) { return node && this.chart?.contains(node) ? getState(node, 'sourceData') : null; }
  updateNode(id, patch) {
    if (Object.prototype.toString.call(patch) !== '[object Object]') throw new TypeError('updateNode requires a patch object');
    if (!(typeof id === 'string' && id.length) && !Number.isFinite(id)) throw new TypeError('Invalid node ID');
    if (!this.chart) return null;
    const reserved = [this.options.nodeId, 'id', 'children', 'parent_id', 'parentId', 'family_id', 'level', 'relationship',
      'className', 'collapsed', 'compact', 'hybrid', 'vertical', 'associatedCompact', 'outsider', '__proto__', 'constructor', 'prototype'];
    const keys = Object.keys(patch);
    for (const key of keys) if (reserved.includes(key)) throw new TypeError(`updateNode cannot change "${key}"`);
    const matches = el => el?.id === String(id) && this.chart.contains(el) && this.nodeIndex.get(this.source(el)) === el;
    let node = this.chart.ownerDocument.getElementById(String(id));
    if (!matches(node)) node = Array.from(this.chart.querySelectorAll('.node[id]')).find(matches);
    if (!node || !keys.length) return node ?? null;
    const data = this.source(node);
    Object.assign(data, patch);
    flushSync(() => this.cardUpdates.get(data)?.());
    this.graph?.refresh?.();
    this.scheduleMinimapUpdate(true);
    node.dispatchEvent(createTriggeredEvent('update.orgchart', { node, data }));
    return node;
  }
  addChildren(node, children) {
    requireTree(this);
    const parent = this.source(node);
    if (!parent) return;
    append(parent, cloneDatasource(children), Array.isArray(this.datasource) || Array.isArray(parent.children?.[0]));
    this.edit();
  }
  addDescendants(children, node) { this.addChildren(node, children); }
  addParent(node, data) {
    requireTree(this);
    const current = this.source(node);
    if (!current) return;
    const parent = { ...data, children: Array.isArray(this.datasource) ? [[current]] : [current] };
    const location = findDataLocation(this.datasource, current);
    if (location.list) location.list[location.index] = parent; else this.datasource = parent;
    this.edit();
  }
  addSiblings(node, data, position) {
    requireTree(this);
    const current = this.source(node);
    if (position !== undefined) {
      if (!['before', 'after'].includes(position) || !Array.isArray(data)) throw new TypeError('Expected sibling nodes and a before/after position');
      const loc = current && findDataLocation(this.datasource, current);
      if (!loc?.list || this.nodeIndex.get(current) !== node) throw new RangeError('Positioned insertion requires a sibling list in this chart');
      if (!loc.outerList && data.some(Array.isArray)) throw new TypeError('Expected an array of sibling nodes');
      if (!data.length) return;
      const records = cloneDatasource(data);
      const peers = loc.outerList ?? loc.list;
      peers.splice((loc.outerList ? loc.outerIndex : loc.index) + Number(position === 'after'), 0,
        ...(loc.outerList ? records.map(record => Array.isArray(record) ? record : [record]) : records));
      this.edit();
      return;
    }
    if (!current) return;
    const parent = this.getParent(node);
    if (parent) {
      const siblings = Array.isArray(data) ? data : data.children ?? [];
      const parentData = this.source(parent);
      if (parentData.children.length === 1 && !Array.isArray(this.datasource) && !this.chart.querySelector('.node.compact')) {
        const children = cloneDatasource(siblings);
        children.splice(Math.floor((children.length + 1) / 2), 0, current);
        parentData.children = children;
        this.edit();
        return;
      }
      return this.addChildren(parent, siblings);
    }
    const copy = cloneDatasource(data);
    if (Array.isArray(this.datasource) && Array.isArray(copy)) this.datasource.push(...copy.map(member => Array.isArray(member) ? member : [member]));
    else if (!Array.isArray(copy)) {
      const children = copy.children ??= [];
      children.splice(Math.floor((children.length + 1) / 2), 0, current);
      this.datasource = copy;
    } else return;
    this.edit();
  }
  addAncestors(data, parentId) {
    requireTree(this);
    const ancestors = cloneDatasource(data);
    const find = node => String(node[this.options.nodeId]) === String(parentId) ? node : node.children?.flat().map(find).find(Boolean);
    const target = find(ancestors);
    if (!target) return;
    append(target, Array.isArray(this.datasource) ? this.datasource : [this.datasource], false);
    this.datasource = ancestors;
    this.edit();
  }
  removeNodes(node) {
    requireTree(this);
    const current = this.source(node);
    if (!current) return;
    const location = findDataLocation(this.datasource, current);
    if (!location.list) {
      const host = this.chartContainer;
      this.destroy();
      host?.dispatchEvent(createTriggeredEvent('change.orgchart'));
      return;
    }
    detach(location);
    this.edit();
  }
  moveNode(node, newParent) {
    requireTree(this);
    const current = this.source(node);
    const target = this.source(newParent);
    const location = current && findDataLocation(this.datasource, current);
    if (!location?.list || !target || current === target || findDataLocation(current, target)
      || this.getParent(node) === newParent) return false;
    if (this.options.dropCriteria && !this.options.dropCriteria(node, this.getParent(node), newParent)) return false;
    detach(location);
    append(target, [current], Array.isArray(this.datasource));
    this.edit();
    return true;
  }
  expandToDepth(depth) {
    if (!Number.isInteger(depth) || depth < 0) throw new RangeError('Depth must be a nonnegative integer');
    if (this.graph) {
      this.options.visibleLevel = depth;
      for (const vertex of this.graph.order) vertex.collapsed = vertex.rank + 1 >= depth;
      this.graph.refresh?.();
      return;
    }
    const level = depth;
    const expand = data => {
      if (Array.isArray(data)) return data.forEach(expand);
      if (data.children) { data.collapsed = data.level >= level; data.children.forEach(expand); }
    };
    expand(this.datasource);
    this.init({ visibleLevel: level });
    for (const node of this.chart?.querySelectorAll('.node.compact') ?? []) {
      node.classList.toggle('looseMode', this.source(node).level < level);
    }
  }
  dropHandler(eventData) {
    const { dropZone } = eventData;
    const originalEvent = eventData.originalEvent ?? eventData;
    const draggedNode = getState(this.chart, 'dragged');
    const current = this.source(draggedNode);
    if (!current) { this.chart.dispatchEvent(createTriggeredEvent('otherdropped.orgchart', { draggedItem: draggedNode, dropZone })); return; }
    if (!dropZone?.classList.contains('allowedDrop')) return;
    const target = this.source(dropZone);
    const location = findDataLocation(this.datasource, current);
    if (!target || !location?.list || findDataLocation(current, target)) return;
    const intent = this.options.sortableSiblings && dropIntent(this, dropZone, originalEvent ?? {});
    if (this.options.sortableSiblings && !intent) return;
    const position = intent?.position;
    const event = createTriggeredEvent('nodedrop.orgchart', { draggedNode, dragZone: this.getParent(draggedNode), dropZone, ...(position && { position }) });
    event.delegateTarget = this.chart;
    if (!this.chart.dispatchEvent(event)) return;
    originalEvent.preventDefault?.();
    if (intent) this.dragendHandler();
    if (position) {
      const to = findDataLocation(this.datasource, target);
      const peers = location.outerList ?? location.list;
      if (peers !== (to?.outerList ?? to?.list)) return;
      const i = location.outerList ? location.outerIndex : location.index;
      const j = (to.outerList ? to.outerIndex : to.index) + Number(position === 'after');
      const dest = j - Number(i < j);
      if (i !== dest) {
        peers.splice(dest, 0, peers.splice(i, 1)[0]);
        this.edit();
      }
      return;
    }
    detach(location);
    append(target, [current], Array.isArray(this.datasource));
    this.edit();
  }
  triggerShowEvent(node, relation) { node.dispatchEvent(createTriggeredEvent(`show-${relation}.orgchart`)); }
  triggerHideEvent(node, relation) { node.dispatchEvent(createTriggeredEvent(`hide-${relation}.orgchart`)); }

  mount(chart) {
    this.chart = chart;
    this.chartContainer = chart.parentElement;
    this.listeners = new chart.ownerDocument.defaultView.AbortController();
    setState(chart, 'options', this.options);
    setState(chart, 'datasource', this.datasource);
    setState(chart, 'dragDropBound', false);
    if (this.graph) renderGraph(this, chart, this.graph);
    else {
      this.bindNodeEvents(chart);
      if (this.options.draggable || this.options.sortableSiblings) this.bindDragDrop(chart);
    }
    if (this.options.pan) this.bindPan();
    if (this.options.zoom) this.bindZoom();
    if (this.options.minimap) this.attachMinimap();
    const { signal } = this.listeners;
    // Theme changes affect SVG presentation attributes (used by image export) and minimap swatches.
    const observer = new chart.ownerDocument.defaultView.MutationObserver(() => {
      this.graph?.refresh?.();
      this.scheduleMinimapUpdate(true);
    });
    for (let ancestor = chart.parentElement; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['data-oc-theme'] });
    }
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    queueMicrotask(() => {
      if (signal.aborted) return;
      this.options.initCompleted?.(chart);
      chart.dispatchEvent(createTriggeredEvent('init.orgchart'));
    });
    return () => {
      this.listeners.abort();
      getState(chart, 'pendingTransitions')?.forEach(cancel => cancel());
      this.detachMinimap();
      this.panEndHandler({ chart });
      this.unbindPan();
      this.unbindZoom();
      this.destroyDragImage();
      if (this.exportState) this.exportState.active = false;
      this.exportMaskElement?.remove();
      this.downloadAnchorElement?.remove();
      this.chartContainer.classList.remove('canvasContainer');
      this.chart = null;
    };
  }
}
Object.assign(ChartModel.prototype, minimapMethods, viewportMethods, datasourceMethods, visibilityMethods, dragDropMethods, exportMethods);