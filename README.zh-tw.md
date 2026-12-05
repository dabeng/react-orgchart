![React OrgChart](./cover.jpg)

# React OrgChart

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

適用於 React 19 的組織圖元件，沿用 OrgChart 8 的版面配置與互動約定。階層結構由 React 算繪，支援緊湊分支與家庭分組。不依賴 `orgchart`、jQuery 或 RxJS；React 和 React DOM 為同儕相依套件，PNG 與 PDF 算繪器按需載入。

[線上示範](https://dabeng.github.io/react-orgchart/) · [全部範例](https://dabeng.github.io/react-orgchart/demo/index.html)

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

## 資料與算繪

`data` 接受巢狀物件、未排序的 `parent_id` 扁平記錄、家庭分組陣列或 HTML `<ul>`。扁平記錄必須有且只有一個根節點，ID 必須唯一，父節點必須存在。數字 `0` 是有效的 ID；同一 ID 的字串與數字形式視為相同。空陣列會顯示空圖。巢狀記錄與子節點陣列會被複製，因此編輯某張圖不會修改傳入的資料或其他圖表。保持資料參照不變可保留編輯；替換 `data` 會建立新樹。

根節點是第 1 層。`visibleLevel={false}` 初始顯示一層，`true` 使用預設值 999，`0` 初始隱藏所有節點。`collapsed` 隱藏節點的子層級。`hybrid` 與 `verticalLevel` 優先於 `compact`。家庭成員共用同一群組，但各子樹仍屬於自己的父節點。`getHierarchy()` 保留分組，`getFlatDatasource()` 傳回 `parent_id` 和產生的 `family_id` 欄位。

預設的標題和內容欄位會以純文字呈現。建議用 JSX 定義範本，例如 `nodeTemplate={person => <strong>{String(person.name)}</strong>}`。為了相容舊寫法，**`nodeTemplate` 傳回的字串視為可信任的 HTML，不會轉義**，請勿以未經清理的使用者輸入組合範本。`createNode(element, data)` 在掛載時、建立游標停駐控制項前執行；`initCompleted(chart)` 在掛載完成後執行。游標停駐會顯示控制項，僅取得焦點則不會。控制項支援 Enter 和空白鍵，游標移開後仍保留選取狀態。

## 設定選項

| 類別 | 屬性 |
| --- | --- |
| 資料與範本 | `data`、`nodeId`（預設 `id`）、`nodeTitle`（預設 `name`）、`nodeContent`、`nodeTemplate`、`createNode`、`initCompleted`、`icons` |
| 版面配置 | `direction`（`t2b`、`b2t`、`l2r`、`r2l`）、`visibleLevel`、`verticalLevel`、`compact`（布林值或判定函式）、`chartClass`、`toggleSiblingsResp` |
| 巡覽 | `pan`、`zoom`、`minimap`、`zoominLimit`（7）、`zoomoutLimit`（0.5） |
| 編輯 | `draggable`、`drag`（別名；`draggable` 優先）、`dropCriteria(dragged, oldParent, target)` |
| 匯出 | `exportButton`、`exportButtonName`（`Export`）、`exportFilename`（`OrgChart`）、`exportFileextension`（`png` 或 `pdf`）、`exportScale`（2） |

元件的 `className` 和 `style` 套用於**容器**，`chartClass` 套用於**圖表本身**。可在 `.orgchart` 上覆寫 `--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-node-width`、`--oc-row-height` 和 `--oc-duration` 來自訂藍色主題。樣式表會遵循系統的減少動態效果設定。

## Ref API

`chart` 和 `chartContainer` 提供原生 DOM 元素。傳入方法的元素應屬於同一張圖表。呼叫 `init`、變更結構設定或將節點移到另一個父節點後，請重新取得元素參照。

| 類別 | 方法 |
| --- | --- |
| 生命週期 | `init(partialOptions?)`、`setOptions(partialOptions)` 或 `setOptions(name, value)`、`destroy()`；皆傳回圖表控制物件 |
| 查詢 | `getHierarchy(includeNodeData?)`、`getFlatDatasource()`、`getNodeState(node, relation?)`、`getRelatedNodes(node, relation)`、`getParent(node)`、`getChildren(node)`、`getSiblings(node)` |
| 編輯 | `addAncestors(data, parentId)`、`addDescendants(data, parent)`、`addParent(node, data)`、`addChildren(node, data)`、`addSiblings(node, data)`、`removeNodes(node)`、`moveNode(node, newParent)`（無效移動傳回 `false`） |
| 顯示與隱藏 | `hideParent(node)`、`showParent(node)`、`hideChildren(node)`、`showChildren(node)`、`hideSiblings(node, side?)`、`showSiblings(node, side?)`、`expandToDepth(depth)`（根節點為第 1 層） |
| 檢視 | `setChartScale(chart, multiplier, anchor?)`、`attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)` |
| 匯出 | `export(filename?, extension?)`、`exportPNG(canvas, filename)`、`exportPDF(canvas, filename, scale?)` |

關係可為 `parent`、`children` 或 `siblings`；`getNodeState` 傳回 `{ exist, visible }`。查詢父節點會傳回原生節點，不存在時傳回 `null`；查詢子節點或同層節點則傳回陣列。若沒有 ID，匯出階層時會傳回原版的診斷字串。`export()` 傳回解析為 Canvas 的 Promise，忙碌或無法使用時則傳回 `false`。失敗時會發送 `export-error.orgchart` 並拒絕 Promise。jsPDF 採按需載入，因此 `exportPDF` 也傳回 Promise。可在 `chart` 上監聽原生 `init.orgchart`、`show-*.orgchart`、`hide-*.orgchart` 與可取消的 `nodedrop.orgchart` 事件。React 卸載時會自動清除監聽器、觀察器和待處理的轉場。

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

`build` 在 `dist/` 產生可發佈的 ESM、CSS 及 TypeScript 宣告；`build:demo` 將正式站點輸出到 `build/`。端對端測試涵蓋 46 個範例和 React 入口；相容性測試以原版 Cypress 測試驗證 React 實作。`npm test` 會執行單元、整合、端對端及相容性四組測試。

## 範例工作台

工具列使用與 Vue 工作台相同的 Lucide 圖示，並套用 React 藍色。只有圖示的控制項皆有工具提示與無障礙名稱。頁首維持白底、深色標題和藍色版本標籤；標誌在桌面為 64 像素，窄螢幕為 30 像素。目錄、圖表控制項和選取分頁使用 React 藍色；資料檢查器和原始碼區使用中性灰色。樣式定義於 [`demo/workbench.css`](demo/workbench.css)。部門、回報路徑等範例資料仍使用各自的顏色區分。

首頁、`demo/index.html` 與原有的 46 個 `demo/<id>.html` 網址皆會開啟**原生 React 工作台**。切換範例時，瀏覽器分頁標題固定為 **React OrgChart**。側邊欄的搜尋提示包含範例總數。可透過目錄、`#/<id>` 或 `?demo=<id>` 選擇範例，也可分享直接連結。`home.html` 保留為小型獨立 JSX 範例。

原始碼面板只顯示獨立的 React 元件（`demo/examples/<id>/Example.tsx`）及其支援檔案。將這些檔案放進已安裝 `@dabeng/react-orgchart` 的 React 19 + Vite 應用程式的同一目錄，再算繪 `<Example />`。需要頭像、圖示字型或地圖的範例會在面板註明。`Demo.tsx` 將範例設定和資料接到互動預覽；工作台、編輯器與檢查器不是獨立元件的相依項目，也不會出現在原始碼分頁中。編輯範例檔案後執行 `npm start`，不必先產生原始碼。

選取節點可檢查其階層、扁平記錄、回報路徑或關係狀態。**Datasource** 可用 JSON 替換輸入（ID 必須有效且唯一）。工具列可操作目前圖表，編輯器支援新增、移動及移除分支；**Reload data** 可還原範例。編輯僅保留於目前範例，不會寫入分享連結。遠端與按需範例以 HTTP 讀取隨站點提供的 JSON。地圖底圖需要連線，辦公室座標與頭像則為本機資源。

Playwright 在 `/react-orgchart/` 路徑下建置並執行正式預覽，驗證 1200 與 390 像素寬度的直接連結。Cypress 啟動開發伺服器，預設使用已安裝的 Chrome；可透過 `CYPRESS_BROWSER` 指定其他已安裝的瀏覽器。

## 部署範例

安裝相依套件且具備 `origin` 推送權限後，執行 `npm run deploy:demo`。此指令會以 `/react-orgchart/` 為基礎路徑建置目前工作區，只將 `build/` 的內容推送到 `gh-pages` 分支。首次推送後，在 **Settings > Pages > Build and deployment** 選擇 **Deploy from a branch**、**gh-pages** 與 **/ (root)** 並儲存。日後執行相同指令即可，無須發佈 npm 套件。

## 發佈到 npm

在 npm 的 `@dabeng/react-orgchart` 設定中建立 GitHub Actions **Trusted Publisher**：擁有者為 `dabeng`，儲存庫為 `react-orgchart`，工作流程檔名為 `publish.yaml`。環境名稱留空，不需要 npm 權杖。

在包含工作流程、已更新且工作區乾淨的發佈分支上執行：

```sh
npm version patch
git push --follow-tags
```

視情況改用 `minor` 或 `major`。`npm version` 會建立版本提交及 `vX.Y.Z` 標籤。推送標籤會觸發工作流程，確認標籤與套件版本一致、執行單元及整合測試，再建置並發佈附帶來源證明的公開套件。此版本不得已存在於 npm。

## 從 1.x 遷移

這是新的主要版本。請改從套件根路徑匯入元件及樣式，不再使用 Babel 建置的 `dist/ChartContainer` 路徑。將 `datasource` 改為 `data`、`containerClass` 改為 `className`、`NodeTemplate` 改為 `nodeTemplate={data => <YourNode nodeData={data} />}`。應用程式可在範本中使用 React 事件處理函式，或透過 `createNode` 自訂選取邏輯。舊版的 RxJS 選取服務和 React 16 / CRA 範例應用程式已不包含在套件中。
