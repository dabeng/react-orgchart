![React OrgChart](../cover.png)

# React OrgChart [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../LICENSE) [![npm version](https://img.shields.io/npm/v/@dabeng/react-orgchart)](https://www.npmjs.com/package/@dabeng/react-orgchart)

[繁體中文](./README.zh-tw.md) | [English](./README.md)

适用于 React 19 的组织结构图组件，沿用 OrgChart 9 的布局与交互约定。层级结构由 React 渲染，支持紧凑分支与家庭分组。不依赖 `orgchart`、jQuery 或 RxJS；React 和 React DOM 是对等依赖，PNG 和 PDF 渲染器按需加载。

**其他版本:** [原生 TypeScript](https://github.com/dabeng/OrgChart) · [原生 JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Angular](https://github.com/dabeng/angular-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart)

## 写在前面的话

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用嵌套表格展示层级，[OrgChart](https://github.com/dabeng/OrgChart) 延续这一思路，改用嵌套列表和原生 DOM 交互。React 版以 React 组件渲染层级，并保留核心布局和交互。

## 功能特性

- 支持嵌套 JSON、乱序扁平记录、HTML 列表和按家庭分组的家谱。
- 支持四种方向、垂直分支和紧凑布局。
- 通过展开折叠、平移、缩放和小地图浏览大图。
- 支持编辑与拖放，可保存为层级数据或扁平记录。
- 使用 JSX 自定义节点，并将可见图表导出为 PNG 或 PDF。

## 9.0 新功能

传入 `{ nodes, edges }` 即可展示多位主管管理同一员工的有向无环图（DAG）。卡片及 JSX 模板仍由 React 渲染，每位员工只出现一次，排在其最深层的主管下方。图模式用 SVG 绘制连线；树形图和家谱仍用 CSS 连线。

```tsx
const data = {
  nodes: ['研发', '交付', '小林'].map(id => ({ id, name: id })),
  edges: [{ from: '研发', to: '小林' }, { from: '交付', to: '小林', kind: 'project' }],
};
<OrgChart ref={chart} data={data} edgeTypes={{ project: { label: '项目交付', lineStyle: 'dashed' } }} />;
```

只要还有一条展开的路径，共同下属就保持可见。允许多个根节点和孤立节点。ID 遵循 `nodeId`；重复 ID、重复连线、未知端点、环路，以及带 `children` 或 `parent_id` 的图节点都会被拒绝。`dataFormat="auto"` 自动识别；旧树形数据如有同名自定义字段，可指定 `"tree"`；指定 `"graph"` 则只接受图数据。图模式仅支持自上而下的布局，不支持垂直或紧凑分支、拖放或同级排序。

| `chart.current` 方法 | 作用 |
| --- | --- |
| `getGraph()` / `getEdges({ from?, to?, kind? })` | 仅用于图，按输入顺序返回数据副本，包含已折叠的关系；多个筛选条件须同时满足。修改关系后用 `init({ data })` 重新载入。图模式的树形导出返回提示字符串。 |
| `getParents(node)` | 返回全部主管；没有唯一主管时，`getParent(node)` 返回 `null`。 |
| `updateNode(id, patch)` | 就地更新普通字段，返回原卡片或 `null`。不能修改标识、结构或布局字段。不会再次执行 `createNode`；可监听冒泡事件 `update.orgchart`，读取 `detail.node` 和 `detail.data`。 |
| `addSiblings(node, batch, 'before' \| 'after')` | 在指定节点前后插入有序的一批同级节点，不拆散家庭分组；省略位置时沿用原有行为。 |

树形图可用 `sortableSiblings` 启用鼠标和触屏排序，与 `draggable` 合用时拖到卡片中央还可更改主管。排序时，可取消的 `nodedrop.orgchart` 事件会提供 `detail.position`。

**键盘与主题：** 按 Tab 聚焦卡片，再按 Tab 进入控件，按 Enter 或空格展开、折叠。移开鼠标不会移除键盘聚焦的控件。默认纸张主题为绿色；在祖先元素设置 `data-oc-theme="red"` 或 `"blue"`，或使用示例页的 **Theme** 选择器。切换配色不会重建图表。可用 `--oc-node-background`、`--oc-selected-color`、`--oc-line-color` 自定义卡片、选中状态与连线。

**示例：** [多位主管](https://dabeng.github.io/react-orgchart/#/multi-parent)、[矩阵汇报](https://dabeng.github.io/react-orgchart/#/matrix-reporting)、[分层布局](https://dabeng.github.io/react-orgchart/#/layered-layout)、[跨区域汇报](https://dabeng.github.io/react-orgchart/#/global-reporting)、[合资持股](https://dabeng.github.io/react-orgchart/#/joint-ventures)、[组织调整时间线](https://dabeng.github.io/react-orgchart/#/reorg-timeline)、[服务覆盖](https://dabeng.github.io/react-orgchart/#/service-coverage)、[零件清单](https://dabeng.github.io/react-orgchart/#/bicycle-parts)、[方向键导航](https://dabeng.github.io/react-orgchart/#/keyboard-navigation)、[就地更新](https://dabeng.github.io/react-orgchart/#/update-node)、[同级插入](https://dabeng.github.io/react-orgchart/#/insert-siblings)、[同级排序](https://dabeng.github.io/react-orgchart/#/sort-siblings)。

## 安装

需要 React 19 和 React DOM 19。安装时明确指定 9.0.0，避免装到旧的 1.x，再按「使用」中的示例导入样式。

```sh
npm install @dabeng/react-orgchart@9.0.0
```

## 开发

使用 Node.js 24 或更高版本，无需在相邻目录检出参考实现。

```sh
npm ci
npm start
npm run build
npm run build:demo
npm run typecheck
npm run test:unit
npm run test:integration
npx playwright install chromium
npm run test:e2e
npm run test:compat
npm test
```

`build` 在 `dist/` 生成可发布的 ESM、CSS 和 TypeScript 声明；`build:demo` 将生产站点输出到 `build/`。端到端测试覆盖 58 个示例和 React 入口，兼容性测试用上游 Cypress 测试验证 React 实现。`npm test` 运行单元、集成、端到端和兼容性四套测试。

## [在线示例](https://dabeng.github.io/react-orgchart/)

桌面端左侧是示例目录，右侧显示可操作的图表、数据检查器和可复制的 **Source code**。窄屏下点 **Demos** 打开目录。下图用于说明 OrgChart 系列共用的图表布局。

源码面板只显示独立 React 组件（`demo/examples/<id>/Example.tsx`）及其支持文件。将文件放进已安装 `@dabeng/react-orgchart` 的 React 19 + Vite 应用的同一目录，然后渲染 `<Example />`。头像、图标字体或地图所需资源会在面板里注明。`Demo.tsx` 将示例配置和数据接入交互预览；工作台、编辑器和检查器都不是独立组件的依赖，也不作为源码标签显示。修改示例文件后，运行 `npm start` 即可预览，无需生成源码。

选中节点可查看层级、扁平记录、汇报路径或关系状态。**Datasource** 可用 JSON 替换输入（ID 必须合法且唯一）。工具栏控制实时图表，编辑器支持添加、移动和移除分支；**Reload data** 可恢复示例。编辑仅保留在当前示例中，不会写入分享链接。远程和按需示例通过 HTTP 请求随站点提供的 JSON。地图底图需要联网，办公地点坐标和头像使用本地资源。

- [渲染包含 10,000 个节点的组织图](https://dabeng.github.io/react-orgchart/#/10000-nodes)

![渲染包含 10,000 个节点的组织图](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 列表生成组织图](https://dabeng.github.io/react-orgchart/#/ul-datasource)

- [用本地 JSON 生成组织图](https://dabeng.github.io/react-orgchart/#/local-datasource)

- [载入带 `parent_id` 的扁平记录](https://dabeng.github.io/react-orgchart/#/flat-datasource)

- [平移和缩放组织图](https://dabeng.github.io/react-orgchart/#/pan-zoom)

- [从下到上绘制](https://dabeng.github.io/react-orgchart/#/bottom2top)

- [从左到右绘制](https://dabeng.github.io/react-orgchart/#/left2right)

- [从右到左绘制](https://dabeng.github.io/react-orgchart/#/right2left)

- [分别展开和折叠左右同级节点](https://dabeng.github.io/react-orgchart/#/toggle-sibs-resp)

- [从远程数据源获取完整层级](https://dabeng.github.io/react-orgchart/#/ajax-datasource)

- [按需加载关联节点](https://dabeng.github.io/react-orgchart/#/ondemand-loading-data)

![按需加载关联节点](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

- [用 `createNode` 自定义节点](https://dabeng.github.io/react-orgchart/#/option-createNode)

- [将组织图导出为 PNG](https://dabeng.github.io/react-orgchart/#/export-chart)

- [导出带头像的组织图](https://dabeng.github.io/react-orgchart/#/export-chart-with-pictures)

![导出带头像的组织图](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [将组织图导出为 PDF](https://dabeng.github.io/react-orgchart/#/export-chart-pdf)

- [将组织图与 OpenLayers 地图联动](https://dabeng.github.io/react-orgchart/#/integrate-map)

- [交互式添加和删除节点](https://dabeng.github.io/react-orgchart/#/edit-chart)

- [编辑横向与纵向混排的组织图](https://dabeng.github.io/react-orgchart/#/edit-hybrid-chart)

- [拖放节点以调整汇报关系](https://dabeng.github.io/react-orgchart/#/drag-drop)

- [用 `getHierarchy()` 保存当前层级](https://dabeng.github.io/react-orgchart/#/get-hierarchy)

- [将当前层级保存为扁平记录](https://dabeng.github.io/react-orgchart/#/get-flat-datasource)

- [用 CSS 类给节点分类着色](https://dabeng.github.io/react-orgchart/#/color-coded)

- [从指定层级改为垂直布局](https://dabeng.github.io/react-orgchart/#/vertical-level)

- [初始折叠指定分支](https://dabeng.github.io/react-orgchart/#/default-collapsed)

- [将后代节点展开到指定深度](https://dabeng.github.io/react-orgchart/#/expand-to-given-depth)

- [用新数据或选项刷新组织图](https://dabeng.github.io/react-orgchart/#/reload-data)

- [使用自定义节点模板](https://dabeng.github.io/react-orgchart/#/custom-template)

- [将节点放在特定层级](https://dabeng.github.io/react-orgchart/#/level-offset)

![将节点放在特定层级](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [设置不同的节点宽度](https://dabeng.github.io/react-orgchart/#/nodes-of-different-widths)

![设置不同的节点宽度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [让组织图适应窄屏](https://dabeng.github.io/react-orgchart/#/responsive-design)

- [在混合布局中拖放节点](https://dabeng.github.io/react-orgchart/#/drag-drop-hybrid-chart)

- [只垂直排列选定的分支](https://dabeng.github.io/react-orgchart/#/data-prop-hybrid)

![只垂直排列选定的分支](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [替换内置图标](https://dabeng.github.io/react-orgchart/#/custom-icons)

- [紧凑排列含有大量子节点的分支](https://dabeng.github.io/react-orgchart/#/data-prop-compact)

![紧凑排列含有大量子节点的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [绘制包含配偶分组的家谱](https://dabeng.github.io/react-orgchart/#/family-tree)

![绘制包含配偶分组的家谱](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [从扁平记录构建同一棵家谱树](https://dabeng.github.io/react-orgchart/#/family-tree-with-flat-datasource)

- [在家谱中显示自定义属性标签](https://dabeng.github.io/react-orgchart/#/familytree-custom-properties)

![在家谱中显示自定义属性标签](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地图浏览组织图](https://dabeng.github.io/react-orgchart/#/minimap)

![用小地图浏览组织图](https://dabeng.github.io/OrgChart/img/minimap.png)

- [将选中的节点居中显示](https://dabeng.github.io/react-orgchart/#/center-on-selected-node)

- [按名称筛选节点](https://dabeng.github.io/react-orgchart/#/filter-node)

- [突出显示汇报路径](https://dabeng.github.io/react-orgchart/#/report-path)

- [突出显示父、子或同级节点](https://dabeng.github.io/react-orgchart/#/get-related-nodes)

- [搭配混合布局、展开深度、同级切换与导航](https://dabeng.github.io/react-orgchart/#/options-hybrid-navigation)

- [搭配紧凑布局、拖放规则、平移和缩放](https://dabeng.github.io/react-orgchart/#/options-compact-drag)

- [搭配横向布局、自定义字段、模板和图标](https://dabeng.github.io/react-orgchart/#/options-horizontal-template)

- [搭配自下而上布局、导航与 PDF 导出](https://dabeng.github.io/react-orgchart/#/options-export-navigation)

### 在本地运行示例

在仓库根目录执行以下命令，打开 Vite 输出的地址。

```sh
npm ci
npm start
```

### 展开与折叠回归测试

执行浏览器测试前，先用 `npx playwright install chromium` 安装 Chromium。

```sh
npm run test:e2e -- test/e2e/examples.spec.ts -g "collapse"
```

### 家谱回归测试

运行家谱编辑和快照相关的单元、集成测试。

```sh
npm run test:unit
npm run test:integration -- -t family
```

## 使用

### 实例化组织结构图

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
    <button onClick={() => console.log(chart.current?.getFlatDatasource())}>获取记录</button>
  </>;
}
```

### 数据源结构

`data` 支持嵌套对象、无序的 `parent_id` 扁平记录、家庭分组数组、`{ nodes, edges }` 关系图或 HTML `<ul>`。扁平记录必须有且仅有一个根节点，ID 必须唯一，父节点必须存在。数字 `0` 是合法 ID；同一 ID 的字符串和数字形式视为相同。空数组渲染空图。嵌套记录和子节点数组会被复制，因此编辑一个图表不会修改传入的数据或其他图表。保持数据引用不变可保留编辑；替换 `data` 会创建新图表。

#### 带 `parent_id` 的扁平记录

```tsx
const rows = [
  { id: 2, parent_id: 0, name: 'Engineering' },
  { id: 0, parent_id: null, name: 'Company' },
];

<OrgChart data={rows} />;
```

按家庭分组的数据使用二维数组。扁平家谱记录的转换方法见[家谱转换示例](../demo/examples/family-tree-with-flat-datasource/groupFamilies.ts)。

```tsx
const family = [[
  { id: 'alex', name: 'Alex' },
  { id: 'sam', name: 'Sam', children: [[{ id: 'lee', name: 'Lee' }]] },
]];

<OrgChart data={family} />;
```

### 数据属性

| 字段 | 用途 |
| --- | --- |
| `id` | 默认标识字段，可用 `nodeId` 更换。编辑和存档建议使用唯一 ID。 |
| `name`、`title` | 默认标题字段及常用说明字段；设置 `nodeContent="title"` 才显示说明。 |
| `children` | 子节点记录或家庭分组。 |
| `parent_id`、`family_id` | 扁平父节点关系和家庭分组标识；不会自动转换 `family_id`。 |
| `className`、`outsider` | 添加节点 CSS 类，或标记家庭分组的外来成员。 |
| `collapsed`、`hybrid`、`compact` | 初始折叠子节点、垂直排列或紧凑排列。 |
| 自定义字段 | 可在回调中读取。层级偏移示例通过 `createNode` 读取 `levelOffset`，不同宽度示例则使用 CSS。 |

根节点为第 1 层。`visibleLevel={false}` 初始显示一层，`true` 使用默认值 999，`0` 初始隐藏所有节点。`collapsed` 隐藏节点的子层级。`hybrid` 和 `verticalLevel` 优先于 `compact`。家庭成员共享分组，但每个子树仍归属于各自的父节点。`getHierarchy()` 保留分组，`getFlatDatasource()` 返回 `parent_id` 和生成的 `family_id` 字段。

默认的标题和内容字段按纯文本渲染。推荐使用 JSX 定义模板，例如 `nodeTemplate={person => <strong>{String(person.name)}</strong>}`。为兼容旧写法，**`nodeTemplate` 返回的字符串会作为可信 HTML 渲染，不会进行转义**，不要用未经清理的用户输入拼接模板。`createNode(element, data)` 在挂载时、创建悬停控件前执行，`initCompleted(chart)` 在挂载完成后执行。控件在鼠标悬停或键盘聚焦时显示；控件支持 Enter 和空格键，指针移开后选中状态仍保留。

### 选项

只有 `data` 必填，具体签名见 [TypeScript 类型](../src/library/types.ts)。

| Prop | 默认值与用途 |
| --- | --- |
| `data`、`nodeId`、`nodeTitle`、`nodeContent` | 数据源；ID、标题和第二行内容的字段名分别默认为 `id`、`name`、未设置。 |
| `dataFormat`、`edgeTypes` | `auto` 自动识别，也可指定 `tree` 或 `graph`。`edgeTypes` 按连线的 `kind` 设置图例标签和 `solid` / `dashed` 线型。 |
| `nodeTemplate`、`createNode`、`initCompleted` | 默认未设置。`nodeTemplate(data, { hasChildren })` 返回 React 节点（字符串作为可信 HTML 插入）；`createNode(element, data)` 在节点挂载时调用；`initCompleted(chart)` 在图表挂载后调用。家谱共享的子节点控件也会使 `hasChildren` 为 `true`。 |
| `direction`、`visibleLevel` | 默认 `t2b`；还有 `b2t`、`l2r`、`r2l`。初始深度默认 `999`，可用非负整数或布尔值，根为第 1 层。 |
| `verticalLevel`、`compact`、`toggleSiblingsResp` | 指定垂直布局起始层；用布尔值或 `(data) => boolean` 选择紧凑分支；同级节点的左右控件是否独立切换，默认 `false`。 |
| `pan`、`zoom`、`minimap` | 均默认 `false`。背景拖动、滚轮或双指缩放、小地图导航；小地图的滚轮不受 `zoom` 限制。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7`，含边界；须为有限正数，下限不大于上限，否则抛 `RangeError`。 |
| `draggable`、`drag`、`dropCriteria` | 默认关闭；同时传入时 `draggable` 优先。`dropCriteria(draggedNode, oldParent, dropZone)` 接收 DOM 元素（旧父节点可为 `null`），返回 `false` 拒绝目标。 |
| `sortableSiblings` | 默认 `false`。允许拖到同级节点之前或之后；同时启用 `draggable` 后，拖到节点中央可更换父节点。 |
| `chartClass`、`icons` | 图表类名默认为空；图标可部分覆盖，未指定项保留内置 `oci` 类。键名见[选项完整表](README.md#options)。 |
| `exportButton`、`exportButtonName` | `false`、`Export`；控制导出按钮及其文字。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `OrgChart`、`png`、`2`；文件名不带扩展名，格式也可为 `pdf`，倍率控制画布分辨率。 |
| `ref`、`className`、`style` | 默认未设置；分别为 `Ref<ChartHandle>`、容器类名和容器内联样式。 |

### 方法

#### 数据与生命周期契约

`chart` 和 `chartContainer` 提供原生 DOM 元素。方法参数应使用当前图表中的元素。调用 `init`、修改结构配置或将节点移到另一父节点后，应重新获取元素引用。

句柄在 React 提交后可用。未注明返回值的操作返回 `void`。快照可同步读取；保存前先确认 `typeof snapshot !== "string"`。远程加载由应用执行，再通过 `data`、`addChildren` 或 `addAncestors` 更新图表。展开/折叠不发起请求。

从当前图表获取节点元素，再读取编辑后的快照：

```tsx
const api = chart.current;
const parent = api?.chart?.querySelector<HTMLElement>('.node[id="engineering"]');
if (api && parent) {
  api.addChildren(parent, [{ id: 'platform', name: 'Platform' }]);
  const snapshot = api.getHierarchy(true);
  if (typeof snapshot !== 'string') console.log(snapshot);
}
```

#### API 参考

#### init(options?)

传入可选的部分 ChartOptions，重新渲染并返回句柄。可在 destroy 后调用；只有显式替换 data 才会换掉原数据。

#### setOptions(patch) / setOptions(key, value)

批量或逐项更新选项，返回句柄。平移、缩放、小地图和文件导出参数可原地更新；结构配置可能重建。后续变化的 props 可覆盖设置。

#### destroy()

清空渲染并释放资源，返回句柄。卸载时 React 自动清理；需要再次渲染时调用 init。

#### attachMinimap()

创建小地图；持续启用建议绑定 minimap prop。

#### detachMinimap()

移除小地图，不修改图表数据。

#### updateMinimap(forceRefresh?)

同步刷新小地图；传入 true 同时重绘预览节点。

#### addAncestors(data, parentId)

把现有根接到新祖先树内 parentId 对应的节点下。

#### addDescendants(data, parent)

向指定父节点追加子节点或家庭组。注意数据在前、DOM 元素在后。

#### addParent(node, parent)

在所传节点上方插入一个父记录。

#### addSiblings(node, siblings, position?)

追加同级记录或家庭组。若 node 是普通树根，传入含新同级节点的父记录，而不是同级数组。

#### addChildren(node, children)

向 node 追加子节点或家庭组；节点 DOM 元素放在第一位。

#### removeNodes(node)

移除该节点及其后代。移除普通树根会清空图表。

#### moveNode(node, newParent)

移动分支，成功返回 true；无效或不满足 dropCriteria 时返回 false。无需启用 draggable。

#### getHierarchy(includeData?)

返回 IDs 和 children；传 true 返回完整记录。包括隐藏的已加载节点，保留家庭组。图表不存在、为空或缺少必要 ID 时返回诊断字符串。

#### getFlatDatasource()

返回深度优先记录，根的 parent_id 为 null。家谱有生成的 family_id；不含 children、level 或 parentId。失败时返回诊断字符串。

#### getNodeState(node, relation?)

返回 { exist, visible }；省略关系则查询节点自身。visible 表示图表状态，不代表位于屏幕上。

#### getRelatedNodes(node, relation)

关系为 parent、children 或 siblings。parent 返回 DOM 或 null，其余返回数组。

#### getParent(node)

返回直接父节点元素；没有父节点时返回 null。

#### getChildren(node)

返回直接子节点元素数组，不递归查找后代。

#### getSiblings(node)

返回同级节点的 DOM 元素数组，不包含自身。

#### hideParent(node)

隐藏已加载的父节点关系，不删除记录。

#### showParent(node)

显示已加载的父节点；不会向服务器请求数据。

#### hideChildren(node)

收起当前子分支；已加载的数据仍保留。

#### showChildren(node)

显示直接已加载的子节点；不会发起远程请求。

#### hideSiblings(node, side?)

隐藏同级节点。side 可指定 left 或 right，省略时作用于两侧。

#### showSiblings(node, side?)

恢复指定侧的同级节点；省略 side 时作用于两侧。

#### expandToDepth(depth)

按非负整数深度重建可见层，根为 1、0 不显示；非法深度抛出 RangeError。

#### setChartScale(chart, multiplier, anchor?)

传入渲染后的图表元素和正数倍率，1.2 表示放大 20%。可选视口坐标 { x, y } 默认为容器中心。

#### export(filename?, extension?)

导出当前可见图表，文件名和格式默认取 props。忙碌或不可用时返回 false，否则返回 Promise<HTMLCanvasElement>；失败时拒绝并派发 export-error.orgchart。

#### exportPNG(canvas, filename)

以指定文件名下载已有画布，不带后缀。返回 void。

#### exportPDF(canvas, filename, scale?)

把已有画布下载为 PDF。倍率默认 1；按需加载 jsPDF，返回 Promise<void>。

### 事件

在图表或稳定的祖先元素上使用 `addEventListener()`，不通过 React `onNodeDrop` 等 props。祖先上的监听器在图表重建后仍有效。

| 事件 | 触发条件与参数 |
| --- | --- |
| `init.orgchart` | 图表挂载完成；`event.target` 为图表。 |
| `show-children.orgchart`、`hide-children.orgchart` | 节点控件展开或折叠关系；`children` 可换成 `parent` 或 `siblings`。 |
| `nodedrop.orgchart` | 交互拖放移动前；`detail` 包含 `draggedNode`、`dragZone`（旧父节点）、`dropZone`（新父节点）。`preventDefault()` 取消移动。 |
| `otherdropped.orgchart` | 外部项目放到节点上；读取 `detail.draggedItem`、`detail.dropZone`。 |
| `change.orgchart` | 结构编辑成功后；删除普通树根时从容器派发，其他编辑从图表派发。用快照方法读取结果。 |
| `export-error.orgchart` | `export()` 拒绝 Promise 时读取 `detail.error`。 |

```tsx
// 放在 Directory 组件内；从 React 导入 useEffect。
useEffect(() => {
  const container = chart.current?.chartContainer;
  if (!container) return;
  const onChange = () => console.log(chart.current?.getHierarchy(true));
  container.addEventListener('change.orgchart', onChange);
  return () => container.removeEventListener('change.orgchart', onChange);
}, []);
```

### 使用技巧

组件的 `className` 和 `style` 作用于**容器**，`chartClass` 作用于**图表本身**。可以在 `.orgchart` 上覆盖 `--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-node-width`、`--oc-row-height` 和 `--oc-duration` 来自定义纸张主题。样式表会遵循系统的减少动态效果设置。

PNG 导出按需加载 `html2canvas`，PDF 还会加载 `jsPDF`。跨域图片需要 `crossOrigin="anonymous"`，图片服务器也必须允许 CORS。

#### 从 1.x 迁移

这是新的主版本。改为从包根路径导入组件及样式，不再使用 Babel 构建的 `dist/ChartContainer` 路径。将 `datasource` 改为 `data`，`containerClass` 改为 `className`，把 `NodeTemplate` 改为 `nodeTemplate={data => <YourNode nodeData={data} />}`。应用自己的选择逻辑可通过模板的 React 事件处理器或 `createNode` 实现。旧版 RxJS 选择服务和 React 16 / CRA 示例应用不再包含在包中。

## 浏览器兼容性检查

请使用当前版本的 Chrome、Edge、Firefox 或 Safari；不支持 Internet Explorer。Playwright 自动化测试覆盖 Chromium 的桌面和窄屏视口。
