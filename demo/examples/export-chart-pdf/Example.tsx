import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  visibleLevel: 2, exportButton: true, exportFilename: 'MyOrgChart', exportFileextension: 'pdf',
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
