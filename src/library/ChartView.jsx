import { Fragment, useImperativeHandle, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ChartModel } from './model.js';
import { getState, setState, usesCompactLayout } from './browser.js';
import './theme.css';

const classes = (...values) => values.filter(Boolean).join(' ');

function Card({ model, data, sharedChildren, nested }) {
  const { options } = model;
  const element = useRef(null);
  const compact = !!data.children?.length && usesCompactLayout(data, options, data.level);
  const template = options.nodeTemplate?.(data, { hasChildren: Boolean(sharedChildren || data.children?.length) });
  const html = typeof template === 'string' ? template : null;
  useLayoutEffect(() => {
    const node = element.current;
    const record = { ...data };
    delete record.children;
    node.__ocNodeData = record;
    setState(node, 'nodeData', record);
    setState(node, 'sourceData', data);
    model.nodeIndex.set(data, node);
  });
  useLayoutEffect(() => {
    const node = element.current;
    if (getState(node, 'created')) return;
    if (html !== null) node.insertAdjacentHTML('afterbegin', html);
    setState(node, 'created', true);
    options.createNode?.(node, data);
  }, [model, data, options, html]);
  useLayoutEffect(() => {
    const node = element.current;
    return () => { if (model.nodeIndex.get(data) === node) model.nodeIndex.delete(data); };
  }, [model, data]);
  return <div ref={element} id={data[options.nodeId] ?? undefined} data-parent={data.parentId ?? undefined}
    className={classes('node', data.className, data.outsider && 'outsider', data.level > options.visibleLevel && 'slide-up', compact && 'compact', compact && (nested % 2 ? 'odd' : 'even'))}
    tabIndex={0} draggable={options.draggable || undefined}
    style={compact ? { gridTemplateColumns: `repeat(${Math.floor(Math.sqrt(data.children.length + 1))}, auto)` } : undefined}>
    {options.nodeTemplate ? (html === null ? template : null) : <>
      <div className="title">{(sharedChildren || !!data.children?.length) && <i className={`${options.icons.theme} ${options.icons.parentNode} parentNodeSymbol`} />}{String(data[options.nodeTitle] ?? '')}</div>
      {options.nodeContent !== undefined && <div className="content">{String(data[options.nodeContent] ?? '')}</div>}
    </>}
    {compact && !Array.isArray(data.children[0]) && data.children.map(child => <Fragment key={model.keys.get(child)}>
      <Card data={child} model={model} nested={nested + 1} /><Children data={child} model={model} />
    </Fragment>)}
  </div>;
}

function Children({ model, data }) {
  if (!data.children?.length) return null;
  const { options } = model;
  const compact = usesCompactLayout(data, options, data.level);
  const family = Array.isArray(data.children[0]);
  if (compact && !family) return null;
  const hidden = compact || data.collapsed || data.level + 1 > options.visibleLevel;
  const vertical = !data.vertical && (data.hybrid || data.level + 1 === options.verticalLevel);
  return <ul ref={list => { if (list) setState(list, 'parentData', data); }}
    className={classes('nodes', hidden && 'hidden', vertical && 'vertical', compact && family && 'compact-family')}
    style={compact ? { '--compact-columns': Math.ceil(Math.sqrt(data.children.length)) } : undefined}>
    <Groups model={model} groups={family ? data.children : data.children.map(child => [child])} />
  </ul>;
}

function Groups({ model, groups }) {
  return groups.flatMap(members => {
    const couple = members.length === 2;
    const households = couple ? [members] : members.map(member => [member]);
    return households.map((household, index) => {
      const owner = household.find(member => member.children?.length);
      const collapsed = owner && (owner.collapsed || owner.level + 1 > model.options.visibleLevel);
      return <li key={model.keys.get(household[0])} className={classes('hierarchy', members.length > 1 && 'spouse', couple && 'couple',
        members.length > 2 && !household[0].outsider && 'insider', collapsed && 'isChildrenCollapsed')}
        style={members.length > 2 ? { '--ft-width': index && index < members.length - 1 ? '100%' : '50%', '--ft-left-offset': index ? '0px' : '50%' } : undefined}>
        {household.filter(member => Object.keys(member).some(key => !['children', 'level'].includes(key))).map(member =>
          <Card key={model.keys.get(member)} model={model} data={member} sharedChildren={couple && !!owner} nested={0} />)}
        {household.map(member => <Children key={model.keys.get(member)} model={model} data={member} />)}
      </li>;
    });
  });
}

function Surface({ model }) {
  const chart = useRef(null);
  useLayoutEffect(() => model.mount(chart.current), [model]);
  const { options, datasource } = model;
  return <>
    <div ref={chart} className={classes('orgchart', options.chartClass, options.direction !== 't2b' && options.direction)}
      onClick={event => {
        if (event.target.closest('.node')) return;
        chart.current.querySelector('.node.focused')?.classList.remove('focused');
        if (chart.current.contains(document.activeElement)) document.activeElement.blur();
      }}>
      <ul className={classes('nodes', options.visibleLevel === 0 && 'hidden')}><Groups model={model} groups={Array.isArray(datasource) ? datasource : [[datasource]]} /></ul>
    </div>
  </>;
}

export function ChartView({ ref, embedded, className, style, ...options }) {
  const [model] = useState(() => new ChartModel(options));
  useSyncExternalStore(model.subscribe, model.snapshot, model.snapshot);
  useImperativeHandle(ref, () => model, [model]);
  const previous = useRef(options);
  useLayoutEffect(() => {
    const changed = {};
    for (const key of new Set([...Object.keys(previous.current), ...Object.keys(options)])) {
      if (!Object.is(previous.current[key], options[key])) changed[key] = options[key];
    }
    previous.current = options;
    if (Object.keys(changed).length) model.configure(changed, false, false);
  });
  const surface = model.active && <Surface key={model.generation} model={model} />;
  const button = model.active && model.options.exportButton && <button type="button" className="oc-export-btn" ref={element => {
    model.exportButtonElement = element;
    if (element) {
      setState(element, 'orgChart', model);
      if (embedded && embedded.nextElementSibling !== element) embedded.after(element);
    }
  }}
    onClick={() => model.export()?.catch?.(() => {})}>{model.options.exportButtonName}</button>;
  return <>{embedded ? surface : <div className={classes('oc-container', className)} style={style}>{surface}</div>}
    {button && embedded?.parentElement ? createPortal(button, embedded.parentElement) : button}</>;
}