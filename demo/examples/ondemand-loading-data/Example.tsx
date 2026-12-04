import { createContext, useContext, useEffect, useRef, useState, type RefObject } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle, type DataSource, type NodeData } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';
import ancestors from './ancestors-n1.json?url&no-inline';
import n2Children from './descendants-n2.json?url&no-inline';
import n3Children from './descendants-n3.json?url&no-inline';

const requests: Record<string, string> = { n1: ancestors, n2: n2Children, n3: n3Children };
export const Loading = createContext({ load: (_id: string) => {}, states: {} as Record<string, string> });

function Person({ node }: { node: NodeData }) {
  const { states, load } = useContext(Loading);
  const id = String(node.id);
  return <><div className="title">{String(node.name)}</div><div className="content">{String(node.title ?? '')}</div>
    {requests[id] && <button className="load-button" disabled={!!states[id]} onClick={() => load(id)}>
      {states[id] || (id === 'n1' ? 'Load ancestors' : 'Load children')}
    </button>}
    {id === 'n1' && !states[id] && <button className="load-button" onClick={() => load(id)}>Load siblings</button>}</>;
}

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
  nodeTemplate: node => <Person node={node} />,
};

export function useRelationships(chart: RefObject<ChartHandle | null>, source: DataSource | null, setError: (message: string) => void) {
  const lookup = (id: string) => chart.current?.chart?.querySelector<HTMLElement>(`.node[id="${CSS.escape(id)}"]`);
  const [states, setStates] = useState<Record<string, string>>({});
  const pending = useRef(new Map<string, AbortController>());
  useEffect(() => {
    setStates({});
    const requests = pending.current;
    return () => { requests.forEach(c => c.abort()); requests.clear(); };
  }, [source]);
  const load = async (id: string) => {
    const api = chart.current, node = lookup(id);
    if (!api || !node || states[id] || pending.current.has(id)) return;
    setError('');
    const request = new AbortController();
    pending.current.set(id, request);
    setStates(s => ({ ...s, [id]: 'Loading…' }));
    try {
      const response = await fetch(requests[id], { signal: request.signal });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const records = await response.json();
      const current = lookup(id);
      if (request.signal.aborted || !current) return;
      if (id === 'n1' ? api.getParent(current) : api.getChildren(current).length) throw new Error('This relationship already exists.');
      if (id === 'n1') api.addAncestors(records, records.id);
      else api.addChildren(current, records);
      setStates(s => ({ ...s, [id]: id === 'n1' ? 'Ancestors loaded' : 'Children loaded' }));
    } catch (error) {
      if (!request.signal.aborted) { setError(String(error)); setStates(s => ({ ...s, [id]: '' })); }
    } finally { if (pending.current.get(id) === request) pending.current.delete(id); }
  };
  return { states, load };
}

export default function Example() {
  const chart = useRef<ChartHandle>(null);
  const [error, setError] = useState('');
  const relationships = useRelationships(chart, data, setError);
  return <Loading.Provider value={relationships}>
    {error && <p role="alert">{error}</p>}
    <OrgChart ref={chart} data={data} {...options} />
  </Loading.Provider>;
}
