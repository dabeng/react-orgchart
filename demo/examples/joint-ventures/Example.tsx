import { useState } from 'react';
import { OrgChart } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const holdings: [string, string, number][] = [
  ['Atlas', 'Harbor', 60], ['Beacon', 'Harbor', 40], ['Atlas', 'Foundry', 20], ['Harbor', 'Foundry', 50],
  ['Beacon', 'Foundry', 30], ['Harbor', 'Delta', 25], ['Foundry', 'Delta', 75],
];
const data = { edges: holdings.map(([from, to, percent]) => ({ from, to, percent })),
  nodes: [...new Set(holdings.flatMap(([from, to]) => [from, to]))].map(id => ({ id, name: id })) };
const fmt = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 3 });
function paths(name: string, route = [name], stakes: number[] = [], share = 1): { route: string; share: number }[] {
  if (name === 'Delta') return [{ route: `${route.join(' → ')}: ${stakes.map(n => n + '%').join(' × ')} = ${fmt.format(share)}`, share }];
  return data.edges.filter(e => e.from === name).flatMap(e => paths(e.to, [...route, e.to], [...stakes, e.percent], share * e.percent / 100));
}
export default function Example({ Chart = OrgChart } = {}) {
  const [investor, select] = useState('Atlas');
  const routes = paths(investor);
  return <>
    <label>Trace ownership from <select id="investor" value={investor} onChange={e => select(e.target.value)}>
      {[...new Set(data.edges.map(e => e.from))].map(name => <option key={name}>{name}</option>)}</select></label>
    <Chart data={data} />
    <output id="interest">{investor} owns {fmt.format(routes.reduce((n, r) => n + r.share, 0))} of Delta across {routes.length} paths.</output>
    <ul id="routes">{routes.map(r => <li key={r.route}>{r.route}</li>)}</ul>
  </>;
}
