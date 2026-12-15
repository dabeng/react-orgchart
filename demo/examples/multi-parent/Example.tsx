import { useRef, useState } from 'react';
import { OrgChart, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export default function Example({ Chart = OrgChart } = {}) {
  const chart = useRef<ChartHandle>(null);
  const [json, edit] = useState(JSON.stringify(data, null, 2));
  const [message, report] = useState('');
  function reload() {
    try {
      chart.current!.init({ dataFormat: 'graph', data: JSON.parse(json) });
      edit(JSON.stringify(chart.current!.getGraph(), null, 2));
      report('Graph reloaded.');
    } catch (error) { report(String(error)); }
  }
  return <>
    <Chart ref={chart} data={data} />
    <details><summary>Edit reporting lines</summary>
      <label>Graph JSON<textarea id="graph-data" rows={8} value={json} onChange={e => edit(e.target.value)} /></label>
      <button id="reload" onClick={reload}>Reload graph</button>
    </details>
    {(['png', 'pdf'] as const).map(format => <button key={format} id={format} onClick={async () => {
      try { await chart.current?.export('matrix', format); } catch (error) { report(String(error)); }
    }}>Download {format.toUpperCase()}</button>)}
    <output id="message" aria-live="polite">{message}</output>
  </>;
}
