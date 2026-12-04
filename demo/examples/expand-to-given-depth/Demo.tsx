import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { useEffect } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  // Opening one branch reveals two levels without opening unrelated branches.
  useEffect(() => {
    const host = demo.listeners.current;
    function showNextLevel(event: Event) {
      const api = demo.chart.current;
      if (!api || !(event.target instanceof HTMLElement)) return;
      for (const child of api.getChildren(event.target)) {
        const state = api.getNodeState(child, 'children');
        if (state.exist && !state.visible) api.showChildren(child);
      }
    }
    host?.addEventListener('show-children.orgchart', showNextLevel);
    return () => host?.removeEventListener('show-children.orgchart', showNextLevel);
  }, [demo.chart, demo.listeners]);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
