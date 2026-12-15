import { useRef, useState } from 'react';
import { OrgChart, type ChartHandle, type SiblingPosition } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const data = { id: 'director', name: 'Director', children: [
  { id: 'platform', name: 'Platform' }, { id: 'design', name: 'Design' }, { id: 'ops', name: 'Operations' },
] };
export default function Example({ Chart = OrgChart } = {}) {
  const chart = useRef<ChartHandle>(null), next = useRef(1);
  const [names, setNames] = useState(data.children.map(n => n.name));
  function insert(position: SiblingPosition) {
    const api = chart.current!, anchor = api.chart?.querySelector<HTMLElement>('#design');
    if (!anchor) return;
    const teams = Array.from({ length: 2 }, () => { const n = next.current++; return { id: `team-${n}`, name: `Team ${n}` }; });
    api.addSiblings(anchor, teams, position);
    const rows = api.getFlatDatasource();
    if (Array.isArray(rows)) setNames(rows.filter(n => n.parent_id === 'director').map(n => String(n.name)));
  }
  return <>
    {(['before', 'after'] as const).map(pos => <button key={pos} id={pos} onClick={() => insert(pos)}>Insert {pos} Design</button>)}
    <output id="result">{names.join(' → ')}</output>
    <Chart ref={chart} data={data} />
  </>;
}
