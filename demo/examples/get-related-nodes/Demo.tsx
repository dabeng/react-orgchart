import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { useEffect } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  useEffect(() => {
    const api = demo.chart.current, node = demo.selectedNode;
    if (!api || !node) return;
    const marked: HTMLElement[] = [];
    for (const [relation, elements] of [
      ['parent', [api.getParent(node)]], ['children', api.getChildren(node)], ['siblings', api.getSiblings(node)],
    ] as const) {
      for (const el of elements) if (el) { el.dataset.nodeRelation = relation; marked.push(el); }
    }
    return () => marked.forEach(el => delete el.dataset.nodeRelation);
  }, [demo.selectedNode, demo.rows]);
  return <Workbench demo={demo} onSelect={() => demo.inspect('relations')}
    actions={<ul className="relation-legend" aria-label="Node relationships"><li data-node-relation="parent">Parent</li>
      <li data-node-relation="children">Children</li><li data-node-relation="siblings">Siblings</li></ul>}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
