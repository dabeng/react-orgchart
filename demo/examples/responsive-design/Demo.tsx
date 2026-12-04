import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import data from './data.json';
import { useEffect } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(data, options);
  const { setOverrides } = demo;
  useEffect(() => {
    const media = matchMedia('(max-width: 576px)');
    const update = () => setOverrides(previous => ({ ...previous, verticalLevel: media.matches ? 2 : undefined }));
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [setOverrides]);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} />
  </Workbench>;
}
