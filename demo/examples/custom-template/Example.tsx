import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  nodeTemplate: node => <>
    <span className="office">{String(node.office ?? '')}</span>
    <div className="title">{String(node.name)}</div>
    <div className="content">{String(node.title ?? '')}</div>
  </>,
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
