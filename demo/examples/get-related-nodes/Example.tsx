import { useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import './style.css';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  verticalLevel: 4, visibleLevel: 6,
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [relations, setRelations] = useState<Record<string, string[]>>({});
  return <div onClick={event => {
    const api = chart.current;
    const node = event.target instanceof Element && event.target.closest<HTMLElement>('.node');
    if (!api || !node) return;
    api.chart?.querySelectorAll('[data-relation]').forEach(el => el.removeAttribute('data-relation'));
    const parent = api.getParent(node);
    const groups = { parent: parent ? [parent] : [], children: api.getChildren(node), siblings: api.getSiblings(node) };
    for (const [relation, nodes] of Object.entries(groups)) {
      nodes.forEach(el => { el.dataset.relation = relation; });
    }
    setRelations(Object.fromEntries(Object.entries(groups).map(([relation, nodes]) => [relation, nodes.map(el => el.id)])));
  }}>
    <OrgChart ref={chart} data={data} {...options} />
    <pre>{JSON.stringify(relations, null, 2)}</pre>
  </div>;
}
