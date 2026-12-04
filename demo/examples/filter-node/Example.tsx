import { useMemo, useState } from 'react';
import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    function keep(node: NodeData): NodeData | null {
      const children = (node.children as NodeData[] | undefined)?.map(keep).filter(n => n !== null);
      const matches = [node.name, node.title, node.id].join(' ').toLowerCase().includes(term);
      return matches || children?.length ? { ...node, children } : null;
    }
    return term ? keep(data) : data;
  }, [query]);
  return <>
    <label>Filter <input value={query} onChange={e => setQuery(e.target.value)} /></label>
    {filtered ? <OrgChart data={filtered} {...options} /> : <p>No matches</p>}
  </>;
}
