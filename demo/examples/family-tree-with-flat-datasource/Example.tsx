import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import { groupFamilies } from './groupFamilies';

// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.
const avatar = (filename: unknown) => `${import.meta.env.BASE_URL}demo/img/avatar/${encodeURIComponent(String(filename))}`;

function portrait(person: NodeData, { hasChildren }: { hasChildren: boolean }) {
  return <>
    {/^(?:[1-9]|1[0-3])$/.test(String(person.id)) && <img className="avatar portrait" width={54} height={54} alt="" crossOrigin="anonymous" src={avatar(person.id + '.jpg')} />}
    <div className="title">{hasChildren && <i className="oci oci-menu parentNodeSymbol" />}{String(person.name)}</div>
    <div className="content">{String(person.title ?? '')}</div>
  </>;
}

const families = groupFamilies(data);

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  nodeTemplate: portrait,
};

export default function Example() {
  return <OrgChart data={families} {...options} />;
}
