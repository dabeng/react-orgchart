import { useMemo, useState } from 'react';
import { OrgChart, type EdgeType } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const teams = ['People', 'IT', 'Payroll'];
const matrix = [
  ['Onboarding', 'Owner', 'Backup', ''],
  ['Access', 'Backup', 'Owner', ''],
  ['Expenses', '', 'Backup', 'Owner'],
];
const nodes = [...teams.map(name => ({ id: 'team-' + name, name, category: 'Team' })),
  ...matrix.map(([name]) => ({ id: 'service-' + name, name, category: 'Service' }))];
const types: Record<string, EdgeType> = { Owner: { label: 'Service owner' }, Backup: { label: 'Backup team', lineStyle: 'dashed' } };
export default function Example({ Chart = OrgChart } = {}) {
  const [lens, setLens] = useState('service');
  const [backups, setBackups] = useState(true);
  const data = useMemo(() => ({ nodes, edges: matrix.flatMap(([name, ...roles]) => roles.flatMap((kind, i) => {
    if (!kind || (!backups && kind === 'Backup')) return [];
    const team = 'team-' + teams[i], service = 'service-' + name;
    return [{ from: lens === 'team' ? team : service, to: lens === 'team' ? service : team, kind }];
  })) }), [lens, backups]);
  return <>
    <label>View by <select id="lens" value={lens} onChange={e => setLens(e.target.value)}>
      <option value="service">Service → teams</option><option value="team">Team → services</option></select></label>
    <label><input id="backups" type="checkbox" checked={backups} onChange={e => setBackups(e.target.checked)} /> Include backups</label>
    <Chart data={data} nodeContent="category" edgeTypes={types} />
  </>;
}
