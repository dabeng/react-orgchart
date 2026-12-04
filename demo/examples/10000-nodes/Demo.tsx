import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import { useState, useEffect } from 'react';
import { options, generate } from './Example';

export default function Demo() {
  const [{ tree, generationMs }] = useState(() => {
    const start = performance.now();
    return { tree: generate(), generationMs: performance.now() - start };
  });
  const demo = useDemo(tree, options);
  useEffect(() => {
    if (!demo.rows.length) return;
    console.info(`[10000-nodes] generated in ${generationMs.toFixed(2)} ms; initialized ${demo.rows.length} nodes in ${demo.elapsed} ms`);
    const host = demo.chart.current?.chartContainer;
    if (host) host.scrollLeft = (host.scrollWidth - host.clientWidth) / 2;
  }, [demo.chart, demo.rows.length, demo.elapsed, generationMs]);
  return <Workbench demo={demo} status={demo.rows.length ? 'Initialization completed. See the browser console for timing.' : 'Initializing chart…'}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
