import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  draggable: true,
  dropCriteria: (dragged, _parent, target) =>
    !(dragged.querySelector('.content')?.textContent?.includes('manager') &&
      target.querySelector('.content')?.textContent?.includes('engineer')),
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
