import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.
const avatar = (filename: unknown) => `${import.meta.env.BASE_URL}demo/img/avatar/${encodeURIComponent(String(filename))}`;

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  visibleLevel: 2,
  createNode: (element, node) => {
    const tag = document.createElement('span');
    tag.className = 'node-tag';
    tag.textContent = `Employee ${node.id}`;
    element.append(tag);
  },
  nodeTemplate: node => <><div className="title">{String(node.name)}</div>
    <div className="content">{String(node.title ?? '')}</div>
    {/^(?:[1-9]|1[0-3])$/.test(String(node.id)) && <details><summary>Portrait</summary>
      <img width={54} alt={String(node.name)} src={avatar(node.id + '.jpg')} /></details>}</>,
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
