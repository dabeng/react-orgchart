import { useRef, useState } from 'react';
import { OrgChart, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const lead = { id: 'lead', name: 'Taylor', title: 'Engineering lead', note: '', children: [{ id: 'engineer', name: 'Sam', title: 'Engineer' }] };
const data = { id: 'director', name: 'Jordan', title: 'Director', children: [lead, { id: 'operations', name: 'Morgan', title: 'Operations lead' }] };
export default function Example({ Chart = OrgChart } = {}) {
  const chart = useRef<ChartHandle>(null);
  const [json, save] = useState(JSON.stringify(data, null, 2));
  return <>
    <form id="edit-lead" onSubmit={e => {
      e.preventDefault();
      chart.current!.updateNode('lead', Object.fromEntries(new FormData(e.currentTarget)));
      save(JSON.stringify(chart.current!.getHierarchy(true), null, 2));
    }}>
      {(['name', 'title', 'note'] as const).map(field => <label key={field}>{field} <input name={field} required={field === 'name'} defaultValue={lead[field]} /></label>)}
      <button>Apply changes</button>
    </form>
    <Chart ref={chart} data={data} nodeContent="title" />
    <a id="download" href={`data:application/json;charset=utf-8,${encodeURIComponent(json)}`} download="orgchart.json">Download JSON</a>
    <pre id="saved-data">{json}</pre>
  </>;
}
