import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import './style.css';

export const options: Omit<ChartOptions, 'data'> = {};

export default function Example() {
  return <div data-demo="flat-datasource"><OrgChart data={data} {...options} /></div>;
}
