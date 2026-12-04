import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import chart2 from './chart-2.json';
import chart3 from './chart-3.json';
import { useState } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const [index, setIndex] = useState(0);
  return <Workbench demo={demo} actions={<div className="demo-actions" aria-label="Reload data">{[data, chart2, chart3].map((source, i) =>
      <button key={i} aria-pressed={i === index} onClick={() => { setIndex(i); demo.replace(source); }}>Chart {i + 1}</button>
    )}</div>}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
