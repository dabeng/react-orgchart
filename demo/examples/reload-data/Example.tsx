import { useState } from 'react';
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import chart2 from './chart-2.json';
import chart3 from './chart-3.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const [index, setIndex] = useState(0);
  const teams = [data, chart2, chart3];
  return <>
    {teams.map((_, i) => <button key={i} aria-pressed={i === index} onClick={() => setIndex(i)}>Chart {i + 1}</button>)}
    <OrgChart data={teams[index]} {...options} />
  </>;
}
