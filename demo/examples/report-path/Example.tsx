import { useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import './style.css';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [path, setPath] = useState<string[]>([]);
  return <div onClick={event => {
    const api = chart.current;
    if (!api || !(event.target instanceof Element)) return;
    const names: string[] = [];
    api.chart?.querySelectorAll('[data-path]').forEach(node => node.removeAttribute('data-path'));
    for (let node = event.target.closest<HTMLElement>('.node'); node; node = api.getParent(node)) {
      names.unshift(node.querySelector(':scope > .title')?.textContent ?? node.id);
      node.setAttribute('data-path', '');
    }
    setPath(names);
  }}>
    <OrgChart ref={chart} data={data} {...options} />
    <output>{path.join(' / ')}</output>
  </div>;
}
