import type { DataSource, Family, NodeData } from '@dabeng/react-orgchart';

// Each family_id is one spouse group; its parent_id identifies the member
// of the previous generation to whom the group belongs.
export function groupFamilies(source: DataSource): Family {
  if (!Array.isArray(source) || source.some(Array.isArray)) throw new Error('Expected flat family records.');
  const rows = source as NodeData[];
  const people = new Map<string, NodeData>();
  const groups = new Map<string, NodeData[]>();
  for (const row of rows) {
    if (row.id == null || row.family_id == null || people.has(String(row.id))) throw new Error('Expected unique IDs and a family_id for each person.');
    const member = { ...row };
    delete member.children;
    people.set(String(member.id), member);
    const group = groups.get(String(member.family_id)) ?? [];
    group.push(member);
    groups.set(String(member.family_id), group);
  }
  const roots: Family = [];
  for (const group of groups.values()) {
    const parentId = group[0].parent_id;
    if (group.some(p => p.parent_id !== parentId)) throw new Error('Members of a family group must share a parent.');
    if (parentId == null) roots.push(group);
    else {
      const parent = people.get(String(parentId));
      if (!parent) throw new Error(`Unknown parent: ${parentId}`);
      ((parent.children ??= []) as Family).push(group);
    }
  }
  let count = 0;
  function visit(groups: Family) {
    for (const group of groups) for (const person of group) { count++; if (person.children) visit(person.children as Family); }
  }
  visit(roots);
  if (count !== rows.length) throw new Error('Family records contain a cycle.');
  return roots;
}
