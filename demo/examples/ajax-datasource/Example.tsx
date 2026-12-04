import { useEffect, useState } from 'react';
import { OrgChart, type ChartOptions, type DataSource } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import url from './data.json?url&no-inline';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const [data, setData] = useState<DataSource | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const records = await response.json();
        if (!request.signal.aborted) setData(records);
      } catch (reason) { if (!request.signal.aborted) setError(String(reason)); }
    }
    void load();
    return () => request.abort();
  }, []);
  if (error) return <p role="alert">{error}</p>;
  return data ? <OrgChart data={data} {...options} /> : <p>Loading JSON...</p>;
}
