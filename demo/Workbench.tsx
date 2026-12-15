import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, Code, Download, Expand, Focus, Minus, RefreshCw, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import { demos } from './catalog';
import type { DataTab, DemoState } from './useDemo';
import type { NodeData } from '../src/library';
export { useDemo, type Options } from './useDemo';

export const Page = createContext({ info: demos[0], reload: () => {} });
const tabs: Record<DataTab, string> = { hierarchy: 'Hierarchy', flat: 'Flat records', path: 'Reporting path', relations: 'Relation state', source: 'Datasource' };
const directions = [['t2b', ArrowDown, 'Top to bottom'], ['b2t', ArrowUp, 'Bottom to top'], ['l2r', ArrowRight, 'Left to right'], ['r2l', ArrowLeft, 'Right to left']] as const;
function Tool({ label, children, onClick, disabled = false, active }: {
  label: string; children: ReactNode; onClick: () => unknown; disabled?: boolean; active?: boolean;
}) {
  return <button type="button" className={'icon-button' + (active ? ' active' : '')} title={label} aria-label={label}
    aria-pressed={active} disabled={disabled} onClick={onClick}>{children}</button>;
}

function Toolbar({ demo: d, actions }: { demo: DemoState; actions?: ReactNode }) {
  const { reload } = useContext(Page);
  const [depthInput, setDepth] = useState(String(typeof d.options.visibleLevel === 'number' ? d.options.visibleLevel : 2));
  const depth = Number(depthInput);
  const api = d.chart.current;
  const surface = api?.chart;
  const layout = d.options.compact ? 'compact' : d.options.verticalLevel ? 'vertical' : 'horizontal';
  const format = d.options.exportFileextension ?? 'png';
  return <>
    <div className="toolbar" role="group" aria-label="Chart toolbar">
      <div className="direction-control" role="group" aria-label="Direction">{directions.map(([direction, Icon, label]) =>
        <Tool key={direction} label={label} disabled={!!d.graph} active={(d.options.direction ?? 't2b') === direction} onClick={() => d.setOverrides(o => ({ ...o, direction }))}><Icon size={17} /></Tool>)}</div>
      <select aria-label="Layout" disabled={!!d.graph} value={layout} onChange={event => {
        const mode = event.target.value;
        d.setOverrides(o => ({ ...o, verticalLevel: mode === 'vertical' ? d.options.verticalLevel || 2 : undefined, compact: mode === 'compact' }));
      }}><option value="horizontal">Hierarchy</option><option value="vertical">Vertical</option><option value="compact">Compact</option></select>
      <span className="toolbar-separator" />
      <Tool label="Zoom out" onClick={() => surface && api.setChartScale(surface, 0.8)}><ZoomOut size={18} /></Tool>
      <Tool label="Zoom in" onClick={() => surface && api.setChartScale(surface, 1.2)}><ZoomIn size={18} /></Tool>
      <Tool label="Reset view" onClick={() => {
        if (surface) { surface.style.removeProperty('transform'); api.chartContainer?.scrollTo(0, 0); api.updateMinimap(); }
      }}><Focus size={18} /></Tool>
      <Tool label="Expand all" onClick={() => api?.expandToDepth(999)}><Expand size={18} /></Tool>
      <Tool label="Collapse all" onClick={() => api?.expandToDepth(1)}><Minus size={18} /></Tool><span className="toolbar-spacer" />
      <Tool label="View source" onClick={() => document.getElementById('source-panel')?.scrollIntoView()}><Code size={18} /></Tool>
      <select aria-label="Export format" value={format} onChange={event => d.setOverrides(o => ({ ...o, exportFileextension: event.target.value as 'pdf' | 'png' }))}>
        <option value="png">PNG</option><option value="pdf">PDF</option>
      </select>
      <button className="command-button" disabled={!d.rows.length} onClick={() => d.run(() => api?.export(d.options.exportFilename ?? 'OrgChart', format))}><Download size={16} />Export</button>
    </div>
    <div className="settings-row">{actions}
      {([['pan', 'Pan'], ['zoom', 'Zoom'], ['minimap', 'Minimap'], ['draggable', 'Drag and drop']] as const).map(([field, label]) =>
        <label key={field}><input type="checkbox" disabled={!!d.graph && field === 'draggable'} checked={!!d.options[field]} onChange={e => {
          const checked = e.target.checked; d.setOverrides(o => ({ ...o, [field]: checked }));
        }} />{label}</label>)}
      <label className="depth-control">Depth<input type="number" aria-label="Expansion depth" min={0} max={999}
        value={depthInput} onChange={e => setDepth(e.target.value)} /></label>
      <Tool label="Apply depth" disabled={!depthInput || !Number.isInteger(depth) || depth < 0 || depth > 999} onClick={() => api?.expandToDepth(depth)}><Check size={15} /></Tool>
      {!d.graph && <label className="filter-field"><Search size={14} /><input type="search" aria-label="Filter nodes" placeholder="Filter nodes" value={d.filter} onChange={e => d.setFilter(e.target.value)} /></label>}
      {d.filter && <Tool label="Clear filter" onClick={() => d.setFilter('')}><X size={14} /></Tool>}
      <Tool label="Reload data" onClick={reload}><RefreshCw size={16} /></Tool>
    </div>
  </>;
}

