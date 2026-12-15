import { OrgChart } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const data = {
  nodes: ['A', 'B', 'C', 'X', 'Y', 'Z'].map(id => ({ id, name: id })),
  edges: [['A', 'X'], ['B', 'X'], ['B', 'Y'], ['C', 'Y'], ['X', 'Z'], ['Y', 'Z'], ['A', 'Z']]
    .map(([from, to]) => ({ from, to })),
};
export default function Example({ Chart = OrgChart } = {}) {
  return <Chart data={data} pan zoom />;
}
