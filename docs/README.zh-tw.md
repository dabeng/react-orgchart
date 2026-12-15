![React OrgChart](../cover.png)

# React OrgChart [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../LICENSE) [![npm version](https://img.shields.io/npm/v/@dabeng/react-orgchart)](https://www.npmjs.com/package/@dabeng/react-orgchart)

[简体中文](./README.zh-cn.md) | [English](./README.md)

適用於 React 19 的組織圖元件，沿用 OrgChart 9 的版面配置與互動約定。階層結構由 React 算繪，支援緊湊分支與家庭分組。不依賴 `orgchart`、jQuery 或 RxJS；React 和 React DOM 為同儕相依套件，PNG 與 PDF 算繪器按需載入。

**其他版本:** [原生 TypeScript](https://github.com/dabeng/OrgChart) · [原生 JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Angular](https://github.com/dabeng/angular-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart)

## 寫在前面的話

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用巢狀表格呈現階層，[OrgChart](https://github.com/dabeng/OrgChart) 延續這個想法，改用巢狀清單與原生 DOM 互動。React 版透過 React 元件呈現階層，並保留核心版面與互動。

## 功能特性

- 支援巢狀 JSON、無序扁平記錄、HTML 清單與依家庭分組的家譜。
- 支援四種方向、垂直分支與緊湊版面。
- 透過展開收合、平移、縮放與小地圖瀏覽大圖。
- 支援編輯與拖放，可儲存為階層資料或扁平記錄。
- 使用 JSX 自訂節點，並將可見圖表匯出為 PNG 或 PDF。

## 9.0 新功能

傳入 `{ nodes, edges }` 即可呈現多位主管管理同一位員工的有向無環圖（DAG）。卡片及 JSX 範本仍由 React 算繪，每位員工只出現一次，位於其最深層的主管下方。圖形模式使用 SVG 繪製連線；樹狀圖及家譜仍使用 CSS 連線。

```tsx
const data = {
  nodes: ['研發', '交付', '小林'].map(id => ({ id, name: id })),
  edges: [{ from: '研發', to: '小林' }, { from: '交付', to: '小林', kind: 'project' }],
};
<OrgChart ref={chart} data={data} edgeTypes={{ project: { label: '專案交付', lineStyle: 'dashed' } }} />;
```

只要仍有一條展開的路徑，共同部屬就保持可見。允許多個根節點及孤立節點。ID 依 `nodeId` 判定；重複的 ID 或連線、未知端點、循環，以及帶有 `children` 或 `parent_id` 的圖形節點都會被拒絕。`dataFormat="auto"` 自動辨識；若既有樹狀資料含有同名自訂欄位，可指定 `"tree"`；指定 `"graph"` 則只接受圖形資料。圖形模式僅支援由上而下的配置，不支援垂直或緊湊分支、拖放及同層排序。

| `chart.current` 方法 | 用途 |
| --- | --- |
| `getGraph()` / `getEdges({ from?, to?, kind? })` | 僅供圖形使用。依輸入順序傳回資料副本，包含已收合的關係；多個篩選條件須同時成立。修改關係後以 `init({ data })` 重新載入。圖形模式的樹狀匯出會傳回提示字串。 |
| `getParents(node)` | 取得所有主管；沒有唯一主管時，`getParent(node)` 會傳回 `null`。 |
| `updateNode(id, patch)` | 就地更新一般欄位，傳回原卡片或 `null`。不可更改識別、結構或配置欄位。不會再次呼叫 `createNode`；可監聽向上傳遞的 `update.orgchart` 事件，讀取 `detail.node` 及 `detail.data`。 |
| `addSiblings(node, batch, 'before' \| 'after')` | 在指定節點之前或之後插入一批同層節點，保留順序且不拆散家庭群組；省略位置時維持原有行為。 |

樹狀圖可使用 `sortableSiblings` 開啟滑鼠及觸控排序，搭配 `draggable` 時拖曳至卡片中央還可更換主管。排序時，可取消的 `nodedrop.orgchart` 事件會提供 `detail.position`。

**鍵盤與主題：** 按 Tab 聚焦卡片，再按 Tab 移至控制項，以 Enter 或空白鍵展開、收合。移開游標不會移除鍵盤聚焦的控制項。紙張預設為綠色；可在祖先元素設定 `data-oc-theme="red"` 或 `"blue"`，或使用範例頁的 **Theme** 選單。切換配色不會重建圖表。可用 `--oc-node-background`、`--oc-selected-color`、`--oc-line-color` 自訂卡片、選取狀態及連線。

**範例：** [多位主管](https://dabeng.github.io/react-orgchart/#/multi-parent)、[矩陣式組織](https://dabeng.github.io/react-orgchart/#/matrix-reporting)、[分層配置](https://dabeng.github.io/react-orgchart/#/layered-layout)、[跨區域管理](https://dabeng.github.io/react-orgchart/#/global-reporting)、[合資持股](https://dabeng.github.io/react-orgchart/#/joint-ventures)、[組織調整時間軸](https://dabeng.github.io/react-orgchart/#/reorg-timeline)、[服務支援](https://dabeng.github.io/react-orgchart/#/service-coverage)、[零件清單](https://dabeng.github.io/react-orgchart/#/bicycle-parts)、[方向鍵導覽](https://dabeng.github.io/react-orgchart/#/keyboard-navigation)、[就地更新](https://dabeng.github.io/react-orgchart/#/update-node)、[同層插入](https://dabeng.github.io/react-orgchart/#/insert-siblings)、[同層排序](https://dabeng.github.io/react-orgchart/#/sort-siblings)。

## 安裝

需要 React 19 與 React DOM 19。安裝時明確指定 9.0.0，避免裝到舊的 1.x，再依「使用」中的範例匯入樣式。

```sh
npm install @dabeng/react-orgchart@9.0.0
```

## 開發

使用 Node.js 24 以上版本，不必另外在相鄰目錄簽出參考實作。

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

`build` 在 `dist/` 產生可發佈的 ESM、CSS 及 TypeScript 宣告；`build:demo` 將正式站點輸出到 `build/`。端對端測試涵蓋 58 個範例和 React 入口；相容性測試以原版 Cypress 測試驗證 React 實作。`npm test` 會執行單元、整合、端對端及相容性四組測試。

## [線上範例](https://dabeng.github.io/react-orgchart/)

桌面版左側是範例目錄，右側顯示可操作的圖表、資料檢查器與可複製的 **Source code**。窄螢幕可點選 **Demos** 開啟目錄。下圖用來說明 OrgChart 系列共用的圖表版面。

原始碼面板只顯示獨立的 React 元件（`demo/examples/<id>/Example.tsx`）及其支援檔案。將這些檔案放進已安裝 `@dabeng/react-orgchart` 的 React 19 + Vite 應用程式的同一目錄，再算繪 `<Example />`。需要頭像、圖示字型或地圖的範例會在面板註明。`Demo.tsx` 將範例設定和資料接到互動預覽；工作台、編輯器與檢查器不是獨立元件的相依項目，也不會出現在原始碼分頁中。編輯範例檔案後執行 `npm start`，不必先產生原始碼。

選取節點可檢查其階層、扁平記錄、回報路徑或關係狀態。**Datasource** 可用 JSON 替換輸入（ID 必須有效且唯一）。工具列可操作目前圖表，編輯器支援新增、移動及移除分支；**Reload data** 可還原範例。編輯僅保留於目前範例，不會寫入分享連結。遠端與按需範例以 HTTP 讀取隨站點提供的 JSON。地圖底圖需要連線，辦公室座標與頭像則為本機資源。

- [繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/react-orgchart/#/10000-nodes)

![繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 清單建立組織圖](https://dabeng.github.io/react-orgchart/#/ul-datasource)

- [用本機 JSON 建立組織圖](https://dabeng.github.io/react-orgchart/#/local-datasource)

- [載入含 `parent_id` 的扁平記錄](https://dabeng.github.io/react-orgchart/#/flat-datasource)

- [平移與縮放組織圖](https://dabeng.github.io/react-orgchart/#/pan-zoom)

- [由下而上繪製](https://dabeng.github.io/react-orgchart/#/bottom2top)

- [由左至右繪製](https://dabeng.github.io/react-orgchart/#/left2right)

- [由右至左繪製](https://dabeng.github.io/react-orgchart/#/right2left)

- [分別展開與收合左右同層節點](https://dabeng.github.io/react-orgchart/#/toggle-sibs-resp)

- [從遠端資料來源取得完整階層](https://dabeng.github.io/react-orgchart/#/ajax-datasource)

- [按需載入相關節點](https://dabeng.github.io/react-orgchart/#/ondemand-loading-data)

![按需載入相關節點](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

- [用 `createNode` 自訂節點](https://dabeng.github.io/react-orgchart/#/option-createNode)

- [將組織圖匯出為 PNG](https://dabeng.github.io/react-orgchart/#/export-chart)

- [匯出含頭像的組織圖](https://dabeng.github.io/react-orgchart/#/export-chart-with-pictures)

![匯出含頭像的組織圖](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [將組織圖匯出為 PDF](https://dabeng.github.io/react-orgchart/#/export-chart-pdf)

- [將組織圖與 OpenLayers 地圖連動](https://dabeng.github.io/react-orgchart/#/integrate-map)

- [互動式新增與移除節點](https://dabeng.github.io/react-orgchart/#/edit-chart)

- [編輯橫向與縱向混排的組織圖](https://dabeng.github.io/react-orgchart/#/edit-hybrid-chart)

- [拖放節點以調整隸屬關係](https://dabeng.github.io/react-orgchart/#/drag-drop)

- [用 `getHierarchy()` 儲存目前階層](https://dabeng.github.io/react-orgchart/#/get-hierarchy)

- [將目前階層儲存為扁平記錄](https://dabeng.github.io/react-orgchart/#/get-flat-datasource)

- [用 CSS 類別為節點上色](https://dabeng.github.io/react-orgchart/#/color-coded)

- [從指定階層改為垂直排列](https://dabeng.github.io/react-orgchart/#/vertical-level)

- [預先收合指定分支](https://dabeng.github.io/react-orgchart/#/default-collapsed)

- [將後代節點展開至指定深度](https://dabeng.github.io/react-orgchart/#/expand-to-given-depth)

- [用新資料或選項更新組織圖](https://dabeng.github.io/react-orgchart/#/reload-data)

- [使用自訂節點範本](https://dabeng.github.io/react-orgchart/#/custom-template)

- [將節點放在特定階層](https://dabeng.github.io/react-orgchart/#/level-offset)

![將節點放在特定階層](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [設定不同的節點寬度](https://dabeng.github.io/react-orgchart/#/nodes-of-different-widths)

![設定不同的節點寬度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [讓組織圖適應窄螢幕](https://dabeng.github.io/react-orgchart/#/responsive-design)

- [在混合配置中拖放節點](https://dabeng.github.io/react-orgchart/#/drag-drop-hybrid-chart)

- [只將選定的分支垂直排列](https://dabeng.github.io/react-orgchart/#/data-prop-hybrid)

![只將選定的分支垂直排列](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [用 Font Awesome 替換內建圖示](https://dabeng.github.io/react-orgchart/#/custom-icons)

- [緊密排列含有大量子節點的分支](https://dabeng.github.io/react-orgchart/#/data-prop-compact)

![緊密排列含有大量子節點的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [繪製包含配偶群組的家譜](https://dabeng.github.io/react-orgchart/#/family-tree)

![繪製包含配偶群組的家譜](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [從扁平記錄建立同一棵家譜樹](https://dabeng.github.io/react-orgchart/#/family-tree-with-flat-datasource)

- [在家譜中顯示自訂欄位標籤](https://dabeng.github.io/react-orgchart/#/familytree-custom-properties)

![在家譜中顯示自訂欄位標籤](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地圖瀏覽組織圖](https://dabeng.github.io/react-orgchart/#/minimap)

![用小地圖瀏覽組織圖](https://dabeng.github.io/OrgChart/img/minimap.png)

- [將選取的節點置中](https://dabeng.github.io/react-orgchart/#/center-on-selected-node)

- [依名稱篩選節點](https://dabeng.github.io/react-orgchart/#/filter-node)

- [標示隸屬路徑](https://dabeng.github.io/react-orgchart/#/report-path)

- [標示父節點、子節點或同層節點](https://dabeng.github.io/react-orgchart/#/get-related-nodes)

- [搭配混合配置、展開深度、同層切換與導覽](https://dabeng.github.io/react-orgchart/#/options-hybrid-navigation)

- [搭配緊密配置、拖放規則、平移與縮放](https://dabeng.github.io/react-orgchart/#/options-compact-drag)

- [搭配橫向配置、自訂欄位、範本與圖示](https://dabeng.github.io/react-orgchart/#/options-horizontal-template)

- [搭配由下而上配置、導覽與 PDF 匯出](https://dabeng.github.io/react-orgchart/#/options-export-navigation)

### 在本機執行範例

在儲存庫根目錄執行下列指令，開啟 Vite 顯示的網址。

```sh
npm ci
npm start
```

### 展開與收合迴歸測試

執行瀏覽器測試前，先用 `npx playwright install chromium` 安裝 Chromium。

```sh
npm run test:e2e -- test/e2e/examples.spec.ts -g "collapse"
```

### 家譜迴歸測試

執行家譜編輯與快照相關的單元、整合測試。

```sh
npm run test:unit
npm run test:integration -- -t family
```

## 使用

### 實例化組織結構圖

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
    <button onClick={() => console.log(chart.current?.getFlatDatasource())}>取得記錄</button>
  </>;
}
```

### 資料來源結構

`data` 接受巢狀物件、未排序的 `parent_id` 扁平記錄、家庭分組陣列、`{ nodes, edges }` 關係圖或 HTML `<ul>`。扁平記錄必須有且只有一個根節點，ID 必須唯一，父節點必須存在。數字 `0` 是有效的 ID；同一 ID 的字串與數字形式視為相同。空陣列會顯示空圖。巢狀記錄與子節點陣列會被複製，因此編輯某張圖不會修改傳入的資料或其他圖表。保持資料參照不變可保留編輯；替換 `data` 會建立新圖表。

#### 含 `parent_id` 的扁平記錄

```tsx
const rows = [
  { id: 2, parent_id: 0, name: 'Engineering' },
  { id: 0, parent_id: null, name: 'Company' },
];

<OrgChart data={rows} />;
```

依家庭分組的資料使用二維陣列。扁平家譜記錄的轉換方式請參閱[家譜轉換範例](../demo/examples/family-tree-with-flat-datasource/groupFamilies.ts)。

```tsx
const family = [[
  { id: 'alex', name: 'Alex' },
  { id: 'sam', name: 'Sam', children: [[{ id: 'lee', name: 'Lee' }]] },
]];

<OrgChart data={family} />;
```

### 資料屬性

| 欄位 | 用途 |
| --- | --- |
| `id` | 預設識別欄位，可用 `nodeId` 更換。編輯與儲存建議使用唯一 ID。 |
| `name`、`title` | 預設標題欄位及常用說明欄位；設定 `nodeContent="title"` 才顯示說明。 |
| `children` | 子節點記錄或家庭群組。 |
| `parent_id`、`family_id` | 扁平父節點關係與家庭群組識別；不會自動轉換 `family_id`。 |
| `className`、`outsider` | 加入節點 CSS 類別，或標記家庭群組的外來成員。 |
| `collapsed`、`hybrid`、`compact` | 初始收合子節點、垂直排列或緊湊排列。 |
| 自訂欄位 | 可在回呼中讀取。階層偏移範例透過 `createNode` 讀取 `levelOffset`，不同寬度範例則使用 CSS。 |

根節點是第 1 層。`visibleLevel={false}` 初始顯示一層，`true` 使用預設值 999，`0` 初始隱藏所有節點。`collapsed` 隱藏節點的子層級。`hybrid` 與 `verticalLevel` 優先於 `compact`。家庭成員共用同一群組，但各子樹仍屬於自己的父節點。`getHierarchy()` 保留分組，`getFlatDatasource()` 傳回 `parent_id` 和產生的 `family_id` 欄位。

預設的標題和內容欄位會以純文字呈現。建議用 JSX 定義範本，例如 `nodeTemplate={person => <strong>{String(person.name)}</strong>}`。為了相容舊寫法，**`nodeTemplate` 傳回的字串視為可信任的 HTML，不會轉義**，請勿以未經清理的使用者輸入組合範本。`createNode(element, data)` 在掛載時、建立游標停駐控制項前執行；`initCompleted(chart)` 在掛載完成後執行。游標停駐或鍵盤聚焦時會顯示控制項。控制項支援 Enter 和空白鍵，游標移開後仍保留選取狀態。

### 選項

只有 `data` 必填，詳細簽名見 [TypeScript 型別](../src/library/types.ts)。

| Prop | 預設值與用途 |
| --- | --- |
| `data`、`nodeId`、`nodeTitle`、`nodeContent` | 資料來源；ID、標題與第二行內容的欄位名稱分別預設為 `id`、`name`、未設定。 |
| `dataFormat`、`edgeTypes` | `auto` 自動辨識，也可指定 `tree` 或 `graph`。`edgeTypes` 依連線的 `kind` 設定圖例標籤及 `solid` / `dashed` 線型。 |
| `nodeTemplate`、`createNode`、`initCompleted` | 預設未設定。`nodeTemplate(data, { hasChildren })` 回傳 React 節點（字串視為可信 HTML）；`createNode(element, data)` 在節點掛載時呼叫；`initCompleted(chart)` 在圖表掛載後呼叫。家譜共用的子節點控制項也會使 `hasChildren` 為 `true`。 |
| `direction`、`visibleLevel` | 預設 `t2b`，另有 `b2t`、`l2r`、`r2l`。初始深度預設 `999`，可使用非負整數或布林值，根為第 1 層。 |
| `verticalLevel`、`compact`、`toggleSiblingsResp` | 指定垂直排列起始層；用布林值或 `(data) => boolean` 選擇緊湊分支；是否分別切換同層節點的左右側，預設 `false`。 |
| `pan`、`zoom`、`minimap` | 均預設 `false`。背景拖曳、滾輪或雙指縮放、小地圖巡覽；小地圖滾輪不受 `zoom` 限制。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7`，包含邊界；須為有限正數且下限不得超過上限，否則擲出 `RangeError`。 |
| `draggable`、`drag`、`dropCriteria` | 預設關閉；同時傳入時 `draggable` 優先。`dropCriteria(draggedNode, oldParent, dropZone)` 接收 DOM 元素（舊父節點可為 `null`），回傳 `false` 可拒絕目標。 |
| `sortableSiblings` | 預設 `false`。允許拖曳到同層節點之前或之後；同時啟用 `draggable` 後，拖曳到節點中央可更換父節點。 |
| `chartClass`、`icons` | 圖表類別預設空白；可覆寫部分圖示，未指定者保留內建 `oci` 類別。鍵名見[完整選項表](README.md#options)。 |
| `exportButton`、`exportButtonName` | `false`、`Export`；控制匯出按鈕與其文字。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `OrgChart`、`png`、`2`；檔名不含副檔名，格式也可為 `pdf`，倍率決定畫布解析度。 |
| `ref`、`className`、`style` | 預設未設定；分別為 `Ref<ChartHandle>`、容器類別及容器的行內樣式。 |

### 方法

#### 資料與生命週期契約

`chart` 和 `chartContainer` 提供原生 DOM 元素。傳入方法的元素應屬於同一張圖表。呼叫 `init`、變更結構設定或將節點移到另一個父節點後，請重新取得元素參照。

控制物件在 React 提交後可用。未註明回傳值的操作回傳 `void`。可同步讀取快照；儲存前先確認 `typeof snapshot !== "string"`。遠端載入由應用程式執行，再透過 `data`、`addChildren` 或 `addAncestors` 更新圖表。展開/收合不會發出請求。

從目前圖表取得節點元素，再讀取編輯後的快照：

```tsx
const api = chart.current;
const parent = api?.chart?.querySelector<HTMLElement>('.node[id="engineering"]');
if (api && parent) {
  api.addChildren(parent, [{ id: 'platform', name: 'Platform' }]);
  const snapshot = api.getHierarchy(true);
  if (typeof snapshot !== 'string') console.log(snapshot);
}
```

#### API 參考

#### init(options?)

傳入選填的部分 ChartOptions，重新呈現並回傳控制物件。可在 destroy 後呼叫；只有明確替換 data 才會換掉原資料。

#### setOptions(patch) / setOptions(key, value)

批次或逐項更新選項，回傳控制物件。平移、縮放、小地圖與檔案匯出參數可就地更新；結構設定可能重建。後續變更的 props 可覆寫設定。

#### destroy()

清除圖表並釋放資源，回傳控制物件。卸載時 React 自動清理；需要重新呈現時呼叫 init。

#### attachMinimap()

建立小地圖；需要持續啟用時建議繫結 minimap prop。

#### detachMinimap()

移除小地圖，不變更圖表資料。

#### updateMinimap(forceRefresh?)

同步更新小地圖；傳入 true 同時重繪預覽節點。

#### addAncestors(data, parentId)

將現有根節點接到新祖先樹中 parentId 對應的節點下。

#### addDescendants(data, parent)

向指定父節點追加子節點或家庭群組。資料在前、DOM 元素在後。

#### addParent(node, parent)

在傳入的節點上方插入一筆父記錄。

#### addSiblings(node, siblings, position?)

追加同層記錄或家庭群組。若 node 是一般樹根，傳入含新同層節點的父記錄，而不是同層陣列。

#### addChildren(node, children)

向 node 追加子節點或家庭群組；節點 DOM 元素放在第一位。

#### removeNodes(node)

移除該節點及其後代。移除一般樹根會清空圖表。

#### moveNode(node, newParent)

移動分支，成功回傳 true；無效或不符合 dropCriteria 時回傳 false。不需要啟用 draggable。

#### getHierarchy(includeData?)

回傳 IDs 與 children；傳入 true 可取得完整記錄。包含隱藏的已載入節點並保留家庭群組。圖表不存在、為空或缺少必要 ID 時回傳診斷字串。

#### getFlatDatasource()

回傳依深度優先排列的記錄，根的 parent_id 為 null。家譜有產生的 family_id；不含 children、level 或 parentId。失敗時回傳診斷字串。

#### getNodeState(node, relation?)

回傳 { exist, visible }；省略關係則查詢節點自身。visible 表示圖表狀態，不表示位於螢幕上。

#### getRelatedNodes(node, relation)

關係為 parent、children 或 siblings。parent 回傳 DOM 或 null，其餘回傳陣列。

#### getParent(node)

回傳直接父節點元素；沒有父節點時回傳 null。

#### getChildren(node)

回傳直接子節點元素陣列，不遞迴查找後代。

#### getSiblings(node)

回傳同層節點的 DOM 元素陣列，不包含自身。

#### hideParent(node)

隱藏已載入的父節點關係，不移除記錄。

#### showParent(node)

顯示已載入的父節點；不會向伺服器請求資料。

#### hideChildren(node)

收合目前子分支；仍保留已載入的資料。

#### showChildren(node)

顯示直接已載入的子節點；不會發出遠端請求。

#### hideSiblings(node, side?)

隱藏同層節點。side 可指定 left 或 right，省略時套用至兩側。

#### showSiblings(node, side?)

恢復指定側的同層節點；省略 side 時套用至兩側。

#### expandToDepth(depth)

依非負整數深度重建可見階層，根為 1、0 不顯示；不合法的深度會擲出 RangeError。

#### setChartScale(chart, multiplier, anchor?)

傳入已呈現的圖表元素與正數倍率，1.2 表示放大 20%。選填的視窗座標 { x, y } 預設為容器中心。

#### export(filename?, extension?)

匯出目前可見圖表，檔名與格式預設取自 props。忙碌或不可用時回傳 false，否則回傳 Promise<HTMLCanvasElement>；失敗時拒絕並派發 export-error.orgchart。

#### exportPNG(canvas, filename)

以指定檔名下載既有畫布，不含副檔名。回傳 void。

#### exportPDF(canvas, filename, scale?)

將既有畫布下載成 PDF。倍率預設為 1；按需載入 jsPDF，回傳 Promise<void>。

### 事件

在圖表或穩定的祖先元素上使用 `addEventListener()`，不透過 React `onNodeDrop` 等 props。祖先元素上的監聽器在圖表重建後仍有效。

| 事件 | 觸發時機與參數 |
| --- | --- |
| `init.orgchart` | 圖表掛載完成；`event.target` 為圖表。 |
| `show-children.orgchart`、`hide-children.orgchart` | 節點控制項展開或收合關係；`children` 可換成 `parent` 或 `siblings`。 |
| `nodedrop.orgchart` | 互動拖放移動前；`detail` 包含 `draggedNode`、`dragZone`（舊父節點）、`dropZone`（新父節點）。`preventDefault()` 可取消移動。 |
| `otherdropped.orgchart` | 外部項目放到節點上；讀取 `detail.draggedItem`、`detail.dropZone`。 |
| `change.orgchart` | 結構編輯成功後；移除一般樹根時從容器派發，其他編輯從圖表派發。使用快照方法取得結果。 |
| `export-error.orgchart` | `export()` 拒絕 Promise 時讀取 `detail.error`。 |

```tsx
// 放在 Directory 元件內；從 React 匯入 useEffect。
useEffect(() => {
  const container = chart.current?.chartContainer;
  if (!container) return;
  const onChange = () => console.log(chart.current?.getHierarchy(true));
  container.addEventListener('change.orgchart', onChange);
  return () => container.removeEventListener('change.orgchart', onChange);
}, []);
```

### 使用技巧

元件的 `className` 和 `style` 套用於**容器**，`chartClass` 套用於**圖表本身**。可在 `.orgchart` 上覆寫 `--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-node-width`、`--oc-row-height` 和 `--oc-duration` 來自訂紙張主題。樣式表會遵循系統的減少動態效果設定。

PNG 匯出會按需載入 `html2canvas`，PDF 也會載入 `jsPDF`。跨來源圖片需要 `crossOrigin="anonymous"`，且圖片伺服器必須允許 CORS。

#### 從 1.x 遷移

這是新的主要版本。請改從套件根路徑匯入元件及樣式，不再使用 Babel 建置的 `dist/ChartContainer` 路徑。將 `datasource` 改為 `data`、`containerClass` 改為 `className`、`NodeTemplate` 改為 `nodeTemplate={data => <YourNode nodeData={data} />}`。應用程式可在範本中使用 React 事件處理函式，或透過 `createNode` 自訂選取邏輯。舊版的 RxJS 選取服務和 React 16 / CRA 範例應用程式已不包含在套件中。

## 浏覽器兼容性檢查

請使用目前版本的 Chrome、Edge、Firefox 或 Safari；不支援 Internet Explorer。Playwright 自動化測試涵蓋 Chromium 的桌面與窄螢幕視窗。
