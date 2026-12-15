import { useState } from 'react';
import { OrgChart, type EdgeType } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import roster from './roster.json';

const graph = {
  nodes: roster.map(({ id, name }) => ({ id, name })),
  edges: roster.flatMap(r => [
    ...(r.parent_id ? [{ from: r.parent_id, to: r.id, kind: 'regional' }] : []),
    ...(r.functional ? [{ from: r.functional, to: r.id, kind: 'functional' }] : []),
  ]),
};
const types: Record<string, EdgeType> = { regional: { label: 'Line management' }, functional: { label: 'Functional reporting', lineStyle: 'dashed' } };
export default function Example({ Chart = OrgChart } = {}) {
  const [mode, setMode] = useState('region');
  const parents = graph.edges.filter(e => e.to === 'shanghai' && (mode !== 'region' || e.kind === 'regional'));
  return <>
    <label>Reporting view <select id="reporting-view" value={mode} onChange={e => setMode(e.target.value)}>
      <option value="region">Regional hierarchy</option><option value="both">Dual reporting</option></select></label>
    <Chart data={mode === 'region' ? roster : graph} edgeTypes={types} />
    <output id="shanghai-parents">Shanghai R&amp;D reports to: {parents.map(e => roster.find(r => r.id === e.from)?.name).join(' and ')}.</output>
  </>;
}
