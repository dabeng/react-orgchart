import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { useEffect, useState } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const [drawn, setDrawn] = useState('');
  const active = !!demo.selected && drawn === demo.selectedId;
  useEffect(() => {
    const surface = demo.chart.current?.chart;
    if (!active || !surface) return;
    surface.classList.add('demo-report-active');
    const nodes = demo.path.map(row => demo.lookup(String(row.id))).filter(node => node !== null);
    nodes.forEach(node => { node.dataset.reportPath = ''; });
    return () => { surface.classList.remove('demo-report-active'); nodes.forEach(node => delete node.dataset.reportPath); };
  }, [active, demo.path]);
  return <Workbench demo={demo} onSelect={node => { if (node.id !== demo.selectedId) setDrawn(''); demo.inspect('path'); }}
    actions={<div className="demo-actions">
      <button disabled={!demo.selected || active} onClick={() => { setDrawn(demo.selectedId); demo.inspect('path'); }}>Draw reporting path</button>
      <button disabled={!active} onClick={() => setDrawn('')}>Clear reporting path</button>
    </div>}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