function NodeEditor({ demo: d, batch }: { demo: DemoState; batch?: boolean }) {
  const initial = () => [{ name: 'New colleague', title: 'Engineer' }];
  const [drafts, setDrafts] = useState(initial);
  const [target, setTarget] = useState('');
  const sequence = useRef(0);
  const valid = drafts.filter(draft => draft.name.trim());
  const api = d.chart.current;
  const selected = d.selectedNode;
  const label = d.options.nodeTitle ?? 'name';
  const add = (relation: 'children' | 'parent' | 'siblings') => d.run(() => {
    if (!selected || !api) return;
    const records: NodeData[] = valid.map(draft => {
      let id: string;
      do { id = `new-${++sequence.current}`; } while (d.lookup(id));
      return { [d.key]: id, [label]: draft.name.trim(), [d.options.nodeContent ?? 'title']: draft.title.trim() };
    });
    if (relation === 'parent') api.addParent(selected, records[0]);
    else if (relation === 'siblings') api.addSiblings(selected, records);
    else api.addChildren(selected, records);
  });
  return <section className="edit-section" aria-label="Edit nodes">
    <header><strong>{String(d.selected?.[label] ?? 'No node selected')}</strong>
      {d.selected && <span>ID {d.selectedId}</span>}
      <Tool label="Center node" disabled={!selected} onClick={() => selected && d.center(selected)}>◎</Tool></header>
    <div className="edit-fields">
      {drafts.map((draft, index) => <div key={index} className="node-draft">
        {(['name', 'title'] as const).map(field => <label key={field}>{field === 'name' ? 'Name' : 'Title'}
          <input aria-label={`New node ${field}${index ? ' ' + (index + 1) : ''}`} value={draft[field]}
            onChange={e => setDrafts(drafts.map((v, i) => i === index ? { ...v, [field]: e.target.value } : v))} /></label>)}
        {index > 0 && <Tool label={`Remove node row ${index + 1}`} onClick={() => setDrafts(drafts.filter((_, i) => i !== index))}>×</Tool>}
      </div>)}
      {batch && <><button onClick={() => setDrafts([...drafts, { name: '', title: '' }])}>Add node row</button>
        <Tool label="Reset node fields" onClick={() => setDrafts(initial())}>↻</Tool></>}
      <button disabled={!selected || !valid.length} onClick={() => add('children')}>{valid.length > 1 ? 'Add children' : 'Add child'}</button>
      <button disabled={!selected || !valid.length || (!api?.getParent(selected) && !Array.isArray(d.hierarchy))} onClick={() => add('siblings')}>{valid.length > 1 ? 'Add siblings' : 'Add sibling'}</button>
      <button disabled={!selected || valid.length !== 1} onClick={() => add('parent')}>Add parent</button>
      <Tool label="Remove selected branch" disabled={!selected} onClick={() => {
        if (selected) { api?.removeNodes(selected); d.select(''); }
      }}>×</Tool>
      <label>Move to<select aria-label="Move target" value={target} onChange={e => setTarget(e.target.value)}>
        <option value="">Select node</option>
        {selected && d.rows.filter(r => String(r[d.key]) !== d.selectedId).map(row =>
          <option value={String(row[d.key])} key={String(row[d.key])}>{String(row[label] ?? row[d.key])}</option>)}
      </select></label>
      <Tool label="Move node" disabled={!selected || !target} onClick={() => d.run(() => {
        const owner = d.lookup(target);
        if (!selected || !owner || !api?.moveNode(selected, owner)) throw new Error('This branch cannot be moved to that node.');
        setTarget('');
      })}>→</Tool>
    </div>
  </section>;
}

