import { createRef } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import OrgChart from '../../src/library';

afterEach(cleanup);
const fields = ['icons', 'nodeTitle', 'nodeId', 'toggleSiblingsResp', 'visibleLevel', 'chartClass', 'exportButton',
  'exportButtonName', 'exportFilename', 'exportFileextension', 'exportScale', 'draggable', 'direction', 'pan', 'minimap', 'zoom',
  'zoominLimit', 'zoomoutLimit', 'data', 'nodeContent', 'nodeTemplate', 'createNode', 'dropCriteria', 'initCompleted', 'compact', 'verticalLevel'];

function switches(profile) {
  return Object.fromEntries(fields.map((field, index) => {
    let bits = profile & (32 + index);
    let enabled = false;
    while (bits) { enabled = !enabled; bits &= bits - 1; }
    return [field, enabled];
  }));
}

function fixture(format, extra) {
  const rows = ['root', 'team', 'lead', ...(extra ? ['design'] : [])].map((id, index) => ({
    id, key: 'key-' + id, name: id, label: id.toUpperCase(), parent_id: index === 0 ? null : index === 2 ? 'team' : 'root'
  }));
  if (format === 'ul') {
    const list = document.createElement('ul');
    const items = new Map();
    for (const row of rows) {
      const item = document.createElement('li');
      Object.assign(item.dataset, row);
      item.textContent = row.name;
      const parent = items.get(row.parent_id);
      const layer = parent ? parent.querySelector('ul') ?? parent.appendChild(document.createElement('ul')) : list;
      layer.append(item);
      items.set(row.id, item);
    }
    return { data: list, rows };
  }
  const family = format === 'family';
  const build = row => {
    const children = rows.filter(child => child.parent_id === row.id).map(build);
    return { ...row, ...(children.length && { children: family ? children.map(child => [child]) : children }) };
  };
  return { rows, data: format === 'flat' ? rows : family ? [[build(rows[0])]] : build(rows[0]) };
}

for (const format of ['tree', 'flat', 'ul', 'family']) {
  test.each(Array.from({ length: 64 }, (_, profile) => profile))(`${format} option profile %i`, async profile => {
    const active = switches(profile);
    const { data, rows } = fixture(format, active.data);
    const id = active.nodeId ? 'key' : 'id';
    if (format === 'flat' && active.nodeId) rows.forEach(row => { if (row.parent_id) row.parent_id = 'key-' + row.parent_id; });
    const title = active.nodeTitle ? 'label' : 'name';
    const ref = createRef();
    const ready = vi.fn();
    const view = render(<OrgChart ref={ref} data={data} nodeId={id} nodeTitle={title} nodeContent={active.nodeContent ? 'label' : undefined}
      nodeTemplate={active.nodeTemplate ? person => <div className="title">{person[title]}</div> : undefined}
      chartClass={active.chartClass ? 'directory' : ''} visibleLevel={active.visibleLevel ? 3 : 1} direction={active.direction ? 'l2r' : 't2b'}
      icons={active.icons ? { parentNode: 'profile-icon' } : undefined} verticalLevel={active.verticalLevel ? 3 : undefined}
      compact={active.compact ? person => !!person.children?.length : false} toggleSiblingsResp={active.toggleSiblingsResp}
      draggable={active.draggable} dropCriteria={active.dropCriteria ? (_, __, target) => target.id === 'team' : undefined}
      pan={active.pan} minimap={active.minimap} zoom={active.zoom} zoominLimit={active.zoominLimit ? 2 : 7} zoomoutLimit={active.zoomoutLimit ? 0.6 : 0.5}
      exportButton={active.exportButton} exportButtonName={active.exportButtonName ? 'Save' : 'Export'} exportFilename={active.exportFilename ? 'team' : 'OrgChart'}
      exportFileextension={active.exportFileextension ? 'pdf' : 'png'} exportScale={active.exportScale ? 3 : 2}
      createNode={active.createNode ? element => { element.dataset.custom = 'yes'; } : undefined} initCompleted={active.initCompleted ? ready : undefined} />);
    await Promise.resolve();
    const api = ref.current;
    expect(api.chart.querySelectorAll('.node')).toHaveLength(rows.length);
    expect(api.chart.classList.contains('l2r')).toBe(active.direction);
    expect(!!view.container.querySelector('.orgchart-minimap')).toBe(active.minimap);
    expect(!!view.container.querySelector('.oc-export-btn')).toBe(active.exportButton);
    expect(ready).toHaveBeenCalledTimes(Number(active.initCompleted));
    const exported = api.getFlatDatasource();
    for (const row of rows) {
      const node = api.chart.querySelector('#' + row[id]);
      const parent = row.parent_id == null ? null : (format === 'flat' || !active.nodeId ? row.parent_id : 'key-' + row.parent_id);
      expect(api.getParent(node)?.id ?? null).toBe(parent);
      expect(exported.find(record => record[id] === row[id]).parent_id).toBe(parent);
      expect(node.querySelector(':scope > .title').textContent).toBe(row[title]);
      expect(node.draggable).toBe(active.draggable);
      expect(node.dataset.custom === 'yes').toBe(active.createNode);
    }
  });
}