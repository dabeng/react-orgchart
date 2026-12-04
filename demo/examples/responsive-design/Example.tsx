import { useEffect, useState } from 'react';
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';
import data from './data.json';

export const options: Omit<ChartOptions, 'data'> = {
  nodeContent: 'title',
};

export default function Example() {
  const [narrow, setNarrow] = useState(() => matchMedia('(max-width: 576px)').matches);
  useEffect(() => {
    const media = matchMedia('(max-width: 576px)');
    const update = () => setNarrow(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return <OrgChart data={data} {...options} verticalLevel={narrow ? 2 : undefined} />;
}
