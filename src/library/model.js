import { flushSync } from 'react-dom';
import { fromRows } from './flat.ts';
import { minimapMethods, viewportMethods, datasourceMethods, visibilityMethods, dragDropMethods, exportMethods,
  getState, setState, mergeChartOptions, findDataLocation, cloneDatasource, prepareNodeData, createTriggeredEvent } from './browser.js';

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
  nextKey = 0;
  generation = 0;
  active = true;
  version = 0;
  subscriptions = new Set();
  subscribe = listener => { this.subscriptions.add(listener); return () => this.subscriptions.delete(listener); };
  snapshot = () => this.version;

  constructor(options) {
    this.options = mergeChartOptions(defaults, options);
    this.datasource = normalize(options.data, this.options.nodeId);
    this.prepare();
  }

  prepare() {
    const options = this.options;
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
    options.data = this.datasource;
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
    if ('data' in overrides) this.datasource = normalize(overrides.data, options.nodeId);
    this.options = options;
    if (rebuild || Object.keys(overrides).some(key => !liveOptions.has(key))) {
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
  destroy() { this.active = false; this.publish(); return this; }
  source(node) { return node && this.chart?.contains(node) ? getState(node, 'sourceData') : null; }
  addChildren(node, children) {
    const parent = this.source(node);
    if (!parent) return;
    append(parent, cloneDatasource(children), Array.isArray(this.datasource) || Array.isArray(parent.children?.[0]));
    this.edit();
  }
  addDescendants(children, node) { this.addChildren(node, children); }
  addParent(node, data) {
    const current = this.source(node);
    if (!current) return;
    const parent = { ...data, children: Array.isArray(this.datasource) ? [[current]] : [current] };
    const location = findDataLocation(this.datasource, current);
    if (location.list) location.list[location.index] = parent; else this.datasource = parent;
    this.edit();
  }
  addSiblings(node, data) {
    const current = this.source(node);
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
    const ancestors = cloneDatasource(data);
    const find = node => String(node[this.options.nodeId]) === String(parentId) ? node : node.children?.flat().map(find).find(Boolean);
    const target = find(ancestors);
    if (!target) return;
    append(target, Array.isArray(this.datasource) ? this.datasource : [this.datasource], false);
    this.datasource = ancestors;
    this.edit();
  }
  removeNodes(node) {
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
  dropHandler({ dropZone, originalEvent }) {
    const draggedNode = getState(this.chart, 'dragged');
    const current = this.source(draggedNode);
    if (!current) { this.chart.dispatchEvent(createTriggeredEvent('otherdropped.orgchart', { draggedItem: draggedNode, dropZone })); return; }
    if (!dropZone?.classList.contains('allowedDrop')) return;
    const target = this.source(dropZone);
    const location = findDataLocation(this.datasource, current);
    if (!target || !location?.list || findDataLocation(current, target)) return;
    const event = createTriggeredEvent('nodedrop.orgchart', { draggedNode, dragZone: this.getParent(draggedNode), dropZone });
    event.delegateTarget = this.chart;
    if (!this.chart.dispatchEvent(event)) return;
    originalEvent?.preventDefault();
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
    this.bindNodeEvents(chart);
    if (this.options.draggable) this.bindDragDrop(chart);
    if (this.options.pan) this.bindPan();
    if (this.options.zoom) this.bindZoom();
    if (this.options.minimap) this.attachMinimap();
    const { signal } = this.listeners;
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