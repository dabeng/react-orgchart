import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const query = demo.filter.trim().toLowerCase();
  const matches = demo.rows.filter(node => [node.name, node.title, node.id].join(' ').toLowerCase().includes(query));
  return <Workbench demo={demo} actions={<output aria-live="polite">
    {query ? `${matches.length} matching nodes · ancestor paths retained` : 'Filter by name, title or ID'}
  </output>}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
