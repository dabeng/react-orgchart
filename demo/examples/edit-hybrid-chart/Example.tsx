import { useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  draggable: true, verticalLevel: 3,
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [selected, setSelected] = useState<HTMLElement | null>(null);
  const [name, setName] = useState('New colleague');
  const [targetId, setTargetId] = useState('');
  const [message, setMessage] = useState('');
  const record = () => ({ id: crypto.randomUUID(), name: name.trim(), title: 'Engineer' });
  return <>
    <div onClick={event => setSelected(event.target instanceof Element ? event.target.closest<HTMLElement>('.node') : null)}>
      <OrgChart ref={chart} data={data} {...options} />
    </div>
    <label>Name <input value={name} onChange={e => setName(e.target.value)} /></label>
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addChildren(selected, [record()])}>Add child</button>
    <button disabled={!selected || !name.trim() || !chart.current?.getParent(selected)} onClick={() => selected && chart.current?.addSiblings(selected, record())}>Add sibling</button>
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addParent(selected, record())}>Add parent</button>
    <button disabled={!selected} onClick={() => {
      if (selected) chart.current?.removeNodes(selected);
      setSelected(null);
    }}>Remove branch</button>
    <label>Move under node ID <input value={targetId} onChange={e => setTargetId(e.target.value)} /></label>
    <button disabled={!selected || !targetId} onClick={() => {
      const api = chart.current, parent = api?.chart?.querySelector<HTMLElement>(`.node[id="${CSS.escape(targetId)}"]`);
      setMessage(selected && parent && api?.moveNode(selected, parent) ? 'Moved' : 'Invalid target');
    }}>Move</button>
    <output>{message}</output>
  </>;
}
