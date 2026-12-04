import { useRef } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  pan: true, visibleLevel: 2,
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  return <div onClick={event => {
    const node = event.target instanceof Element && event.target.closest<HTMLElement>('.node');
    const api = chart.current;
    if (!node || !api?.chartContainer || !api.chart) return;
    const frame = api.chartContainer.getBoundingClientRect(), box = node.getBoundingClientRect();
    const transform = getComputedStyle(api.chart).transform;
    const matrix = new DOMMatrix(transform === 'none' ? undefined : transform);
    matrix.e += frame.left + (frame.width - box.width) / 2 - box.left;
    matrix.f += frame.top + (frame.height - box.height) / 2 - box.top;
    api.chart.style.transform = matrix.toString();
    api.updateMinimap();
  }}>
    <OrgChart ref={chart} data={data} {...options} style={{ height: 420 }} />
  </div>;
}
