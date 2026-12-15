![React OrgChart](./cover.jpg)

# React OrgChart [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE) [![npm version](https://img.shields.io/npm/v/@dabeng/react-orgchart)](https://www.npmjs.com/package/@dabeng/react-orgchart)

[简体中文](./README.zh-cn.md) | [English](./README.md)

適用於 React 19 的 OrgChart 9.0.0。

**其他版本:** [TypeScript](https://github.com/dabeng/OrgChart) · [JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Vue](https://github.com/dabeng/vue-orgchart) · [Angular](https://github.com/dabeng/angular-orgchart)

## 能做什麼

- 用巢狀 JSON、含 `parent_id` 的扁平紀錄或 HTML 清單繪製組織圖，也支援分組家譜資料。
- 用 `{ nodes, edges }` 呈現矩陣匯報：同一人即使有多位主管，也只顯示一張卡片。
- 樹圖支援四種方向、垂直和緊湊版面；可用鍵盤展開分支，也可平移和縮放。
- 就地更新卡片、插入同層節點，或拖曳樹節點來更換主管及調整順序。多主管關係圖不支援拖曳編輯。
- 用 `nodeTemplate` 回傳 JSX，自訂卡片內容。
- 儲存樹狀資料，或用 `getGraph()` 取得含收合關係的完整圖資料；可將目前可見的圖表匯出為 PNG 或 PDF。

## [線上 API 文件](https://dabeng.github.io/react-orgchart/docs/zh-tw/) · [完整文件](./docs/README.zh-tw.md)

## [線上範例](https://dabeng.github.io/react-orgchart/)
