import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  return <Workbench demo={demo} onSelect={node => demo.center(node)}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
