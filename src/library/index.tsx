import { ChartView } from './ChartView';
import type { OrgChartProps } from './types.js';

export function OrgChart(props: OrgChartProps) { return <ChartView {...props} />; }
export default OrgChart;
export type { NodeData } from './flat.js';
export type { ChartHandle, ChartOptions, DataSource, EdgeType, Family, GraphData, GraphEdge, Hierarchy, Id, NodePatch, OrgChartProps, Relation, SiblingPosition } from './types.js';