import { useRef, useState } from 'react';
import { OrgChart, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const data = { id: 'director', name: 'Director', children: [
  { id: 'platform', name: 'Platform', children: [{ id: 'api', name: 'API' }] },
  { id: 'design', name: 'Design' }, { id: 'ops', name: 'Operations' },
] };
export default function Example({ Chart = OrgChart } = {}) {
  const chart = useRef<ChartHandle>(null);
  const [drag, setDrag] = useState(false), [order, setOrder] = useState('');
  return <>
    <label><input id="reparent" type="checkbox" checked={drag} onChange={e => setDrag(e.target.checked)} /> Allow manager changes</label>
    <button id="order" onClick={() => {
      const rows = chart.current?.getFlatDatasource();
      if (Array.isArray(rows)) setOrder(rows.map(n => n.name).join(' → '));
    }}>Show current export order</button>
    <output id="result">{order}</output>
    <Chart ref={chart} data={data} sortableSiblings draggable={drag} />
  </>;
}
