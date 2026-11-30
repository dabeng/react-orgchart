import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import OrgChart from '../src/library';
import type { ChartOptions } from '../src/library';
import './home.css';

const data = { id: 'director', name: 'Lao Lao', title: 'General manager', children: [
  { id: 'operations', name: 'Bo Miao', title: 'Department manager' },
  { id: 'engineering', name: 'Su Miao', title: 'Department manager', children: [
    { id: 'design', name: 'Tie Hua', title: 'Senior engineer' }, { id: 'product', name: 'Hei Hei', title: 'Senior engineer' }
  ] }, { id: 'research', name: 'Hong Miao', title: 'Department manager' }
] };

function Demo() {
  const [direction, setDirection] = useState<ChartOptions['direction']>('t2b');
  const [minimap, setMinimap] = useState(false);
  return <main className="workbench"><header><img src="/demo/img/logo.png" alt="" width="40" height="40" />
    <h1>React OrgChart</h1><a href="/demo/index.html">All examples</a></header>
    <section aria-label="Chart settings"><label>Direction <select value={direction} onChange={event => setDirection(event.target.value as ChartOptions['direction'])}>
      <option value="t2b">Top to bottom</option><option value="b2t">Bottom to top</option>
      <option value="l2r">Left to right</option><option value="r2l">Right to left</option>
    </select></label><label><input type="checkbox" checked={minimap} onChange={event => setMinimap(event.target.checked)} /> Minimap</label></section>
    <OrgChart data={data} direction={direction} nodeContent="title" pan zoom minimap={minimap} />
  </main>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><Demo /></StrictMode>);