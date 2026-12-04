import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { groupFamilies } from './groupFamilies';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options, groupFamilies);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
