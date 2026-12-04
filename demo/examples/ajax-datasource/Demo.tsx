import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import url from './data.json?url&no-inline';
import { useEffect } from 'react';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(null, options);
  const { replace, setError } = demo;
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    }).then(data => { if (!controller.signal.aborted) replace(data); })
      .catch(error => { if (!controller.signal.aborted) setError(String(error)); });
    return () => controller.abort();
  }, [replace, setError]);
  return <Workbench demo={demo} status={!demo.data && !demo.error ? 'Loading JSON…' : undefined}>
    {demo.data && <OrgChart {...demo.chartProps} />}
  </Workbench>;
}
