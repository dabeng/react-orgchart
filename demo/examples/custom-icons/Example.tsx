import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

const customIcons = {
  theme: 'fa-solid fa-sm', parentNode: 'fa-user-tie', expandToUp: 'fa-angles-up',
  collapseToDown: 'fa-angles-down', collapseToLeft: 'fa-angles-left', expandToRight: 'fa-angles-right',
  collapsed: 'fa-circle-plus', expanded: 'fa-circle-minus',
};

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  verticalLevel: 5, icons: customIcons,
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
