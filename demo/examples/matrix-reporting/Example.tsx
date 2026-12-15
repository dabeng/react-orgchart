import { useRef, useState } from 'react';
import { OrgChart, type ChartHandle, type EdgeType } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

const types: Record<string, EdgeType> = {
  functional: { label: 'Professional development' }, project: { label: 'Project delivery', lineStyle: 'dashed' },
};
const names = new Map(data.nodes.map(n => [n.id, n.name]));
export default function Example({ Chart = OrgChart } = {}) {
  const chart = useRef<ChartHandle>(null);
  const [id, select] = useState('lin');
  const reports = (chart.current?.getEdges({ to: id }) ?? data.edges.filter(edge => edge.to === id))
    .map(e => `${names.get(String(e.from))}: ${types[e.kind!]?.label ?? e.kind}`);
  const inspect = (target: EventTarget) => {
    const node = target instanceof Element && target.closest('.node');
    if (node) select(node.id);
  };
  return <div onFocus={e => inspect(e.target)} onClick={e => inspect(e.target)}>
    <Chart data={data} dataFormat="graph" ref={chart} edgeTypes={types} />
    <output id="responsibilities" aria-live="polite">{names.get(id)} — {reports.join('; ') || 'No manager in this chart'}.</output>
  </div>;
}
