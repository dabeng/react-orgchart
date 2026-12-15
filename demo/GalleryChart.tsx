import { useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { OrgChart, type OrgChartProps } from '../src/library';
import { Workbench, useDemo } from './Workbench';

// Inject the explorer around the same component consumers copy from the source panel.
export function GalleryChart(props: OrgChartProps) {
  const graph = 'nodes' in props.data && 'edges' in props.data && props.dataFormat !== 'tree';
  return <Preview key={graph ? 'graph' : 'tree'} {...props} />;
}

function Preview({ ref, data, initCompleted, className = '', ...options }: OrgChartProps) {
  const demo = useDemo(data, options);
  const previous = useRef(data);
  useEffect(() => {
    if (previous.current !== data) { previous.current = data; demo.replace(data); }
  }, [data, demo.replace]);
  useImperativeHandle(ref, () => demo.chart.current!, [demo.chart]);
  const onInit = demo.chartProps.initCompleted;
  const completed = useCallback((chart: HTMLElement) => { onInit(); initCompleted?.(chart); }, [onInit, initCompleted]);
  return <Workbench demo={demo}>
    <OrgChart {...demo.chartProps} className={`demo-chart ${className}`} initCompleted={completed} />
  </Workbench>;
}
