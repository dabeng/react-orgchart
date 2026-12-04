import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { OfficeMap } from './OfficeMap';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  return <Workbench demo={demo} afterChart={<OfficeMap rows={demo.rows} selected={demo.selected} />}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
