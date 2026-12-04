import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import './style.css';
import data from './data.json';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
