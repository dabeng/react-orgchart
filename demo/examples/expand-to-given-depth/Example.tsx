import { useEffect, useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  visibleLevel: 2,
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [depth, setDepth] = useState(2);
  useEffect(() => {
    const api = chart.current, host = api?.chartContainer;
    if (!api || !host) return;
    function showNextLevel(event: Event) {
      if (!(event.target instanceof HTMLElement)) return;
      for (const child of api!.getChildren(event.target)) {
        const state = api!.getNodeState(child, 'children');
        if (state.exist && !state.visible) api!.showChildren(child);
      }
    }
    host.addEventListener('show-children.orgchart', showNextLevel);
    return () => host.removeEventListener('show-children.orgchart', showNextLevel);
  }, []);
  return <>
    <label>Depth <input type="number" min={0} value={depth} onChange={e => setDepth(Number(e.target.value))} /></label>
    <button onClick={() => chart.current?.expandToDepth(depth)}>Apply depth</button>
    <OrgChart ref={chart} data={data} {...options} />
  </>;
}
