import { useState } from 'react';
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

export function generate() {
  let id = 0;
  const node = () => ({ id: 'n' + (++id), name: 'n' + id });
  return { ...node(), children: Array.from({ length: 99 }, () => ({
    ...node(), children: Array.from({ length: 100 }, node),
  })) };
}

export const options: Omit<ChartOptions, 'data'> = {
  verticalLevel: 3, chartClass: 'demo-large',
};

export default function Example() {
  const [data] = useState(generate);
  return <OrgChart data={data} {...options} style={{ maxHeight: '75vh' }} />;
}
