import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { options, useRelationships, Loading } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const relationships = useRelationships(demo.chart, demo.data, demo.setError);
  return <Workbench demo={demo}>
    <Loading.Provider value={relationships}><OrgChart {...demo.chartProps} /></Loading.Provider>
  </Workbench>;
}
