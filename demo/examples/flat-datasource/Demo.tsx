import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import './style.css';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