function Inspector({ demo: d }: { demo: DemoState }) {
  const value = d.tab === 'flat' ? d.rows : d.tab === 'path' ? d.path : d.tab === 'relations' ? d.relations : d.graph ?? d.hierarchy;
  const json = useMemo(() => JSON.stringify(value, null, 2), [value]);
  return <section className="inspector" ref={d.inspector} aria-label="Data inspector">
    <header><div className="inspector-tabs" role="tablist" aria-label="Data views">{Object.entries(tabs).filter(([key]) => !d.graph || !['flat','path'].includes(key)).map(([key, text]) =>
      <button key={key} role="tab" id={`view-${key}`} aria-controls="data-output" aria-selected={key === d.tab} onClick={() => d.inspect(key as DataTab)}>{d.graph && key === 'hierarchy' ? 'Graph' : text}</button>)}</div></header>
    <div role="tabpanel" id="data-output" aria-labelledby={`view-${d.tab}`}>
      {d.tab === 'source' ? <><textarea aria-label="JSON datasource" spellCheck={false} value={d.editor} onChange={e => d.setEditor(e.target.value)} />
        <button className="command-button apply-source" onClick={d.apply}>Apply JSON</button></> : <pre tabIndex={0}>{json}</pre>}
    </div>
  </section>;
}

export function Workbench({ demo, children, actions, afterChart, batchEditing, onSelect, status }: {
  demo: DemoState; children: ReactNode; actions?: ReactNode; afterChart?: ReactNode; batchEditing?: boolean;
  onSelect?: (node: HTMLElement) => void; status?: string;
}) {
  const { info } = useContext(Page);
  const families = useMemo(() => new Set(demo.rows.map(row => row.family_id).filter(Boolean)).size, [demo.rows]);
  return <div data-demo={info.id}>
    <div className="view-heading"><div><span className="category-label">{info.category}</span><h2>{info.name}</h2><p className="demo-subtitle">{info.subtitle}</p></div>
      <div className="metrics"><span><b>{demo.rows.length.toLocaleString('en-US')}</b> nodes</span>
        {families > 0 && <span><b>{families}</b> families</span>}<span><b>{demo.elapsed}</b> ms</span></div></div>
    <Toolbar demo={demo} actions={actions} />
    {demo.error && <div className="error-banner" role="alert">{demo.error}<Tool label="Dismiss error" onClick={() => demo.setError('')}>×</Tool></div>}
    {status && <div className="loading-banner" role="status">{status}</div>}
    <div id="chart-container" ref={demo.listeners} onClick={e => {
      const el = (e.target as Element).closest<HTMLElement>('.node');
      if (el && demo.chart.current?.chart?.contains(el)) { demo.select(el.id); onSelect?.(el); }
      else if (!(e.target as Element).closest('button, .orgchart-minimap')) demo.select('');
    }} onKeyDown={e => { if (e.target instanceof HTMLElement && e.target.matches('.node') && e.key === 'Enter') e.target.click(); }}>
      {children}
    </div>
    {afterChart}
    {!demo.graph && <NodeEditor demo={demo} batch={batchEditing} />}
    <Inspector demo={demo} />
  </div>;
}
