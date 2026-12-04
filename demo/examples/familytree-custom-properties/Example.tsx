import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  nodeTemplate: person => <div className="family-person">
    <div className="title">{String(person.name)}</div><div className="content">{String(person.title)}</div>
    <div className="property-tags"><span>{String(person.gender)}</span>{person.outsider === true && <span>Spouse</span>}
      {person.ex === true && <span>Ex</span>}{person.adopted === true && <span>Adopted</span>}</div>
  </div>,
};

export default function Example() {
  return <OrgChart data={data} {...options} />;
}
