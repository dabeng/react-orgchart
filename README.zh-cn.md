![React OrgChart](./cover.jpg)

# React OrgChart

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

适用于 React 19 的组织结构图组件，沿用 OrgChart 8 的布局与交互约定。层级结构由 React 渲染，支持紧凑分支与家庭分组。不依赖 `orgchart`、jQuery 或 RxJS；React 和 React DOM 是对等依赖，PNG 和 PDF 渲染器按需加载。

[在线演示](https://dabeng.github.io/react-orgchart/) · [全部示例](https://dabeng.github.io/react-orgchart/demo/index.html)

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

## 数据与渲染

`data` 支持嵌套对象、无序的 `parent_id` 扁平记录、家庭分组数组或 HTML `<ul>`。扁平记录必须有且仅有一个根节点，ID 必须唯一，父节点必须存在。数字 `0` 是合法 ID；同一 ID 的字符串和数字形式视为相同。空数组渲染空图。嵌套记录和子节点数组会被复制，因此编辑一个图表不会修改传入的数据或其他图表。保持数据引用不变可保留编辑；替换 `data` 会创建新树。

根节点为第 1 层。`visibleLevel={false}` 初始显示一层，`true` 使用默认值 999，`0` 初始隐藏所有节点。`collapsed` 隐藏节点的子层级。`hybrid` 和 `verticalLevel` 优先于 `compact`。家庭成员共享分组，但每个子树仍归属于各自的父节点。`getHierarchy()` 保留分组，`getFlatDatasource()` 返回 `parent_id` 和生成的 `family_id` 字段。

默认的标题和内容字段按纯文本渲染。推荐使用 JSX 定义模板，例如 `nodeTemplate={person => <strong>{String(person.name)}</strong>}`。为兼容旧写法，**`nodeTemplate` 返回的字符串会作为可信 HTML 渲染，不会进行转义**，不要用未经清理的用户输入拼接模板。`createNode(element, data)` 在挂载时、创建悬停控件前执行，`initCompleted(chart)` 在挂载完成后执行。控件在鼠标悬停时显示，仅聚焦不会显示；控件支持 Enter 和空格键，指针移开后选中状态仍保留。

## 配置选项

| 类别 | 属性 |
| --- | --- |
| 数据与模板 | `data`、`nodeId`（默认 `id`）、`nodeTitle`（默认 `name`）、`nodeContent`、`nodeTemplate`、`createNode`、`initCompleted`、`icons` |
| 布局 | `direction`（`t2b`、`b2t`、`l2r`、`r2l`）、`visibleLevel`、`verticalLevel`、`compact`（布尔值或判定函数）、`chartClass`、`toggleSiblingsResp` |
| 导航 | `pan`、`zoom`、`minimap`、`zoominLimit`（7）、`zoomoutLimit`（0.5） |
| 编辑 | `draggable`、`drag`（别名；`draggable` 优先）、`dropCriteria(dragged, oldParent, target)` |
| 导出 | `exportButton`、`exportButtonName`（`Export`）、`exportFilename`（`OrgChart`）、`exportFileextension`（`png` 或 `pdf`）、`exportScale`（2） |

组件的 `className` 和 `style` 作用于**容器**，`chartClass` 作用于**图表本身**。可以在 `.orgchart` 上覆盖 `--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-node-width`、`--oc-row-height` 和 `--oc-duration` 来自定义蓝色主题。样式表会遵循系统的减少动态效果设置。

## Ref API

`chart` 和 `chartContainer` 提供原生 DOM 元素。方法参数应使用当前图表中的元素。调用 `init`、修改结构配置或将节点移到另一父节点后，应重新获取元素引用。

| 类别 | 方法 |
| --- | --- |
| 生命周期 | `init(partialOptions?)`、`setOptions(partialOptions)` 或 `setOptions(name, value)`、`destroy()`；均返回图表句柄 |
| 查询 | `getHierarchy(includeNodeData?)`、`getFlatDatasource()`、`getNodeState(node, relation?)`、`getRelatedNodes(node, relation)`、`getParent(node)`、`getChildren(node)`、`getSiblings(node)` |
| 编辑 | `addAncestors(data, parentId)`、`addDescendants(data, parent)`、`addParent(node, data)`、`addChildren(node, data)`、`addSiblings(node, data)`、`removeNodes(node)`、`moveNode(node, newParent)`（无效移动返回 `false`） |
| 显示与隐藏 | `hideParent(node)`、`showParent(node)`、`hideChildren(node)`、`showChildren(node)`、`hideSiblings(node, side?)`、`showSiblings(node, side?)`、`expandToDepth(depth)`（根节点为 1） |
| 视图 | `setChartScale(chart, multiplier, anchor?)`、`attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)` |
| 导出 | `export(filename?, extension?)`、`exportPNG(canvas, filename)`、`exportPDF(canvas, filename, scale?)` |

关系可以是 `parent`、`children` 或 `siblings`；`getNodeState` 返回 `{ exist, visible }`。查询父节点返回原生节点，不存在时返回 `null`；查询子节点或同级节点返回数组。缺少 ID 时，导出层级结构会返回原有的诊断字符串。`export()` 返回解析为 Canvas 的 Promise；忙碌或不可用时返回 `false`。失败时触发 `export-error.orgchart`，Promise 会被拒绝。由于 jsPDF 按需加载，`exportPDF` 也返回 Promise。在 `chart` 上可监听原生的 `init.orgchart`、`show-*.orgchart`、`hide-*.orgchart` 和可取消的 `nodedrop.orgchart` 事件。React 卸载时会自动清理监听器、观察器与待处理的过渡效果。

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

`build` 在 `dist/` 生成可发布的 ESM、CSS 和 TypeScript 声明；`build:demo` 将生产站点输出到 `build/`。端到端测试覆盖 46 个示例和 React 入口，兼容性测试用上游 Cypress 测试验证 React 实现。`npm test` 运行单元、集成、端到端和兼容性四套测试。

## 示例工作台

工具栏沿用 Vue 工作台的 Lucide 图标，并采用 React 蓝色。仅图标的控件有提示和无障碍名称。页眉使用白底、深色标题和蓝色版本标签；Logo 在桌面为 64 像素，窄屏为 30 像素。目录、图表控件和选中标签使用 React 蓝色；数据检查器和源码区使用中性灰色。样式定义在 [`demo/workbench.css`](demo/workbench.css)，示例中的部门、汇报路径等数据仍可用独立颜色区分。

首页、`demo/index.html` 和原有的 46 个 `demo/<id>.html` 地址均打开**原生 React 工作台**。切换示例时，浏览器标签页标题固定为 **React OrgChart**。侧栏搜索提示包含示例总数。可以通过目录、`#/<id>` 或 `?demo=<id>` 选择示例，也可以分享直接链接。`home.html` 保留为小型独立 JSX 示例。

源码面板只显示独立 React 组件（`demo/examples/<id>/Example.tsx`）及其支持文件。将文件放进已安装 `@dabeng/react-orgchart` 的 React 19 + Vite 应用的同一目录，然后渲染 `<Example />`。头像、图标字体或地图所需资源会在面板里注明。`Demo.tsx` 将示例配置和数据接入交互预览；工作台、编辑器和检查器都不是独立组件的依赖，也不作为源码标签显示。修改示例文件后，运行 `npm start` 即可预览，无需生成源码。

选中节点可查看层级、扁平记录、汇报路径或关系状态。**Datasource** 可用 JSON 替换输入（ID 必须合法且唯一）。工具栏控制实时图表，编辑器支持添加、移动和移除分支；**Reload data** 可恢复示例。编辑仅保留在当前示例中，不会写入分享链接。远程和按需示例通过 HTTP 请求随站点提供的 JSON。地图底图需要联网，办公地点坐标和头像使用本地资源。

Playwright 在 `/react-orgchart/` 下构建并运行生产预览，覆盖 1200 和 390 像素宽度的直接链接。Cypress 启动开发服务器，默认使用已安装的 Chrome；可通过 `CYPRESS_BROWSER` 指定其他已安装的浏览器。

## 部署示例

安装依赖并确认有 `origin` 的推送权限后，运行 `npm run deploy:demo`。命令以 `/react-orgchart/` 为基础路径构建当前工作区，只将 `build/` 的内容推送到 `gh-pages` 分支。首次推送后，在 **Settings > Pages > Build and deployment** 选择 **Deploy from a branch**、**gh-pages** 和 **/ (root)** 后保存。后续继续运行同一命令，无需发布 npm 包。

## 发布到 npm

在 `@dabeng/react-orgchart` 的 npm 设置中配置 GitHub Actions **Trusted Publisher**：所有者为 `dabeng`，仓库为 `react-orgchart`，工作流文件为 `publish.yaml`。环境名称留空，无需 npm 令牌。

在包含该工作流且已更新、工作区干净的发布分支上运行：

```sh
npm version patch
git push --follow-tags
```

按需用 `minor` 或 `major` 替换 `patch`。`npm version` 创建版本提交和 `vX.Y.Z` 标签。推送标签会触发工作流：校验标签与包版本一致，运行单元和集成测试，再构建并发布带来源证明的公开包。该版本不得已存在于 npm。

## 从 1.x 迁移

这是新的主版本。改为从包根路径导入组件及样式，不再使用 Babel 构建的 `dist/ChartContainer` 路径。将 `datasource` 改为 `data`，`containerClass` 改为 `className`，把 `NodeTemplate` 改为 `nodeTemplate={data => <YourNode nodeData={data} />}`。应用自己的选择逻辑可通过模板的 React 事件处理器或 `createNode` 实现。旧版 RxJS 选择服务和 React 16 / CRA 示例应用不再包含在包中。
