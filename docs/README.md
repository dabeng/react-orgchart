![React OrgChart](../cover.jpg)

# React OrgChart [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../LICENSE) [![npm version](https://img.shields.io/npm/v/@dabeng/react-orgchart)](https://www.npmjs.com/package/@dabeng/react-orgchart)

[简体中文](./README.zh-cn.md) | [繁體中文](./README.zh-tw.md)

A React 19 organization chart based on the layout and interaction contracts of OrgChart 9. React renders the hierarchy, including compact branches and grouped families. The package does not depend on `orgchart`, jQuery or RxJS. React and React DOM are peers; the PNG and PDF renderers load on demand.

**Other versions:** [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vanilla JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Angular](https://github.com/dabeng/angular-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart)

## Foreword

[jOrgChart](https://github.com/wesnolte/jOrgChart) used nested tables to visualize a hierarchy. [OrgChart](https://github.com/dabeng/OrgChart) evolved that approach into nested lists and native DOM interactions. The React edition renders the hierarchy as React components while retaining the core OrgChart layouts and interactions.

## Features

- Render nested JSON, unordered flat records, HTML lists, or grouped family trees.
- Choose from four directions, vertical branches, and compact layouts.
- Navigate large charts with expand/collapse, pan, zoom, or a minimap.
- Edit or drag branches and save the result as hierarchical or flat data.
- Customize node content with JSX and export the visible chart to PNG or PDF.

## New in 9.0

Pass **nodes and reporting lines** to draw a directed acyclic graph (DAG). React still renders the HTML cards and JSX templates. A separate SVG layer routes the edges; ordinary trees and families still use CSS connectors.

```tsx
const data = {
  nodes: ['Engineering', 'Delivery', 'Lin'].map(id => ({ id, name: id })),
  edges: [{ from: 'Engineering', to: 'Lin' }, { from: 'Delivery', to: 'Lin', kind: 'project' }],
};
<OrgChart ref={chart} data={data} edgeTypes={{ project: { label: 'Delivery', lineStyle: 'dashed' } }} />;
```

Each employee appears once, below their deepest manager. A shared report remains visible while any expanded path reaches it. Multiple roots and isolated nodes are valid. IDs follow `nodeId`; duplicate IDs or edges, unknown endpoints, cycles, and graph records mixed with `children` or `parent_id` are rejected. `dataFormat="auto"` detects the shape; force `"tree"` for legacy custom fields named `nodes` and `edges`, or `"graph"` to require this format. Graphs are top-down only: no vertical/compact layout, dragging or sibling sorting.

| On `chart.current` | Result |
| --- | --- |
| `getGraph()` / `getEdges({ from?, to?, kind? })` | Graph-only snapshots in input order, including hidden relationships. Edge filters combine with AND. Edit the graph and pass it to `init({ data })`; tree exports return diagnostic strings in graph mode. |
| `getParents(node)` | All managers; `getParent(node)` returns `null` when there is no unique manager. |
| `updateNode(id, patch)` | Updates ordinary data fields in place, returning the card or `null`. Identity, structure and layout fields are reserved. `createNode` does not run again; listen for the bubbling `update.orgchart` event (`detail.node`, `detail.data`). |
| `addSiblings(node, batch, 'before' \| 'after')` | Inserts a batch next to the anchor without splitting households. Omitting the position retains the existing insertion behavior. |

Set `sortableSiblings` to reorder tree branches by mouse or touch. Combine it with `draggable` to also allow reparenting by dropping in the center. A sibling drop adds `detail.position` to the cancelable `nodedrop.orgchart` event.

**Keyboard and themes.** Tab to a card and then one of its controls; Enter or Space activates it. Moving the pointer away does not remove a keyboard-focused control. Green is the default paper palette. Set `data-oc-theme="red"` or `"blue"` on an ancestor, or use the gallery’s **Theme** selector. Changing colors does not rebuild the chart. `--oc-node-background`, `--oc-selected-color` and `--oc-line-color` customize the cards, selection and connectors.

**Try it:** [Multiple managers](https://dabeng.github.io/react-orgchart/#/multi-parent), [matrix reporting](https://dabeng.github.io/react-orgchart/#/matrix-reporting), [layered layout](https://dabeng.github.io/react-orgchart/#/layered-layout), [regional/dual reporting](https://dabeng.github.io/react-orgchart/#/global-reporting); [ownership](https://dabeng.github.io/react-orgchart/#/joint-ventures), [reorganization](https://dabeng.github.io/react-orgchart/#/reorg-timeline), [service coverage](https://dabeng.github.io/react-orgchart/#/service-coverage), [parts list](https://dabeng.github.io/react-orgchart/#/bicycle-parts); [arrow-key navigation](https://dabeng.github.io/react-orgchart/#/keyboard-navigation), [update](https://dabeng.github.io/react-orgchart/#/update-node), [insert](https://dabeng.github.io/react-orgchart/#/insert-siblings), [sort](https://dabeng.github.io/react-orgchart/#/sort-siblings).

## Installation

Use React 19 and React DOM 19. Install version 9 explicitly, then import the stylesheet as shown in Usage.

```sh
npm install @dabeng/react-orgchart@9.0.0
```

## Development

Use Node 24 or later. No adjacent reference checkout is needed.

```sh
npm ci
npm start
npm run build          # publishable ESM, CSS and TypeScript declarations in dist/
npm run build:demo     # production site in build/
npm run typecheck
npm run test:unit
npm run test:integration
npx playwright install chromium
npm run test:e2e       # Playwright: 58 demos and the React entry at 1200px and 390px
npm run test:compat    # upstream Cypress behavior specs against the React implementation
npm test               # all four suites
```

## [Demos](https://dabeng.github.io/react-orgchart/)

On desktop, the directory is on the left; the live chart, data inspector, and copyable **Source code** are on the right. On smaller screens, open **Demos**. The images below illustrate layouts shared by the OrgChart projects.

The source panel shows a standalone React component (`demo/examples/<id>/Example.tsx`) and only its supporting files. Copy them into the same folder in a React 19 + Vite app with `@dabeng/react-orgchart` installed, then render `<Example />`. Examples that need portraits, icon fonts or a map list those requirements in the panel. `Demo.tsx` adapts each example's options and data to the interactive preview; the workbench, editor and inspector are not dependencies of the standalone component and are not source tabs. Edit the example files and run `npm start`; no source-generation step is needed.

Select a chart node to inspect its hierarchy, flat records, reporting path or relation state. **Datasource** lets you replace the input with JSON (valid unique IDs required). The toolbar controls the live chart; the editor can add, move or remove branches. **Reload data** restores the example. Edits are local to the current demo and not included in share links. Remote and on-demand examples fetch bundled JSON fixtures over HTTP. Map background tiles require network access; the office coordinates and portraits are local.

- [Render a chart with 10,000 nodes](https://dabeng.github.io/react-orgchart/#/10000-nodes)

![Render a chart with 10,000 nodes](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [Build a chart from an HTML list](https://dabeng.github.io/react-orgchart/#/ul-datasource)

- [Build a chart from local JSON](https://dabeng.github.io/react-orgchart/#/local-datasource)

- [Load flat records with `parent_id`](https://dabeng.github.io/react-orgchart/#/flat-datasource)

- [Pan and zoom the chart](https://dabeng.github.io/react-orgchart/#/pan-zoom)

- [Draw the chart from bottom to top](https://dabeng.github.io/react-orgchart/#/bottom2top)

- [Draw the chart from left to right](https://dabeng.github.io/react-orgchart/#/left2right)

- [Draw the chart from right to left](https://dabeng.github.io/react-orgchart/#/right2left)

- [Toggle left and right siblings independently](https://dabeng.github.io/react-orgchart/#/toggle-sibs-resp)

- [Fetch the entire hierarchy from a remote source](https://dabeng.github.io/react-orgchart/#/ajax-datasource)

- [Load relatives on demand](https://dabeng.github.io/react-orgchart/#/ondemand-loading-data)

![Load relatives on demand](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

- [Customize a node with `createNode`](https://dabeng.github.io/react-orgchart/#/option-createNode)

- [Export the chart as PNG](https://dabeng.github.io/react-orgchart/#/export-chart)

- [Export a chart containing portraits](https://dabeng.github.io/react-orgchart/#/export-chart-with-pictures)

![Export a chart containing portraits](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [Export the chart as PDF](https://dabeng.github.io/react-orgchart/#/export-chart-pdf)

- [Connect a chart to an OpenLayers map](https://dabeng.github.io/react-orgchart/#/integrate-map)

- [Add and remove nodes interactively](https://dabeng.github.io/react-orgchart/#/edit-chart)

- [Edit a chart with mixed horizontal and vertical branches](https://dabeng.github.io/react-orgchart/#/edit-hybrid-chart)

- [Change reporting lines by dragging nodes](https://dabeng.github.io/react-orgchart/#/drag-drop)

- [Save the current hierarchy with `getHierarchy()`](https://dabeng.github.io/react-orgchart/#/get-hierarchy)

- [Save the current hierarchy as flat records](https://dabeng.github.io/react-orgchart/#/get-flat-datasource)

- [Color-code nodes by CSS class](https://dabeng.github.io/react-orgchart/#/color-coded)

- [Switch to vertical layout from a given level](https://dabeng.github.io/react-orgchart/#/vertical-level)

- [Collapse selected branches initially](https://dabeng.github.io/react-orgchart/#/default-collapsed)

- [Expand descendants to a given depth](https://dabeng.github.io/react-orgchart/#/expand-to-given-depth)

- [Refresh the chart with new data or options](https://dabeng.github.io/react-orgchart/#/reload-data)

- [Render a custom node template](https://dabeng.github.io/react-orgchart/#/custom-template)

- [Place a node at a specific level](https://dabeng.github.io/react-orgchart/#/level-offset)

![Place a node at a specific level](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [Use different widths for individual nodes](https://dabeng.github.io/react-orgchart/#/nodes-of-different-widths)

![Use different widths for individual nodes](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [Adapt the chart to a narrow viewport](https://dabeng.github.io/react-orgchart/#/responsive-design)

- [Drag nodes in a hybrid chart](https://dabeng.github.io/react-orgchart/#/drag-drop-hybrid-chart)

- [Arrange only selected branches vertically](https://dabeng.github.io/react-orgchart/#/data-prop-hybrid)

![Arrange only selected branches vertically](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [Replace built-in icons](https://dabeng.github.io/react-orgchart/#/custom-icons)

- [Pack a branch with many children into a compact layout](https://dabeng.github.io/react-orgchart/#/data-prop-compact)

![Pack a branch with many children into a compact layout](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [Draw a family tree with spouse groups](https://dabeng.github.io/react-orgchart/#/family-tree)

![Draw a family tree with spouse groups](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [Build the same family tree from flat records](https://dabeng.github.io/react-orgchart/#/family-tree-with-flat-datasource)

- [Add custom property tags to a family tree](https://dabeng.github.io/react-orgchart/#/familytree-custom-properties)

![Add custom property tags to a family tree](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [Navigate the chart with a minimap](https://dabeng.github.io/react-orgchart/#/minimap)

![Navigate the chart with a minimap](https://dabeng.github.io/OrgChart/img/minimap.png)

- [Center the chart on the selected node](https://dabeng.github.io/react-orgchart/#/center-on-selected-node)

- [Filter the chart by node name](https://dabeng.github.io/react-orgchart/#/filter-node)

- [Highlight a reporting path](https://dabeng.github.io/react-orgchart/#/report-path)

- [Highlight parents, children or siblings](https://dabeng.github.io/react-orgchart/#/get-related-nodes)

- [Combine hybrid layout, depth, sibling toggles and navigation](https://dabeng.github.io/react-orgchart/#/options-hybrid-navigation)

- [Combine compact layout, drop rules, pan and zoom](https://dabeng.github.io/react-orgchart/#/options-compact-drag)

- [Combine horizontal layout, custom fields, templates and icons](https://dabeng.github.io/react-orgchart/#/options-horizontal-template)

- [Combine bottom-to-top layout, navigation and PDF export](https://dabeng.github.io/react-orgchart/#/options-export-navigation)

### How to start up demos locally

Run these commands from the repository root. Vite prints the local URL.

```sh
npm ci
npm start
```

### Expand/collapse regression tests

To run the browser tests, install Chromium once with `npx playwright install chromium`.

```sh
npm run test:e2e -- test/e2e/examples.spec.ts -g "collapse"
```

### Family tree regression tests

Run the targeted unit and integration checks for grouped family editing and snapshots.

```sh
npm run test:unit
npm run test:integration -- -t family
```

## Usage

### Instantiation Statement

```tsx
import { useRef } from 'react';
import OrgChart, { type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const team = { id: 'manager', name: 'Lao Lao', title: 'Director', children: [
  { id: 'engineering', name: 'Su Miao', title: 'Engineering' }
] };

export function Directory() {
  const chart = useRef<ChartHandle>(null);
  return <>
    <OrgChart ref={chart} data={team} nodeContent="title" pan zoom minimap />
    <button onClick={() => console.log(chart.current?.getFlatDatasource())}>Get records</button>
  </>;
}
```

### Structure of Datasource

`data` accepts a nested object, unordered flat `parent_id` rows, grouped family arrays, `{ nodes, edges }`, or an HTML `<ul>`. Flat rows require one root, unique IDs and existing parents. Numeric zero is valid; string and numeric forms of an ID match. Empty rows render an empty chart. Nested records and child arrays are copied: editing one chart does not change the supplied tree or another chart. Keep the data reference stable to retain edits. Replacing `data` explicitly starts a new tree.

| Input | Shape |
| --- | --- |
| Tree | `{ id: 'ops', name: 'Operations', children: [{ id: 'support', name: 'Support' }] }` |
| Flat rows | `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`. The root has `parent_id: null` or omits it. IDs use `nodeId`; invalid IDs, duplicate IDs, orphaned rows and cycles are rejected. |
| Family | `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`. Each inner array groups household members; descendants belong to the member whose `children` contains them. |
| HTML list | Pass the actual `HTMLUListElement`, not a selector or HTML string. The root `li` and nested lists supply node records. |

#### Flat Arrays with `parent_id`

```tsx
const rows = [
  { id: 2, parent_id: 0, name: 'Engineering' },
  { id: 0, parent_id: null, name: 'Company' },
];

<OrgChart data={rows} />;
```

A grouped datasource uses an array of households. To convert stored family rows, see the [family converter example](../demo/examples/family-tree-with-flat-datasource/groupFamilies.ts).

```tsx
const family = [[
  { id: 'alex', name: 'Alex' },
  { id: 'sam', name: 'Sam', children: [[{ id: 'lee', name: 'Lee' }]] },
]];

<OrgChart data={family} />;
```

### Data Props

| Field | Purpose |
| --- | --- |
| `id` | Default identity field; override with `nodeId`. Use unique IDs for edits and persistence. |
| `name`, `title` | Default title field and a common field for the optional second line. Set `nodeContent="title"` to show it. |
| `children` | Child records or grouped families. |
| `parent_id`, `family_id` | Flat parent relationship and family-group identifier. `family_id` alone is not converted automatically. |
| `className`, `outsider` | Add a node CSS class or mark a member from outside a family group. |
| `collapsed`, `hybrid`, `compact` | Initially hide children, select vertical arrangement, or select compact arrangement. |
| Custom fields | Available to callbacks. The level-offset demo reads `levelOffset` in `createNode`; the variable-width demo uses CSS. |

The root is level 1. `visibleLevel={false}` initially shows one level, `true` uses the default (999), and `0` hides the initial nodes. `collapsed` hides a node's child layer. `hybrid` and `verticalLevel` take precedence over `compact`. Family members share a household, but each subtree belongs to its individual parent. `getHierarchy()` preserves groups, while `getFlatDatasource()` returns `parent_id` and generated `family_id` fields.

Default title and content fields render as text. Prefer JSX for templates, e.g. `nodeTemplate={person => <strong>{String(person.name)}</strong>}`. For source compatibility, a **string returned by `nodeTemplate` is trusted HTML**, not escaped text. Never construct it from unsanitized user input. `createNode(element, data)` runs on mount before hover controls are created. `initCompleted(chart)` runs after mounting. Hover or keyboard focus exposes controls. Controls accept Enter and Space, and selection survives pointer leave.

### Options

See [exported types](../src/library/types.ts). Only `data` is required; `—` means unset.

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| `data` | `DataSource` | required | Source in one of the formats above. |
| `dataFormat` | `auto`, `tree`, `graph` | `auto` | Detect the data shape, preserve tree records with graph-like fields, or require a graph. |
| `edgeTypes` | `Record<string, EdgeType>` | — | Graph legend labels and `solid` or `dashed` strokes keyed by edge `kind`. |
| `nodeId`, `nodeTitle`, `nodeContent` | string | `id`, `name`, — | Fields for the DOM ID, title and optional second line. |
| `nodeTemplate` | `(data, { hasChildren }) => ReactNode` | — | Replaces the default node content. `hasChildren` can also indicate a shared family control. Strings are trusted HTML; use JSX for untrusted data. |
| `createNode`, `initCompleted` | `(element, data) => void`, `(chart) => void` | — | Per-node mount hook and post-mount chart hook. Both receive native elements; `createNode` runs before hover controls exist. |
| `direction` | `t2b`, `b2t`, `l2r`, `r2l` | `t2b` | Top-to-bottom, bottom-to-top, left-to-right or right-to-left. |
| `visibleLevel` | nonnegative integer or boolean | `999` | Initial depth: root = 1, `true` = 999, `false` = 1, `0` hides all initial nodes. |
| `verticalLevel`, `compact` | number; boolean or `(data) => boolean` | — | Start vertical layout at a level (for example, 3), or use compact layout for all or selected branches. Vertical layout takes precedence. |
| `toggleSiblingsResp` | boolean | `false` | Each side control toggles only its own siblings. |
| `pan`, `zoom`, `minimap` | boolean | `false` each | Background drag, chart wheel/pinch zoom, and overview navigation. The minimap wheel works even with `zoom={false}`. |
| `zoomoutLimit`, `zoominLimit` | number | `0.5`, `7` | Inclusive scale bounds. Both must be finite and positive, in ascending order (equality allowed); invalid bounds throw `RangeError`. |
| `draggable`, `drag` | boolean | disabled | Enable node drag-and-drop; `draggable` takes precedence when both are set together. |
| `sortableSiblings` | boolean | `false` | Allow before/after drops between siblings. Enable `draggable` as well for center drops that reparent a branch. |
| `dropCriteria` | `(draggedNode, oldParent, dropZone) => boolean` | — | Receives native nodes (old parent can be `null`). Return `false` to reject the target. |
| `icons` | partial icon class map | built-in `oci` classes | Override individual classes: `theme`, `parentNode`, `expandToUp`, `collapseToDown`, `collapseToLeft`, `expandToRight`, `backToCompact`, `backToLoose`, `collapsed`, `expanded`, `spinner`. |
| `exportButton`, `exportButtonName` | boolean, string | `false`, `Export` | Show and label the built-in download button. |
| `exportFilename`, `exportFileextension`, `exportScale` | string, `png` or `pdf`, number | `OrgChart`, `png`, `2` | Base name without extension, default format and canvas resolution multiplier; nonpositive scale falls back to 1. |
| `chartClass`, `className`, `style` | string, string, `CSSProperties` | empty, —, — | Class on the chart; class and style on its container. |
| `ref` | `Ref<ChartHandle>` | — | Receives the handle after commit and clears on unmount. |

### Methods

#### Data and lifecycle contracts

Call methods on `chart.current` after commit. Its read-only `chart` and `chartContainer` properties expose the rendered `.orgchart` and its container and may be `null`. Pass native `.node` elements from that chart, not IDs or records. Reacquire elements after a rebuild or a structural edit.

Only `init`, `destroy` and `setOptions` return the handle. Unless a return value is documented, other methods return `void`. Read snapshots synchronously, and check `typeof snapshot !== "string"` before saving. Fetch remote data in application code, then provide a new `data` value or call `addChildren` or `addAncestors`. Expand/collapse does not fetch automatically.

Use a node element from the chart, then save the updated snapshot:

```tsx
const api = chart.current;
const parent = api?.chart?.querySelector<HTMLElement>('.node[id="engineering"]');
if (api && parent) {
  api.addChildren(parent, [{ id: 'platform', name: 'Platform' }]);
  const snapshot = api.getHierarchy(true);
  if (typeof snapshot !== 'string') console.log(snapshot);
}
```

#### API reference

#### init(options?)

Rebuild with an optional `Partial<ChartOptions>` and return the handle. Use it to resume rendering after `destroy()`.

#### setOptions(patch) / setOptions(key, value)

Apply a patch or set a single option. Returns the handle. Pan, zoom, minimap, zoom bounds and export name, format and scale update in place; structural options can rebuild the chart. Changed React props can override imperative settings.

#### destroy()

Clear the rendered chart and release its resources. Returns the handle. React unmount does this automatically.

#### attachMinimap()

Create the minimap. Prefer the `minimap` prop for persistent enablement.

#### detachMinimap()

Remove the minimap without changing the datasource.

#### updateMinimap(forceRefresh?)

Refresh the minimap synchronously. Pass `true` to redraw preview nodes as well.

#### addAncestors(data, parentId)

Attach the current root beneath `parentId` in the new ancestor tree.

#### addDescendants(data, parent)

Append child records or family groups to the specified parent. The datasource comes before the parent element.

#### addParent(node, parent)

Insert one parent record above the supplied node.

#### addSiblings(node, siblings, position?)

Add sibling records or family groups. For an ordinary root, pass a new parent record with new peers in its `children` instead of a sibling array.

#### addChildren(node, children)

Append child records or family groups. Pass the parent element first.

#### removeNodes(node)

Remove a node and its descendants. Removing the root of an ordinary tree clears the chart.

#### moveNode(node, newParent)

Reparent a branch. Returns `true` on success or `false` if invalid or rejected by `dropCriteria`. No need to enable `draggable`.

#### getHierarchy(includeData?)

Return IDs and children by default, or full records with `true`. Includes loaded hidden nodes and preserves family groups. Returns a diagnostic string if absent, empty, or missing required IDs.

#### getFlatDatasource()

Return depth-first records with current `parent_id` (`null` for roots) and generated `family_id` for family data. Omits `children`, `level` and `parentId`; returns the same diagnostic strings as `getHierarchy()`.

#### getNodeState(node, relation?)

Return `{ exist, visible }` for a loaded relation, or the node itself when omitted. This is logical visibility, not screen intersection.

#### getRelatedNodes(node, relation)

Pass `parent`, `children`, or `siblings`. `parent` returns an element or `null`; the other relations return element arrays.

#### getParent(node)

Return the direct parent element, or `null`.

#### getChildren(node)

Return direct child elements, not all descendants.

#### getSiblings(node)

Return sibling elements, excluding the node itself.

#### hideParent(node)

Hide the loaded parent relation without deleting any records.

#### showParent(node)

Show the loaded parent relation without requesting remote data.

#### hideChildren(node)

Collapse the loaded child branch; snapshots still include those records.

#### showChildren(node)

Show immediate loaded children; this does not start a network request.

#### hideSiblings(node, side?)

Hide both sibling sides when `side` is omitted. Pass `left` or `right` to limit the operation.

#### showSiblings(node, side?)

Show siblings on the requested side, or both sides when omitted.

#### expandToDepth(depth)

Rebuild to show a nonnegative integer depth. The root is 1; 0 hides all initial nodes. Invalid depths throw `RangeError`.

#### setChartScale(chart, multiplier, anchor?)

Pass the rendered chart element and a positive relative multiplier (`1.2` = +20%). The optional `{ x, y }` viewport anchor defaults to the container center.

#### export(filename?, extension?)

Export the visible chart using the corresponding props as defaults. Returns `false` when busy or unavailable, otherwise `Promise<HTMLCanvasElement>`. Failures dispatch `export-error.orgchart` and reject.

#### exportPNG(canvas, filename)

Download an existing canvas as PNG. Pass a basename without extension. Returns `void`.

#### exportPDF(canvas, filename, scale?)

Download an existing canvas as PDF. Scale defaults to 1; loads jsPDF on demand and returns `Promise<void>`.

### Events

The component does not expose custom React event props such as `onNodeDrop`. Use native `addEventListener` with the full event name on the chart or a stable ancestor. Events bubble; a listener on an ancestor survives chart rebuilds. On mount, the chart schedules `init.orgchart` in a microtask; use `initCompleted` if you only need a callback with the mounted element.

| Event | When and what to read |
| --- | --- |
| `init.orgchart` | After chart mount; `event.target` is the chart. |
| `show-children.orgchart`, `hide-children.orgchart` | The node's edge controls toggle a loaded relation. Replace `children` with `parent` or `siblings` as needed. |
| `nodedrop.orgchart` | Before an interactive node move. `detail` contains `draggedNode`, `dragZone` (old parent) and `dropZone` (new parent). `preventDefault()` cancels the move. |
| `otherdropped.orgchart` | An external draggable item was dropped; read `detail.draggedItem` and `detail.dropZone`. |
| `change.orgchart` | After a successful structural edit. Removing the ordinary root dispatches from the container; other edits dispatch from the chart. Read the current state with a snapshot method. |
| `export-error.orgchart` | `export()` failed; read `detail.error` and handle the rejected promise. |

```tsx
// Inside Directory; import useEffect from React.
useEffect(() => {
  const container = chart.current?.chartContainer;
  if (!container) return;
  const onChange = () => console.log(chart.current?.getHierarchy(true));
  container.addEventListener('change.orgchart', onChange);
  return () => container.removeEventListener('change.orgchart', onChange);
}, []);
```

### Tips

Use `className` and `style` on the React component for the **container**; `chartClass` applies to the **chart**. Override `--oc-line-color`, `--oc-hover-color`, `--oc-control-color`, `--oc-control-hover-color`, `--oc-node-width`, `--oc-row-height` and `--oc-duration` on `.orgchart` to customize the paper theme. The stylesheet respects reduced motion.

PNG export loads `html2canvas`; PDF also loads `jsPDF`. Cross-origin images need `crossOrigin="anonymous"` and a server that permits CORS.

#### Migrating from 1.x

This is a new major version. Import the package root and the stylesheet instead of the old Babel `dist/ChartContainer` path. Replace `datasource` with `data`, `containerClass` with `className`, and `NodeTemplate` with `nodeTemplate={data => <YourNode nodeData={data} />}`. Use React event handlers on your template or `createNode` for application-specific selection. The old RxJS selection service and React 16/CRA demo application are not part of this package.

## Browser Compatibility

Use a current version of Chrome, Edge, Firefox, or Safari. Internet Explorer is not supported. The automated Playwright suite checks Chromium at desktop and narrow viewport widths.
