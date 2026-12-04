import { useEffect, useRef, useState } from 'react';
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import './style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  compact: true, draggable: true, pan: true, zoom: true, zoominLimit: 2,
  createNode: (element, node) => { element.dataset.kind = String(node.kind); },
  dropCriteria: (dragged, parent, target) =>
    dragged.dataset.kind === 'member' && target.dataset.kind === 'team' && parent !== target,
};

export default function Example() {
  const frame = useRef<HTMLDivElement>(null);
  const [assignment, setAssignment] = useState('Drag a member to a different team.');
  useEffect(() => {
    const host = frame.current;
    const onDrop = (event: Event) => {
      const { draggedNode, dropZone } = (event as CustomEvent<{ draggedNode: HTMLElement; dropZone: HTMLElement }>).detail;
      setAssignment([draggedNode, dropZone].map(el => el.querySelector(':scope > .title')?.textContent).join(' / '));
    };
    host?.addEventListener('nodedrop.orgchart', onDrop);
    return () => host?.removeEventListener('nodedrop.orgchart', onDrop);
  }, [frame]);
  return <div ref={frame} data-demo="options-compact-drag"><output>{assignment}</output>
    <OrgChart data={data} {...options} />
  </div>;
}
