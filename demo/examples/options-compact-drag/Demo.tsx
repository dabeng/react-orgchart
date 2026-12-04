import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import './style.css';
import { useEffect, useState } from 'react';
import data from './data.json';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const [assignment, setAssignment] = useState('Drag a member to a different team.');
  useEffect(() => {
    const host = demo.listeners.current;
    const onDrop = (event: Event) => {
      const { draggedNode, dropZone } = (event as CustomEvent<{ draggedNode: HTMLElement; dropZone: HTMLElement }>).detail;
      setAssignment([draggedNode, dropZone].map(el => el.querySelector(':scope > .title')?.textContent).join(' / '));
    };
    host?.addEventListener('nodedrop.orgchart', onDrop);
    return () => host?.removeEventListener('nodedrop.orgchart', onDrop);
  }, [demo.listeners]);
  return <Workbench demo={demo} actions={<output id="assignment-status">{assignment}</output>}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
