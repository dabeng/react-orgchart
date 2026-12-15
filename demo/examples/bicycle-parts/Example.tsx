import { useMemo, useRef, useState } from 'react';
import { OrgChart, type ChartHandle, type NodeData } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import assembly from './assembly.json';

type Part = { id: string; name: string; qty: number; sku?: string; children?: Part[] };
function order(batch: number) {
  const parts = new Map<string, { name: string; count: number }>();
  const visit = (part: Part, parents: number): NodeData => {
    const needed = parents * part.qty;
    if (part.sku) parts.set(part.sku, { name: part.name, count: needed + (parts.get(part.sku)?.count ?? 0) });
    return { ...part, quantity: part === assembly ? `${needed} ordered` : `${part.qty} per parent · ${needed} total`,
      children: part.children?.map(child => visit(child, needed)) };
  };
  const tree = visit(assembly, batch);
  return { tree, parts };
}
export default function Example({ Chart = OrgChart } = {}) {
  const [batch, setBatch] = useState(1);
  const { tree, parts } = useMemo(() => order(batch), [batch]);
  // Change card values, not the datasource, so collapsed assemblies stay closed.
  const [initial] = useState(tree);
  const chart = useRef<ChartHandle>(null);
  const changeBatch = (n: number) => {
    const update = (node: NodeData) => {
      chart.current?.updateNode(String(node.id), { quantity: node.quantity });
      node.children?.flat().forEach(update);
    };
    update(order(n).tree);
    setBatch(n);
  };
  return <>
    <label>Order size <select id="batch" value={batch} onChange={e => changeBatch(Number(e.target.value))}>
      {[1, 5, 20].map(n => <option value={n} key={n}>{n} bicycle{n > 1 ? 's' : ''}</option>)}</select></label>
    <Chart ref={chart} data={initial} nodeContent="quantity" />
    <ul id="picking-list">{[...parts].map(([sku, p]) => <li key={sku}>{sku} — {p.name}: {p.count}</li>)}</ul>
  </>;
}
