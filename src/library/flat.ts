export interface NodeData {
  [field: string]: unknown;
  children?: NodeData[] | NodeData[][];
}

export function fromRows(rows: NodeData[], nodeId = 'id'): NodeData | null {
  if (!rows.length) return null;
  const nodes = new Map<string, NodeData>();
  const key = (value: unknown) => {
    if (!(typeof value === 'string' && value.length) && !Number.isFinite(value)) {
      throw new TypeError('Flat datasource rows must have a nonempty string or finite numeric node ID');
    }
    return String(value);
  };
  for (const row of rows) {
    const id = key(row[nodeId]);
    if (nodes.has(id)) throw new Error(`Duplicate node ID in flat datasource: ${id}`);
    const copy = { ...row };
    delete copy.children;
    nodes.set(id, copy);
  }
  let root: NodeData | null = null;
  for (const node of nodes.values()) {
    if (node.parent_id == null) {
      if (root) throw new Error('Flat datasource must contain exactly one root');
      root = node;
    } else {
      const parent = nodes.get(key(node.parent_id));
      if (!parent) throw new Error(`Missing parent in flat datasource: ${node.parent_id}`);
      ((parent.children ??= []) as NodeData[]).push(node);
    }
  }
  if (!root) throw new Error('Flat datasource must contain exactly one root');
  const pending = [root];
  let reached = 0;
  while (pending.length) {
    const node = pending.pop()!;
    reached++;
    for (const child of (node.children ?? []) as NodeData[]) pending.push(child);
  }
  if (reached !== rows.length) throw new Error('Flat datasource contains a cycle');
  return root;
}