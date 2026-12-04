import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import './style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'role',
  direction: 'b2t', nodeId: 'key', nodeTitle: 'employee',
  pan: true, zoom: true, zoominLimit: 2, chartClass: 'delivery-chart',
  exportButton: true, exportFilename: 'Regional-Delivery', exportButtonName: 'Export PDF',
  exportFileextension: 'pdf', exportScale: 2,
  createNode: (element, node) => { if (node.region) element.dataset.region = String(node.region); },
};

export default function Example() {
  return <div data-demo="options-export-navigation"><OrgChart data={data} {...options} /></div>;
}
