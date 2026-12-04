import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  verticalLevel: 3, visibleLevel: 4,
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
