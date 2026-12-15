import { useCallback, useEffect, useRef } from 'react';
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example({ Chart = OrgChart } = {}) {
  const observer = useRef<ResizeObserver>(undefined);
  useEffect(() => () => observer.current?.disconnect(), []);
  const fixPaper = useCallback((paper: HTMLElement) => {
    observer.current?.disconnect();
    if (paper.matches('.l2r, .r2l, .b2t')) return;
    const step = parseFloat(getComputedStyle(paper).getPropertyValue('--oc-grid-step'));
    const frame = paper.parentElement!;
    const { width, height } = paper.getBoundingClientRect();
    paper.style.width = `${Math.ceil(width / step) * step}px`;
    paper.style.height = `${Math.ceil(height / step) * step}px`;
    observer.current = new ResizeObserver(() => { frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2; });
    observer.current.observe(frame);
  }, []);
  return <Chart data={data} className="oc-grid-frame" initCompleted={fixPaper} {...options} />;
}
