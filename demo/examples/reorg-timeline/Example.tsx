import { useMemo, useState } from 'react';
import { OrgChart } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import assignments from './assignments.json';

const nodes = ['Board', 'Product', 'Design', 'Studio', 'Research'].map(id => ({ id, name: id }));
export default function Example({ Chart = OrgChart } = {}) {
  const [date, setDate] = useState('2025-04-01');
  const data = useMemo(() => ({ nodes, edges: assignments.filter(a => a.start <= date && (!a.end || date < a.end))
    .map(a => ({ from: a.manager, to: a.team })) }), [date]);
  return <>
    <label>Organization as of <select id="as-of" value={date} onChange={e => setDate(e.target.value)}>
      {['2025-03-31', '2025-04-01', '2025-07-01'].map(day => <option key={day}>{day}</option>)}</select></label>
    <Chart data={data} />
    <output id="managers">Studio reports to {data.edges.filter(e => e.to === 'Studio').map(e => e.from).join(' and ')}.</output>
  </>;
}
