import { useEffect, useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle, type NodeData } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import { OfficeMap } from './OfficeMap';
import './style.css';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [selected, setSelected] = useState<NodeData>();
  const [rows, setRows] = useState<NodeData[]>([]);
  useEffect(() => {
    const records = chart.current?.getFlatDatasource();
    if (Array.isArray(records)) setRows(records);
  }, []);
  return <>
    <div onClick={event => {
      const id = event.target instanceof Element && event.target.closest('.node')?.id;
      setSelected(rows.find(row => String(row.id) === id));
    }}><OrgChart ref={chart} data={data} {...options} /></div>
    <OfficeMap rows={rows} selected={selected} />
  </>;
}
