import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import './style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  return <div data-demo="nodes-of-different-widths"><OrgChart data={data} {...options} /></div>;
}
