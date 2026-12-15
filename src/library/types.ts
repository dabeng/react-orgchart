import type { CSSProperties, ReactNode, Ref } from 'react';
import type { NodeData } from './flat.js';

export type Family = NodeData[][];
export type Id = string | number;
export interface GraphEdge { from: Id; to: Id; kind?: string; [field: string]: unknown }
export interface GraphData { nodes: (NodeData & { children?: never; parent_id?: never })[]; edges: GraphEdge[] }
export interface EdgeType { label?: string; lineStyle?: 'solid' | 'dashed' }
export type SiblingPosition = 'before' | 'after';
export type NodePatch = Record<string, unknown> & Partial<Record<'id' | 'children' | 'parent_id' | 'parentId' | 'family_id' | 'level' | 'relationship' | 'className' | 'collapsed' | 'compact' | 'hybrid' | 'vertical' | 'associatedCompact' | 'outsider', never>>;
export type DataSource = NodeData | NodeData[] | Family | GraphData | HTMLUListElement;
export type Hierarchy = NodeData | Family;
export type Relation = 'parent' | 'children' | 'siblings';
type Side = 'left' | 'right';
type Extension = 'png' | 'pdf';
type Icon = 'theme' | 'parentNode' | 'expandToUp' | 'collapseToDown' | 'collapseToLeft' | 'expandToRight' | 'collapsed' | 'expanded' | 'backToCompact' | 'backToLoose' | 'spinner';

export interface ChartOptions {
  data: DataSource;
  dataFormat?: 'auto' | 'tree' | 'graph';
  edgeTypes?: Record<string, EdgeType>;
  nodeId?: string;
  nodeTitle?: string;
  nodeContent?: string;
  nodeTemplate?: (data: NodeData, context: { hasChildren: boolean }) => ReactNode;
  createNode?: (element: HTMLElement, data: NodeData) => void;
  initCompleted?: (chart: HTMLElement) => void;
  icons?: Partial<Record<Icon, string>>;
  chartClass?: string;
  direction?: 't2b' | 'b2t' | 'l2r' | 'r2l';
  visibleLevel?: boolean | number;
  verticalLevel?: number;
  compact?: boolean | ((data: NodeData) => boolean);
  toggleSiblingsResp?: boolean;
  drag?: boolean;
  draggable?: boolean;
  sortableSiblings?: boolean;
  dropCriteria?: (draggedNode: HTMLElement, oldParent: HTMLElement | null, dropZone: HTMLElement) => boolean;
  pan?: boolean;
  zoom?: boolean;
  zoomoutLimit?: number;
  zoominLimit?: number;
  minimap?: boolean;
  exportButton?: boolean;
  exportButtonName?: string;
  exportFilename?: string;
  exportFileextension?: Extension;
  exportScale?: number;
}

export interface ChartHandle {
  readonly chart: HTMLDivElement | null;
  readonly chartContainer: HTMLElement | null;
  init(options?: Partial<ChartOptions>): this;
  destroy(): this;
  setOptions(options: Partial<ChartOptions>): this;
  setOptions<Key extends keyof ChartOptions>(key: Key, value: ChartOptions[Key]): this;
  attachMinimap(): void;
  detachMinimap(): void;
  updateMinimap(forceRefresh?: boolean): void;
  setChartScale(chart: HTMLElement, multiplier: number, anchor?: { x: number; y: number }): void;
  getHierarchy(includeData?: boolean): Hierarchy | string;
  getGraph(): GraphData;
  getEdges(filter?: Pick<Partial<GraphEdge>, 'from' | 'to' | 'kind'>): GraphEdge[];
  getParents(node: HTMLElement): HTMLElement[];
  updateNode(id: Id, patch: NodePatch): HTMLElement | null;
  getFlatDatasource(): NodeData[] | string;
  getNodeState(node: HTMLElement, relation?: Relation | 'self'): { exist: boolean; visible: boolean };
  getParent(node: HTMLElement): HTMLElement | null;
  getChildren(node: HTMLElement): HTMLElement[];
  getSiblings(node: HTMLElement): HTMLElement[];
  getRelatedNodes(node: HTMLElement, relation: 'parent'): HTMLElement | null;
  getRelatedNodes(node: HTMLElement, relation: 'children' | 'siblings'): HTMLElement[];
  hideParent(node: HTMLElement): void;
  showParent(node: HTMLElement): void;
  hideChildren(node: HTMLElement): void;
  showChildren(node: HTMLElement): void;
  hideSiblings(node: HTMLElement, side?: Side): void;
  showSiblings(node: HTMLElement, side?: Side): void;
  addParent(node: HTMLElement, parent: NodeData): void;
  addAncestors(ancestors: NodeData, parentId: string | number): void;
  addDescendants(data: NodeData[] | Family, parent: HTMLElement): void;
  addChildren(node: HTMLElement, children: NodeData[] | Family): void;
  addSiblings(node: HTMLElement, siblings: NodeData | NodeData[] | Family): void;
  addSiblings(node: HTMLElement, siblings: NodeData[] | Family, position: SiblingPosition): void;
  removeNodes(node: HTMLElement): void;
  moveNode(node: HTMLElement, newParent: HTMLElement): boolean;
  expandToDepth(depth: number): void;
  export(filename?: string, extension?: Extension): Promise<HTMLCanvasElement> | false;
  exportPNG(canvas: HTMLCanvasElement, filename: string): void;
  exportPDF(canvas: HTMLCanvasElement, filename: string, scale?: number): Promise<void>;
}

export interface OrgChartProps extends ChartOptions {
  ref?: Ref<ChartHandle>;
  className?: string;
  style?: CSSProperties;
}