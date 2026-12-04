import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  createNode: (element, node) => {
    const offset = Number(node.levelOffset || 0) * 70;
    if (!offset) return;
    element.style.marginTop = offset + 'px';
    element.style.setProperty('--top', (-11 - offset) + 'px');
    element.style.setProperty('--height', (9 + offset) + 'px');
    element.style.setProperty('--top-cross-point', (-13 - offset) + 'px');
    element.style.setProperty('--height-cross-point', (11 + offset) + 'px');
  },
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
