import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import './style.css';
import data from './data.json';

const customIcons = {
  theme: 'fa-solid fa-sm', parentNode: 'fa-user-tie', expandToUp: 'fa-angles-up',
  collapseToDown: 'fa-angles-down', collapseToLeft: 'fa-angles-left', expandToRight: 'fa-angles-right',
  collapsed: 'fa-circle-plus', expanded: 'fa-circle-minus',
};

// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.
const avatar = (filename: unknown) => `${import.meta.env.BASE_URL}demo/img/avatar/${encodeURIComponent(String(filename))}`;

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'role',
  direction: 'l2r', nodeId: 'key', nodeTitle: 'label',
  pan: true, zoom: true, zoominLimit: 2, toggleSiblingsResp: true,
  icons: customIcons,
  createNode: (element, node) => {
    element.dataset.office = String(node.office);
    element.title = [node.label, node.role, node.office].join(' — ');
  },
  nodeTemplate: node => <>
    <div className="title"><img className="avatar" alt="" src={avatar(node.avatar)} />{String(node.label)}</div>
    <div className="content">{String(node.role)}</div>
  </>,
};

export default function Example() {
  return <div data-demo="options-horizontal-template"><OrgChart data={data} {...options} /></div>;
}
