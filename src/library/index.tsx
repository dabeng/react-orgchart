import { ChartView } from './ChartView';
import type { OrgChartProps } from './types';

export function OrgChart(props: OrgChartProps) { return <ChartView {...props} />; }
export default OrgChart;
export type { NodeData } from './flat';
export type { ChartHandle, ChartOptions, DataSource, Family, Hierarchy, OrgChartProps, Relation } from './types';