const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Demo-C1CTBhDU.js","assets/library-lICEDSBM.js","assets/preload-helper-l7sMcNqA.js","assets/library-BwrFbonx.css","assets/useDemo-BLf2ILGo.js","assets/Demo-CFRsNoc_.js","assets/Demo-pdT-vTf1.js","assets/Demo-Dsvb91F3.js","assets/Demo-C5Yr1RFv.js","assets/Demo-Bsizn6w_.css","assets/Demo-BmMN-hAM.js","assets/Demo-wF8vtb8N.js","assets/Demo-CoIDMLy1.js","assets/Demo-CwsIdvL6.js","assets/Demo-C9ZADAlk.js","assets/Demo-CWDhMMkA.js","assets/Demo-U1-ftQdJ.js","assets/Demo-BKzxniup.js","assets/Demo-C_T5uGzM.js","assets/Demo-CEsJpY7b.js","assets/Demo-CswmOqqQ.js","assets/Demo-CD7rTWgr.js","assets/Demo-DT4ER2Cy.js","assets/Demo-wrZAPpwY.js","assets/Demo-wWr46sND.js","assets/Demo-BT6k1ee1.js","assets/Demo-ANQbkOS-.js","assets/Demo-BuCnZN3D.js","assets/Demo-g35Fsyvl.css","assets/Demo-NcsFLGiL.js","assets/Demo-BIW-GRIK.js","assets/Demo-BkzwShWF.js","assets/Demo-CVjP-zK-.css","assets/Demo-DPjJCjiq.js","assets/Demo-CzlMkJwi.css","assets/Demo-CFLFEIf_.js","assets/Demo-B7dGsL0U.js","assets/Demo-9nxI9pd7.js","assets/Demo-Dp6WGhMo.js","assets/Demo-CJIBN1ww.js","assets/Demo-BlyYS-Aa.css","assets/Demo-D9ERiF9Q.js","assets/Demo-DKxEZzgi.js","assets/Demo-CQ7CEtU6.js","assets/Demo-BwZx35kP.css","assets/Demo-CX0TP91u.js","assets/Demo-DQGgg2jo.css","assets/Demo-ClOHKvJn.js","assets/Demo-D4Oxy8DG.css","assets/Demo-7fvPuO7c.js","assets/Demo-BQ6ZDEyo.js","assets/Demo-Cn-33gN_.js","assets/Demo-pegdtlYl.js","assets/Demo-CT8Rtf__.css","assets/Demo-Dd3EtLE6.js","assets/Demo-B_MvUbP-.js","assets/Demo-Cn6FD-zr.js","assets/Demo-e8DvkiCw.js","assets/Demo-DEJIHV7R.js"])))=>i.map(i=>d[i]);
import{a as e,n as t,r as n,t as r}from"./preload-helper-l7sMcNqA.js";var i=e(),a=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase();function o(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:a(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var s=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},c=e=>{let t=s(e);return t.charAt(0).toUpperCase()+t.slice(1)},l=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),u={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function d(e){return e!=null}function f(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??u.width,a=e.size??e.height??u.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],f=t.includeDefaultClasses===!1?l(...c):l(`lucide`,...s,...c),p=t.absoluteStrokeWidth?Number(t.strokeWidth??u[`stroke-width`])*Number(e.size??e.width??u.width)/Number(t.size??t.width??u.width):t.strokeWidth??u[`stroke-width`];return[`svg`,{...Object.entries(u).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&d(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&d(t.width)&&{[r(`width`)]:t.width},...`height`in t&&d(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:p,...f&&{[r(`class`)]:f},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function p(e,t={}){return f(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var m=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},h=(0,i.createContext)({}),g=()=>(0,i.useContext)(h),_=(0,i.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:a,absoluteStrokeWidth:o,nonScalingStroke:s,className:c=``,children:u,iconNode:d=[],icon:f={node:d,aliases:[],size:24},...h},_)=>{let{size:v=24,strokeWidth:y=2,absoluteStrokeWidth:b=!1,nonScalingStroke:x=!1,color:S=`currentColor`,className:C=``}=g()??{},w=!!u||m(h),[T,E,D=[]]=p(f,{color:e??S,width:n??t??v,height:r??t??v,strokeWidth:a??y,absoluteStrokeWidth:o??b,nonScalingStroke:s??x,className:l(C,c),hasA11yProp:w,attributes:h});return(0,i.createElement)(T,{ref:_,...E},[...D.map(([e,t])=>(0,i.createElement)(e,t)),...Array.isArray(u)?u:[u]])});function v(e,t=[],n=[]){let r=typeof e==`string`?o(e,t,n):e,a=(0,i.forwardRef)(({className:e,...t},n)=>(0,i.createElement)(_,{ref:n,icon:r,className:e,...t}));return r.name&&(a.displayName=c(r.name)),a}var y={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]};y.node;var b=v(y),x={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};x.node;var S=v(x),C={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};C.node;var w=v(C),T={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]};T.node;var E=v(T),D={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};D.node;var ee=v(D),O={name:`code`,size:24,node:[[`path`,{d:`m16 18 6-6-6-6`,key:`eg8j8`}],[`path`,{d:`m8 6-6 6 6 6`,key:`ppft3o`}]]};O.node;var te=v(O),k={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};k.node;var A=v(k),j={name:`expand`,size:24,node:[[`path`,{d:`m15 15 6 6`,key:`1s409w`}],[`path`,{d:`m15 9 6-6`,key:`ko1vev`}],[`path`,{d:`M21 16v5h-5`,key:`1ck2sf`}],[`path`,{d:`M21 8V3h-5`,key:`1qoq8a`}],[`path`,{d:`M3 16v5h5`,key:`1t08am`}],[`path`,{d:`m3 21 6-6`,key:`wwnumi`}],[`path`,{d:`M3 8V3h5`,key:`1ln10m`}],[`path`,{d:`M9 9 3 3`,key:`v551iv`}]]};j.node;var ne=v(j),M={name:`focus`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}],[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}]]};M.node;var re=v(M),N={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};N.node;var P=v(N),F={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};F.node;var I=v(F),L={name:`panel-left-close`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`m16 15-3-3 3-3`,key:`14y99z`}]],aliases:[`sidebar-close`]};L.node;var ie=v(L),R={name:`panel-left-open`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`m14 9 3 3-3 3`,key:`8010ee`}]],aliases:[`sidebar-open`]};R.node;var ae=v(R),z={name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]};z.node;var oe=v(z),B={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};B.node;var V=v(B),H={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};H.node;var U=v(H),W={name:`zoom-in`,size:24,node:[[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`,key:`13gj7c`}],[`line`,{x1:`11`,x2:`11`,y1:`8`,y2:`14`,key:`1vmskp`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`,key:`durymu`}]]};W.node;var G=v(W),K={name:`zoom-out`,size:24,node:[[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`,key:`13gj7c`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`,key:`durymu`}]]};K.node;var se=v(K),ce=n(),q=[{id:`local-datasource`,name:`Local datasource`,category:`Data`,subtitle:`This demo builds the chart directly from a local JSON datasource embedded in the page.`},{id:`flat-datasource`,name:`Flat datasource`,category:`Data`,subtitle:`This demo builds a hierarchy from flat records linked by parent IDs.`},{id:`ul-datasource`,name:`UL datasource`,category:`Data`,subtitle:`This demo renders the chart from nested UL markup instead of JSON.`},{id:`ajax-datasource`,name:`Remote JSON`,category:`Data`,kind:`remote`,subtitle:`This demo loads chart data asynchronously and initializes the chart when the JSON response arrives.`},{id:`ondemand-loading-data`,name:`On-demand loading`,category:`Data`,kind:`loading`,subtitle:`This demo loads ancestors and descendants only when requested.`},{id:`reload-data`,name:`Reload data`,category:`Data`,subtitle:`This demo reloads the chart with a different datasource in the same container.`},{id:`bottom2top`,name:`Bottom to top`,category:`Layout`,subtitle:`This demo renders the chart in bottom-to-top mode instead of the default top-to-bottom direction.`},{id:`left2right`,name:`Left to right`,category:`Layout`,subtitle:`This demo renders the chart from left to right instead of the default top-to-bottom layout.`},{id:`right2left`,name:`Right to left`,category:`Layout`,subtitle:`This demo renders the chart from right to left instead of the default top-to-bottom layout.`},{id:`vertical-level`,name:`Vertical level`,category:`Layout`,subtitle:`This demo switches deeper levels into vertical layout to create a hybrid horizontal and vertical chart.`},{id:`data-prop-hybrid`,name:`Hybrid branches`,category:`Layout`,subtitle:`This demo uses the hybrid data property to mix horizontal and vertical descendant layouts in the same chart.`},{id:`data-prop-compact`,name:`Compact branches`,category:`Layout`,subtitle:`This demo marks selected branches as compact so dense child groups consume less horizontal space.`},{id:`level-offset`,name:`Level offset`,category:`Layout`,subtitle:`This demo offsets selected nodes to specific levels so branches can intentionally break the default depth alignment.`},{id:`nodes-of-different-widths`,name:`Different node widths`,category:`Layout`,subtitle:`This demo removes fixed title and content widths so node sizing follows the actual text length.`},{id:`responsive-design`,name:`Responsive design`,category:`Layout`,subtitle:`This demo shows how the chart behaves inside a constrained container across different viewport sizes.`},{id:`10000-nodes`,name:`10,000 nodes`,category:`Layout`,kind:`large`,subtitle:`This demo generates exactly 10,000 nodes and renders the full chart immediately after the page loads.`},{id:`pan-zoom`,name:`Pan and zoom`,category:`Navigation`,subtitle:`Drag to pan the chart. Wheel zoom stays centered on the pointer, while pinch zoom stays centered between the two fingers.`},{id:`minimap`,name:`Minimap`,category:`Navigation`,subtitle:`This demo enables a live overview in the bottom-right corner of the chart. Its viewport rectangle tracks and controls the visible area.`},{id:`toggle-sibs-resp`,name:`Toggle siblings separately`,category:`Navigation`,subtitle:`This demo lets users collapse and expand left and right sibling groups independently.`},{id:`default-collapsed`,name:`Default collapsed`,category:`Navigation`,subtitle:`This demo starts selected branches in a collapsed state so users expand them only when needed.`},{id:`expand-to-given-depth`,name:`Expand to a given depth`,category:`Navigation`,subtitle:`This demo expands the chart to a chosen depth, leaving deeper levels collapsed.`},{id:`center-on-selected-node`,name:`Center selected node`,category:`Navigation`,subtitle:`This demo centers the selected node in the viewport so large charts are easier to navigate.`},{id:`filter-node`,name:`Filter nodes`,category:`Navigation`,subtitle:`This demo filters nodes by keyword and preserves the path to each match.`},{id:`report-path`,name:`Reporting path`,category:`Navigation`,subtitle:`This demo lets you select a node and then draw the reporting path back through its management chain.`},{id:`get-related-nodes`,name:`Related nodes`,category:`Navigation`,subtitle:`This demo highlights the selected node's parent, siblings, and children.`},{id:`edit-chart`,name:`Edit chart`,category:`Editing`,subtitle:`This demo uses the edit panel to add parent, child, and sibling nodes, delete nodes, and reset the chart state.`},{id:`edit-hybrid-chart`,name:`Edit hybrid chart`,category:`Editing`,subtitle:`This demo applies the same add, delete, and reset editing flow to a hybrid horizontal and vertical chart.`},{id:`drag-drop`,name:`Drag and drop`,category:`Editing`,subtitle:`This demo enables node drag and drop and uses dropCriteria to reject invalid moves between branches.`},{id:`drag-drop-hybrid-chart`,name:`Drag and drop hybrid chart`,category:`Editing`,subtitle:`This demo applies drag and drop to a hybrid chart that mixes horizontal and vertical descendant branches.`},{id:`get-hierarchy`,name:`Get hierarchy`,category:`Editing`,subtitle:`This demo exports the current chart as nested JSON with getHierarchy().`},{id:`get-flat-datasource`,name:`Get flat datasource`,category:`Editing`,subtitle:`This demo exports current node data as flat records with parent_id references that reflect the current chart structure.`},{id:`color-coded`,name:`Color-coded chart`,category:`Customization`,subtitle:`This demo assigns branch-specific class names so different departments can be styled with different colors.`},{id:`option-createNode`,name:`createNode callback`,category:`Customization`,subtitle:`This demo uses the createNode callback to customize each node after it is created.`},{id:`custom-template`,name:`Custom template`,category:`Customization`,subtitle:`This demo customizes the markup rendered inside each node.`},{id:`custom-icons`,name:`Custom icons`,category:`Customization`,subtitle:`This demo replaces the built-in chart navigation icons with custom icons.`},{id:`export-chart`,name:`Export PNG`,category:`Export`,subtitle:`This demo enables the built-in export button so the current chart can be saved as an image file.`},{id:`export-chart-pdf`,name:`Export PDF`,category:`Export`,subtitle:`This demo enables the export button and routes the chart export flow to PDF output.`},{id:`export-chart-with-pictures`,name:`Export with pictures`,category:`Export`,kind:`portraits`,subtitle:`This demo exports a chart whose nodes include avatars and richer custom content.`},{id:`family-tree`,name:`Family tree`,category:`Family trees`,kind:`family`,subtitle:`This demo uses the family-tree datasource format to render spouses, descendants, and pedigree relationships.`},{id:`family-tree-with-flat-datasource`,name:`Family tree from flat records`,category:`Family trees`,kind:`family`,subtitle:`This demo recreates the original four-generation family tree from flat, database-style records, preserving portraits, spouse groups, and descendant relationships.`},{id:`familytree-custom-properties`,name:`Family tree properties`,category:`Family trees`,kind:`family-tags`,subtitle:`This demo extends the family-tree layout with custom relationship properties such as gender, ex, and adopted markers.`},{id:`integrate-map`,name:`Map integration`,category:`Integration`,kind:`map`,subtitle:`This demo links the org chart to a map that recenters when users select a node with geographic coordinates.`},{id:`options-compact-drag`,name:`Compact layout and drag`,category:`Combinations`,subtitle:`Mixed options: compact layout, drag and drop criteria, pan and zoom.`},{id:`options-export-navigation`,name:`Export and navigation`,category:`Combinations`,subtitle:`Mixed options: bottom-to-top layout, custom fields, styling, pan, zoom and PDF export.`},{id:`options-horizontal-template`,name:`Horizontal layout and template`,category:`Combinations`,subtitle:`Mixed options: horizontal layout, custom fields, template, icons and sibling toggles.`},{id:`options-hybrid-navigation`,name:`Hybrid layout and navigation`,category:`Combinations`,subtitle:`Mixed options: hybrid layout, visible depth, sibling toggles, pan, zoom and minimap.`}],J=t(),Y=(0,i.createContext)({info:q[0],reload:()=>{}}),le={hierarchy:`Hierarchy`,flat:`Flat records`,path:`Reporting path`,relations:`Relation state`,source:`Datasource`},ue=[[`t2b`,b,`Top to bottom`],[`b2t`,E,`Bottom to top`],[`l2r`,w,`Left to right`],[`r2l`,S,`Right to left`]];function X({label:e,children:t,onClick:n,disabled:r=!1,active:i}){return(0,J.jsx)(`button`,{type:`button`,className:`icon-button`+(i?` active`:``),title:e,"aria-label":e,"aria-pressed":i,disabled:r,onClick:n,children:t})}function de({demo:e,actions:t}){let{reload:n}=(0,i.useContext)(Y),[r,a]=(0,i.useState)(String(typeof e.options.visibleLevel==`number`?e.options.visibleLevel:2)),o=Number(r),s=e.chart.current,c=s?.chart,l=e.options.compact?`compact`:e.options.verticalLevel?`vertical`:`horizontal`,u=e.options.exportFileextension??`png`;return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(`div`,{className:`toolbar`,role:`group`,"aria-label":`Chart toolbar`,children:[(0,J.jsx)(`div`,{className:`direction-control`,role:`group`,"aria-label":`Direction`,children:ue.map(([t,n,r])=>(0,J.jsx)(X,{label:r,active:(e.options.direction??`t2b`)===t,onClick:()=>e.setOverrides(e=>({...e,direction:t})),children:(0,J.jsx)(n,{size:17})},t))}),(0,J.jsxs)(`select`,{"aria-label":`Layout`,value:l,onChange:t=>{let n=t.target.value;e.setOverrides(t=>({...t,verticalLevel:n===`vertical`?e.options.verticalLevel||2:void 0,compact:n===`compact`}))},children:[(0,J.jsx)(`option`,{value:`horizontal`,children:`Hierarchy`}),(0,J.jsx)(`option`,{value:`vertical`,children:`Vertical`}),(0,J.jsx)(`option`,{value:`compact`,children:`Compact`})]}),(0,J.jsx)(`span`,{className:`toolbar-separator`}),(0,J.jsx)(X,{label:`Zoom out`,onClick:()=>c&&s.setChartScale(c,.8),children:(0,J.jsx)(se,{size:18})}),(0,J.jsx)(X,{label:`Zoom in`,onClick:()=>c&&s.setChartScale(c,1.2),children:(0,J.jsx)(G,{size:18})}),(0,J.jsx)(X,{label:`Reset view`,onClick:()=>{c&&(c.style.removeProperty(`transform`),s.chartContainer?.scrollTo(0,0),s.updateMinimap())},children:(0,J.jsx)(re,{size:18})}),(0,J.jsx)(X,{label:`Expand all`,onClick:()=>s?.expandToDepth(999),children:(0,J.jsx)(ne,{size:18})}),(0,J.jsx)(X,{label:`Collapse all`,onClick:()=>s?.expandToDepth(1),children:(0,J.jsx)(I,{size:18})}),(0,J.jsx)(`span`,{className:`toolbar-spacer`}),(0,J.jsx)(X,{label:`View source`,onClick:()=>document.getElementById(`source-panel`)?.scrollIntoView(),children:(0,J.jsx)(te,{size:18})}),(0,J.jsxs)(`select`,{"aria-label":`Export format`,value:u,onChange:t=>e.setOverrides(e=>({...e,exportFileextension:t.target.value})),children:[(0,J.jsx)(`option`,{value:`png`,children:`PNG`}),(0,J.jsx)(`option`,{value:`pdf`,children:`PDF`})]}),(0,J.jsxs)(`button`,{className:`command-button`,disabled:!e.rows.length,onClick:()=>e.run(()=>s?.export(e.options.exportFilename??`OrgChart`,u)),children:[(0,J.jsx)(A,{size:16}),`Export`]})]}),(0,J.jsxs)(`div`,{className:`settings-row`,children:[t,[[`pan`,`Pan`],[`zoom`,`Zoom`],[`minimap`,`Minimap`],[`draggable`,`Drag and drop`]].map(([t,n])=>(0,J.jsxs)(`label`,{children:[(0,J.jsx)(`input`,{type:`checkbox`,checked:!!e.options[t],onChange:n=>{let r=n.target.checked;e.setOverrides(e=>({...e,[t]:r}))}}),n]},t)),(0,J.jsxs)(`label`,{className:`depth-control`,children:[`Depth`,(0,J.jsx)(`input`,{type:`number`,"aria-label":`Expansion depth`,min:0,max:999,value:r,onChange:e=>a(e.target.value)})]}),(0,J.jsx)(X,{label:`Apply depth`,disabled:!r||!Number.isInteger(o)||o<0||o>999,onClick:()=>s?.expandToDepth(o),children:(0,J.jsx)(ee,{size:15})}),(0,J.jsxs)(`label`,{className:`filter-field`,children:[(0,J.jsx)(V,{size:14}),(0,J.jsx)(`input`,{type:`search`,"aria-label":`Filter nodes`,placeholder:`Filter nodes`,value:e.filter,onChange:t=>e.setFilter(t.target.value)})]}),e.filter&&(0,J.jsx)(X,{label:`Clear filter`,onClick:()=>e.setFilter(``),children:(0,J.jsx)(U,{size:14})}),(0,J.jsx)(X,{label:`Reload data`,onClick:n,children:(0,J.jsx)(oe,{size:16})})]})]})}function fe({demo:e,batch:t}){let n=()=>[{name:`New colleague`,title:`Engineer`}],[r,a]=(0,i.useState)(n),[o,s]=(0,i.useState)(``),c=(0,i.useRef)(0),l=r.filter(e=>e.name.trim()),u=e.chart.current,d=e.selectedNode,f=e.options.nodeTitle??`name`,p=t=>e.run(()=>{if(!d||!u)return;let n=l.map(t=>{let n;do n=`new-${++c.current}`;while(e.lookup(n));return{[e.key]:n,[f]:t.name.trim(),[e.options.nodeContent??`title`]:t.title.trim()}});t===`parent`?u.addParent(d,n[0]):t===`siblings`?u.addSiblings(d,n):u.addChildren(d,n)});return(0,J.jsxs)(`section`,{className:`edit-section`,"aria-label":`Edit nodes`,children:[(0,J.jsxs)(`header`,{children:[(0,J.jsx)(`strong`,{children:String(e.selected?.[f]??`No node selected`)}),e.selected&&(0,J.jsxs)(`span`,{children:[`ID `,e.selectedId]}),(0,J.jsx)(X,{label:`Center node`,disabled:!d,onClick:()=>d&&e.center(d),children:`◎`})]}),(0,J.jsxs)(`div`,{className:`edit-fields`,children:[r.map((e,t)=>(0,J.jsxs)(`div`,{className:`node-draft`,children:[[`name`,`title`].map(n=>(0,J.jsxs)(`label`,{children:[n===`name`?`Name`:`Title`,(0,J.jsx)(`input`,{"aria-label":`New node ${n}${t?` `+(t+1):``}`,value:e[n],onChange:e=>a(r.map((r,i)=>i===t?{...r,[n]:e.target.value}:r))})]},n)),t>0&&(0,J.jsx)(X,{label:`Remove node row ${t+1}`,onClick:()=>a(r.filter((e,n)=>n!==t)),children:`×`})]},t)),t&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`button`,{onClick:()=>a([...r,{name:``,title:``}]),children:`Add node row`}),(0,J.jsx)(X,{label:`Reset node fields`,onClick:()=>a(n()),children:`↻`})]}),(0,J.jsx)(`button`,{disabled:!d||!l.length,onClick:()=>p(`children`),children:l.length>1?`Add children`:`Add child`}),(0,J.jsx)(`button`,{disabled:!d||!l.length||!u?.getParent(d)&&!Array.isArray(e.hierarchy),onClick:()=>p(`siblings`),children:l.length>1?`Add siblings`:`Add sibling`}),(0,J.jsx)(`button`,{disabled:!d||l.length!==1,onClick:()=>p(`parent`),children:`Add parent`}),(0,J.jsx)(X,{label:`Remove selected branch`,disabled:!d,onClick:()=>{d&&(u?.removeNodes(d),e.select(``))},children:`×`}),(0,J.jsxs)(`label`,{children:[`Move to`,(0,J.jsxs)(`select`,{"aria-label":`Move target`,value:o,onChange:e=>s(e.target.value),children:[(0,J.jsx)(`option`,{value:``,children:`Select node`}),d&&e.rows.filter(t=>String(t[e.key])!==e.selectedId).map(t=>(0,J.jsx)(`option`,{value:String(t[e.key]),children:String(t[f]??t[e.key])},String(t[e.key])))]})]}),(0,J.jsx)(X,{label:`Move node`,disabled:!d||!o,onClick:()=>e.run(()=>{let t=e.lookup(o);if(!d||!t||!u?.moveNode(d,t))throw Error(`This branch cannot be moved to that node.`);s(``)}),children:`→`})]})]})}function pe({demo:e}){let t=e.tab===`flat`?e.rows:e.tab===`path`?e.path:e.tab===`relations`?e.relations:e.hierarchy,n=(0,i.useMemo)(()=>JSON.stringify(t,null,2),[t]);return(0,J.jsxs)(`section`,{className:`inspector`,ref:e.inspector,"aria-label":`Data inspector`,children:[(0,J.jsx)(`header`,{children:(0,J.jsx)(`div`,{className:`inspector-tabs`,role:`tablist`,"aria-label":`Data views`,children:Object.entries(le).map(([t,n])=>(0,J.jsx)(`button`,{role:`tab`,id:`view-${t}`,"aria-controls":`data-output`,"aria-selected":t===e.tab,onClick:()=>e.inspect(t),children:n},t))})}),(0,J.jsx)(`div`,{role:`tabpanel`,id:`data-output`,"aria-labelledby":`view-${e.tab}`,children:e.tab===`source`?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`textarea`,{"aria-label":`JSON datasource`,spellCheck:!1,value:e.editor,onChange:t=>e.setEditor(t.target.value)}),(0,J.jsx)(`button`,{className:`command-button apply-source`,onClick:e.apply,children:`Apply JSON`})]}):(0,J.jsx)(`pre`,{tabIndex:0,children:n})})]})}function me({demo:e,children:t,actions:n,afterChart:r,batchEditing:a,onSelect:o,status:s}){let{info:c}=(0,i.useContext)(Y),l=(0,i.useMemo)(()=>new Set(e.rows.map(e=>e.family_id).filter(Boolean)).size,[e.rows]);return(0,J.jsxs)(`div`,{"data-demo":c.id,children:[(0,J.jsxs)(`div`,{className:`view-heading`,children:[(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`span`,{className:`category-label`,children:c.category}),(0,J.jsx)(`h2`,{children:c.name}),(0,J.jsx)(`p`,{className:`demo-subtitle`,children:c.subtitle})]}),(0,J.jsxs)(`div`,{className:`metrics`,children:[(0,J.jsxs)(`span`,{children:[(0,J.jsx)(`b`,{children:e.rows.length.toLocaleString(`en-US`)}),` nodes`]}),l>0&&(0,J.jsxs)(`span`,{children:[(0,J.jsx)(`b`,{children:l}),` families`]}),(0,J.jsxs)(`span`,{children:[(0,J.jsx)(`b`,{children:e.elapsed}),` ms`]})]})]}),(0,J.jsx)(de,{demo:e,actions:n}),e.error&&(0,J.jsxs)(`div`,{className:`error-banner`,role:`alert`,children:[e.error,(0,J.jsx)(X,{label:`Dismiss error`,onClick:()=>e.setError(``),children:`×`})]}),s&&(0,J.jsx)(`div`,{className:`loading-banner`,role:`status`,children:s}),(0,J.jsx)(`div`,{id:`chart-container`,ref:e.listeners,onClick:t=>{let n=t.target.closest(`.node`);n&&e.chart.current?.chart?.contains(n)?(e.select(n.id),o?.(n)):t.target.closest(`button, .orgchart-minimap`)||e.select(``)},onKeyDown:e=>{e.target instanceof HTMLElement&&e.target.matches(`.node`)&&e.key===`Enter`&&e.target.click()},children:t}),r,(0,J.jsx)(fe,{demo:e,batch:a}),(0,J.jsx)(pe,{demo:e})]})}var Z=Object.assign({"./examples/10000-nodes/Example.tsx":`import { useState } from 'react';\r
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
\r
export function generate() {\r
  let id = 0;\r
  const node = () => ({ id: 'n' + (++id), name: 'n' + id });\r
  return { ...node(), children: Array.from({ length: 99 }, () => ({\r
    ...node(), children: Array.from({ length: 100 }, node),\r
  })) };\r
}\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  verticalLevel: 3, chartClass: 'demo-large',\r
};\r
\r
export default function Example() {\r
  const [data] = useState(generate);\r
  return <OrgChart data={data} {...options} style={{ maxHeight: '75vh' }} />;\r
}\r
`,"./examples/ajax-datasource/Example.tsx":`import { useEffect, useState } from 'react';\r
import { OrgChart, type ChartOptions, type DataSource } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import url from './data.json?url&no-inline';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const [data, setData] = useState<DataSource | null>(null);\r
  const [error, setError] = useState('');\r
  useEffect(() => {\r
    const request = new AbortController();\r
    async function load() {\r
      try {\r
        const response = await fetch(url, { signal: request.signal });\r
        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);\r
        const records = await response.json();\r
        if (!request.signal.aborted) setData(records);\r
      } catch (reason) { if (!request.signal.aborted) setError(String(reason)); }\r
    }\r
    void load();\r
    return () => request.abort();\r
  }, []);\r
  if (error) return <p role="alert">{error}</p>;\r
  return data ? <OrgChart data={data} {...options} /> : <p>Loading JSON...</p>;\r
}\r
`,"./examples/ajax-datasource/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "id": "n8"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "id": "n9"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n10"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "id": "n11"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/bottom2top/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  direction: 'b2t',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/bottom2top/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n6"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n7"
    }
  ],
  "id": "n1"
}
`,"./examples/center-on-selected-node/Example.tsx":`import { useRef } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  pan: true, visibleLevel: 2,\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  return <div onClick={event => {\r
    const node = event.target instanceof Element && event.target.closest<HTMLElement>('.node');\r
    const api = chart.current;\r
    if (!node || !api?.chartContainer || !api.chart) return;\r
    const frame = api.chartContainer.getBoundingClientRect(), box = node.getBoundingClientRect();\r
    const transform = getComputedStyle(api.chart).transform;\r
    const matrix = new DOMMatrix(transform === 'none' ? undefined : transform);\r
    matrix.e += frame.left + (frame.width - box.width) / 2 - box.left;\r
    matrix.f += frame.top + (frame.height - box.height) / 2 - box.top;\r
    api.chart.style.transform = matrix.toString();\r
    api.updateMinimap();\r
  }}>\r
    <OrgChart ref={chart} data={data} {...options} style={{ height: 420 }} />\r
  </div>;\r
}\r
`,"./examples/center-on-selected-node/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Dan Zai",
              "title": "UE engineer",
              "children": [
                {
                  "name": "Er Dan Zai",
                  "title": "Intern",
                  "id": "n8"
                }
              ],
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n9"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n10"
    }
  ],
  "id": "n1"
}
`,"./examples/color-coded/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import './style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  return <div data-demo="color-coded"><OrgChart data={data} {...options} /></div>;\r
}\r
`,"./examples/color-coded/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "className": "middle-level",
      "children": [
        {
          "name": "Li Jing",
          "title": "senior engineer",
          "className": "product-dept",
          "id": "n3"
        },
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "className": "product-dept",
          "children": [
            {
              "name": "To To",
              "title": "engineer",
              "className": "pipeline1",
              "id": "n5"
            },
            {
              "name": "Fei Fei",
              "title": "engineer",
              "className": "pipeline1",
              "id": "n6"
            },
            {
              "name": "Xuan Xuan",
              "title": "engineer",
              "className": "pipeline1",
              "id": "n7"
            }
          ],
          "id": "n4"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "className": "middle-level",
      "children": [
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "className": "rd-dept",
          "id": "n9"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "className": "rd-dept",
          "children": [
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "className": "frontend1",
              "id": "n11"
            },
            {
              "name": "Dan Dan",
              "title": "engineer",
              "className": "frontend1",
              "id": "n12"
            },
            {
              "name": "Zai Zai",
              "title": "engineer",
              "className": "frontend1",
              "id": "n13"
            }
          ],
          "id": "n10"
        }
      ],
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/color-coded/style.css":`[data-demo="color-coded"] .orgchart .middle-level .title { background-color: #006699; }
[data-demo="color-coded"] .orgchart .middle-level .content { border-color: #006699; }
[data-demo="color-coded"] .orgchart .product-dept .title { background-color: #009933; }
[data-demo="color-coded"] .orgchart .product-dept .content { border-color: #009933; }
[data-demo="color-coded"] .orgchart .rd-dept .title { background-color: #993366; }
[data-demo="color-coded"] .orgchart .rd-dept .content { border-color: #993366; }
[data-demo="color-coded"] .orgchart .pipeline1 .title { background-color: #996633; }
[data-demo="color-coded"] .orgchart .pipeline1 .content { border-color: #996633; }
[data-demo="color-coded"] .orgchart .frontend1 .title { background-color: #cc0066; }
[data-demo="color-coded"] .orgchart .frontend1 .content { border-color: #cc0066; }
`,"./examples/custom-icons/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
const customIcons = {\r
  theme: 'fa-solid fa-sm', parentNode: 'fa-user-tie', expandToUp: 'fa-angles-up',\r
  collapseToDown: 'fa-angles-down', collapseToLeft: 'fa-angles-left', expandToRight: 'fa-angles-right',\r
  collapsed: 'fa-circle-plus', expanded: 'fa-circle-minus',\r
};\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  verticalLevel: 5, icons: customIcons,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/custom-icons/data.json":`{
  "id": "1",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "2",
      "name": "Bo Miao",
      "title": "department manager"
    },
    {
      "id": "3",
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "id": "4",
          "name": "Tie Hua",
          "title": "senior engineer"
        },
        {
          "id": "5",
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "id": "6",
              "name": "Pang Pang",
              "title": "engineer"
            },
            {
              "id": "7",
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "id": "8",
                  "name": "Er Dan",
                  "title": "engineer"
                },
                {
                  "id": "9",
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "id": "10",
                      "name": "Si Dan",
                      "title": "intern"
                    },
                    {
                      "id": "11",
                      "name": "Wu Dan",
                      "title": "intern"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "13",
      "name": "Chun Miao",
      "title": "department manager",
      "hybrid": true,
      "children": [
        {
          "id": "14",
          "name": "Bing Qin",
          "title": "senior engineer"
        },
        {
          "id": "15",
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "id": "16",
              "name": "Er Yue",
              "title": "engineer"
            },
            {
              "id": "17",
              "name": "San Yue",
              "title": "UE engineer"
            }
          ]
        }
      ]
    }
  ]
}
`,"./examples/custom-template/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  nodeTemplate: node => <>\r
    <span className="office">{String(node.office ?? '')}</span>\r
    <div className="title">{String(node.name)}</div>\r
    <div className="content">{String(node.title ?? '')}</div>\r
  </>,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/custom-template/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "office": "白城",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "office": "北京",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "office": "北戴河",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "office": "北戴河",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "office": "北戴河",
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "office": "长春",
      "id": "n6"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "office": "长春",
      "id": "n7"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "office": "长春",
      "id": "n8"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "office": "长春",
      "id": "n9"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "office": "长春",
      "id": "n10"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "office": "长春",
      "id": "n11"
    }
  ],
  "id": "n1"
}
`,"./examples/data-prop-compact/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  compact: node => (node.children?.length ?? 0) >= 10,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/data-prop-compact/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "compact": true,
      "children": [
        {
          "name": "Fei Xuan",
          "title": "engineer",
          "id": "n3"
        },
        {
          "name": "Er Xuan",
          "title": "engineer",
          "id": "n4"
        },
        {
          "name": "San Xuan",
          "title": "engineer",
          "id": "n5"
        },
        {
          "name": "Si Xuan",
          "title": "engineer",
          "compact": true,
          "children": [
            {
              "name": "Feng Shou",
              "title": "engineer",
              "id": "n7"
            },
            {
              "name": "Er Shou",
              "title": "engineer",
              "id": "n8"
            },
            {
              "name": "San Shou",
              "title": "engineer",
              "id": "n9"
            },
            {
              "name": "Si Shou",
              "title": "engineer",
              "id": "n10"
            }
          ],
          "id": "n6"
        },
        {
          "name": "Wu Xuan",
          "title": "engineer",
          "id": "n11"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n13"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n15"
            },
            {
              "name": "Er Dan",
              "title": "engineer",
              "id": "n16"
            },
            {
              "name": "San Dan",
              "title": "engineer",
              "id": "n17"
            },
            {
              "name": "Si Dan",
              "title": "engineer",
              "id": "n18"
            },
            {
              "name": "Wu Dan",
              "title": "engineer",
              "id": "n19"
            },
            {
              "name": "Liu Dan",
              "title": "engineer",
              "id": "n20"
            },
            {
              "name": "Qi Dan",
              "title": "engineer",
              "id": "n21"
            },
            {
              "name": "Ba Dan",
              "title": "engineer",
              "id": "n22"
            },
            {
              "name": "Jiu Dan",
              "title": "engineer",
              "id": "n23"
            },
            {
              "name": "Shi Dan",
              "title": "engineer",
              "id": "n24"
            }
          ],
          "id": "n14"
        },
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "id": "n25"
        }
      ],
      "id": "n12"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n26"
    }
  ],
  "id": "n1"
}
`,"./examples/data-prop-hybrid/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  verticalLevel: 5,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/data-prop-hybrid/data.json":`{
  "id": "1",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "2",
      "name": "Bo Miao",
      "title": "department manager"
    },
    {
      "id": "3",
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "id": "4",
          "name": "Tie Hua",
          "title": "senior engineer"
        },
        {
          "id": "5",
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "id": "6",
              "name": "Pang Pang",
              "title": "engineer",
              "children": [
                {
                  "id": "18",
                  "name": "Er Pang",
                  "title": "engineer",
                  "children": [
                    {
                      "id": "19",
                      "name": "San Pang",
                      "title": "intern"
                    }
                  ]
                }
              ]
            },
            {
              "id": "7",
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "id": "8",
                  "name": "Er Dan",
                  "title": "engineer"
                },
                {
                  "id": "9",
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "id": "10",
                      "name": "Si Dan",
                      "title": "intern"
                    },
                    {
                      "id": "11",
                      "name": "Wu Dan",
                      "title": "intern"
                    }
                  ]
                },
                {
                  "id": "12",
                  "name": "Liu Dan",
                  "title": "engineer"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "13",
      "name": "Chun Miao",
      "title": "department manager",
      "hybrid": true,
      "children": [
        {
          "id": "14",
          "name": "Bing Qin",
          "title": "senior engineer"
        },
        {
          "id": "15",
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "id": "16",
              "name": "Er Yue",
              "title": "engineer"
            },
            {
              "id": "17",
              "name": "San Yue",
              "title": "UE engineer"
            }
          ]
        }
      ]
    }
  ]
}
`,"./examples/default-collapsed/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/default-collapsed/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "collapsed": true,
      "children": [
        {
          "name": "Li Jing",
          "title": "senior engineer",
          "id": "n3"
        },
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "collapsed": true,
          "children": [
            {
              "name": "To To",
              "title": "engineer",
              "id": "n5"
            },
            {
              "name": "Fei Fei",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xuan Xuan",
              "title": "engineer",
              "id": "n7"
            }
          ],
          "id": "n4"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "id": "n9"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "collapsed": true,
          "children": [
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n11"
            },
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n12"
            },
            {
              "name": "Zai Zai",
              "title": "engineer",
              "id": "n13"
            }
          ],
          "id": "n10"
        }
      ],
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/drag-drop/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  draggable: true,\r
  dropCriteria: (dragged, _parent, target) =>\r
    !(dragged.querySelector('.content')?.textContent?.includes('manager') &&\r
      target.querySelector('.content')?.textContent?.includes('engineer')),\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/drag-drop/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "id": "n3"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n5"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n7"
            },
            {
              "name": "Dan Dan",
              "title": "UE engineer",
              "id": "n8"
            }
          ],
          "id": "n6"
        }
      ],
      "id": "n4"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n9"
    }
  ],
  "id": "n1"
}
`,"./examples/drag-drop-hybrid-chart/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  draggable: true, verticalLevel: 3,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/drag-drop-hybrid-chart/data.json":`{
  "id": "1",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "2",
      "name": "Bo Miao",
      "title": "department manager"
    },
    {
      "id": "3",
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "id": "4",
          "name": "Tie Hua",
          "title": "senior engineer"
        },
        {
          "id": "5",
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "id": "6",
              "name": "Pang Pang",
              "title": "engineer"
            },
            {
              "id": "7",
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "id": "8",
                  "name": "Er Dan",
                  "title": "engineer"
                },
                {
                  "id": "9",
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "id": "10",
                      "name": "Si Dan",
                      "title": "intern"
                    },
                    {
                      "id": "11",
                      "name": "Wu Dan",
                      "title": "intern"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "12",
      "name": "Hong Miao",
      "title": "department manager"
    },
    {
      "id": "13",
      "name": "Chun Miao",
      "title": "department manager",
      "children": [
        {
          "id": "14",
          "name": "Bing Qin",
          "title": "senior engineer"
        },
        {
          "id": "15",
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "id": "16",
              "name": "Er Yue",
              "title": "engineer"
            },
            {
              "id": "17",
              "name": "San Yue",
              "title": "UE engineer"
            }
          ]
        }
      ]
    }
  ]
}
`,"./examples/edit-chart/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  draggable: true,\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [selected, setSelected] = useState<HTMLElement | null>(null);\r
  const [name, setName] = useState('New colleague');\r
  const [targetId, setTargetId] = useState('');\r
  const [message, setMessage] = useState('');\r
  const record = () => ({ id: crypto.randomUUID(), name: name.trim(), title: 'Engineer' });\r
  return <>\r
    <div onClick={event => setSelected(event.target instanceof Element ? event.target.closest<HTMLElement>('.node') : null)}>\r
      <OrgChart ref={chart} data={data} {...options} />\r
    </div>\r
    <label>Name <input value={name} onChange={e => setName(e.target.value)} /></label>\r
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addChildren(selected, [record()])}>Add child</button>\r
    <button disabled={!selected || !name.trim() || !chart.current?.getParent(selected)} onClick={() => selected && chart.current?.addSiblings(selected, record())}>Add sibling</button>\r
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addParent(selected, record())}>Add parent</button>\r
    <button disabled={!selected} onClick={() => {\r
      if (selected) chart.current?.removeNodes(selected);\r
      setSelected(null);\r
    }}>Remove branch</button>\r
    <label>Move under node ID <input value={targetId} onChange={e => setTargetId(e.target.value)} /></label>\r
    <button disabled={!selected || !targetId} onClick={() => {\r
      const api = chart.current, parent = api?.chart?.querySelector<HTMLElement>(\`.node[id="\${CSS.escape(targetId)}"]\`);\r
      setMessage(selected && parent && api?.moveNode(selected, parent) ? 'Moved' : 'Invalid target');\r
    }}>Move</button>\r
    <output>{message}</output>\r
  </>;\r
}\r
`,"./examples/edit-chart/data.json":`{
  "name": "Ball game",
  "children": [
    {
      "name": "Football",
      "id": "n2"
    },
    {
      "name": "Basketball",
      "id": "n3"
    },
    {
      "name": "Volleyball",
      "id": "n4"
    }
  ],
  "id": "n1"
}
`,"./examples/edit-hybrid-chart/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  draggable: true, verticalLevel: 3,\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [selected, setSelected] = useState<HTMLElement | null>(null);\r
  const [name, setName] = useState('New colleague');\r
  const [targetId, setTargetId] = useState('');\r
  const [message, setMessage] = useState('');\r
  const record = () => ({ id: crypto.randomUUID(), name: name.trim(), title: 'Engineer' });\r
  return <>\r
    <div onClick={event => setSelected(event.target instanceof Element ? event.target.closest<HTMLElement>('.node') : null)}>\r
      <OrgChart ref={chart} data={data} {...options} />\r
    </div>\r
    <label>Name <input value={name} onChange={e => setName(e.target.value)} /></label>\r
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addChildren(selected, [record()])}>Add child</button>\r
    <button disabled={!selected || !name.trim() || !chart.current?.getParent(selected)} onClick={() => selected && chart.current?.addSiblings(selected, record())}>Add sibling</button>\r
    <button disabled={!selected || !name.trim()} onClick={() => selected && chart.current?.addParent(selected, record())}>Add parent</button>\r
    <button disabled={!selected} onClick={() => {\r
      if (selected) chart.current?.removeNodes(selected);\r
      setSelected(null);\r
    }}>Remove branch</button>\r
    <label>Move under node ID <input value={targetId} onChange={e => setTargetId(e.target.value)} /></label>\r
    <button disabled={!selected || !targetId} onClick={() => {\r
      const api = chart.current, parent = api?.chart?.querySelector<HTMLElement>(\`.node[id="\${CSS.escape(targetId)}"]\`);\r
      setMessage(selected && parent && api?.moveNode(selected, parent) ? 'Moved' : 'Invalid target');\r
    }}>Move</button>\r
    <output>{message}</output>\r
  </>;\r
}\r
`,"./examples/edit-hybrid-chart/data.json":`{
  "name": "Ball game",
  "children": [
    {
      "name": "Football",
      "id": "n2"
    },
    {
      "name": "Basketball",
      "id": "n3"
    },
    {
      "name": "Volleyball",
      "id": "n4"
    }
  ],
  "id": "n1"
}
`,"./examples/expand-to-given-depth/Example.tsx":`import { useEffect, useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  visibleLevel: 2,\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [depth, setDepth] = useState(2);\r
  useEffect(() => {\r
    const api = chart.current, host = api?.chartContainer;\r
    if (!api || !host) return;\r
    function showNextLevel(event: Event) {\r
      if (!(event.target instanceof HTMLElement)) return;\r
      for (const child of api!.getChildren(event.target)) {\r
        const state = api!.getNodeState(child, 'children');\r
        if (state.exist && !state.visible) api!.showChildren(child);\r
      }\r
    }\r
    host.addEventListener('show-children.orgchart', showNextLevel);\r
    return () => host.removeEventListener('show-children.orgchart', showNextLevel);\r
  }, []);\r
  return <>\r
    <label>Depth <input type="number" min={0} value={depth} onChange={e => setDepth(Number(e.target.value))} /></label>\r
    <button onClick={() => chart.current?.expandToDepth(depth)}>Apply depth</button>\r
    <OrgChart ref={chart} data={data} {...options} />\r
  </>;\r
}\r
`,"./examples/expand-to-given-depth/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Dan Zai",
              "title": "UE engineer",
              "children": [
                {
                  "name": "Er Dan Zai",
                  "title": "engineer",
                  "children": [
                    {
                      "name": "AAA",
                      "title": "Intern",
                      "id": "n9"
                    },
                    {
                      "name": "BBB",
                      "title": "Intern",
                      "id": "n10"
                    }
                  ],
                  "id": "n8"
                }
              ],
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n11"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n12"
    }
  ],
  "id": "n1"
}
`,"./examples/export-chart/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  visibleLevel: 2, exportButton: true, exportFilename: 'MyOrgChart',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/export-chart/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "id": "n8"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "id": "n9"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n10"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "id": "n11"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/export-chart-pdf/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  visibleLevel: 2, exportButton: true, exportFilename: 'MyOrgChart', exportFileextension: 'pdf',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/export-chart-pdf/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "id": "n8"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "id": "n9"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n10"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "id": "n11"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/export-chart-with-pictures/Example.tsx":`import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.\r
const avatar = (filename: unknown) => \`\${import.meta.env.BASE_URL}demo/img/avatar/\${encodeURIComponent(String(filename))}\`;\r
\r
function portrait(person: NodeData, { hasChildren }: { hasChildren: boolean }) {\r
  return <>\r
    {/^(?:[1-9]|1[0-3])$/.test(String(person.id)) && <img className="avatar portrait" width={54} height={54} alt="" crossOrigin="anonymous" src={avatar(person.id + '.jpg')} />}\r
    <div className="title">{hasChildren && <i className="oci oci-menu parentNodeSymbol" />}{String(person.name)}</div>\r
    <div className="content">{String(person.title ?? '')}</div>\r
  </>;\r
}\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  exportButton: true, exportFilename: 'MyOrgChart', nodeTemplate: portrait,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/export-chart-with-pictures/data.json":`{
  "id": "1",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "2",
      "name": "Bo Miao",
      "title": "department manager"
    },
    {
      "id": "3",
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "id": "4",
          "name": "Tie Hua",
          "title": "senior engineer"
        },
        {
          "id": "5",
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "id": "6",
              "name": "Pang Pang",
              "title": "engineer"
            },
            {
              "id": "7",
              "name": "Xiang Xiang",
              "title": "UE engineer"
            }
          ]
        }
      ]
    },
    {
      "id": "8",
      "name": "Yu Jie",
      "title": "department manager"
    },
    {
      "id": "9",
      "name": "Yu Li",
      "title": "department manager"
    },
    {
      "id": "10",
      "name": "Hong Miao",
      "title": "department manager"
    },
    {
      "id": "11",
      "name": "Yu Wei",
      "title": "department manager"
    },
    {
      "id": "12",
      "name": "Chun Miao",
      "title": "department manager"
    },
    {
      "id": "13",
      "name": "Yu Tie",
      "title": "department manager"
    }
  ]
}
`,"./examples/family-tree/Example.tsx":`import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.\r
const avatar = (filename: unknown) => \`\${import.meta.env.BASE_URL}demo/img/avatar/\${encodeURIComponent(String(filename))}\`;\r
\r
function portrait(person: NodeData, { hasChildren }: { hasChildren: boolean }) {\r
  return <>\r
    {/^(?:[1-9]|1[0-3])$/.test(String(person.id)) && <img className="avatar portrait" width={54} height={54} alt="" crossOrigin="anonymous" src={avatar(person.id + '.jpg')} />}\r
    <div className="title">{hasChildren && <i className="oci oci-menu parentNodeSymbol" />}{String(person.name)}</div>\r
    <div className="content">{String(person.title ?? '')}</div>\r
  </>;\r
}\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  nodeTemplate: portrait,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/family-tree/data.json":`[
  [
    {
      "id": "8",
      "name": "Lao Ye",
      "title": "Grandfather",
      "gender": "male"
    },
    {
      "id": "1",
      "name": "Lao Lao",
      "title": "Grandmother",
      "gender": "female",
      "outsider": true,
      "children": [
        [
          {
            "id": "2",
            "name": "Bo miao",
            "title": "Aunt",
            "gender": "female"
          }
        ],
        [
          {
            "id": "3",
            "name": "Su Miao",
            "title": "Mother",
            "gender": "female",
            "children": [
              [
                {
                  "id": "12",
                  "name": "Pang Pang",
                  "title": "Wife",
                  "gender": "female",
                  "outsider": true,
                  "children": [
                    [
                      {
                        "id": "7",
                        "name": "Dan Dan",
                        "title": "Daughter",
                        "gender": "female"
                      }
                    ],
                    [
                      {
                        "id": "6",
                        "name": "Er Dan",
                        "title": "Daughter",
                        "gender": "female"
                      }
                    ]
                  ]
                },
                {
                  "id": "5",
                  "name": "Hei Hei",
                  "title": "Me",
                  "gender": "male"
                }
              ]
            ]
          },
          {
            "id": "9",
            "name": "Tie Hua",
            "title": "Father",
            "gender": "male",
            "outsider": true
          }
        ],
        [
          {
            "id": "10",
            "name": "Hong miao",
            "title": "Aunt",
            "gender": "female"
          }
        ]
      ]
    }
  ]
]
`,"./examples/family-tree-with-flat-datasource/Example.tsx":`import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import { groupFamilies } from './groupFamilies';\r
\r
// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.\r
const avatar = (filename: unknown) => \`\${import.meta.env.BASE_URL}demo/img/avatar/\${encodeURIComponent(String(filename))}\`;\r
\r
function portrait(person: NodeData, { hasChildren }: { hasChildren: boolean }) {\r
  return <>\r
    {/^(?:[1-9]|1[0-3])$/.test(String(person.id)) && <img className="avatar portrait" width={54} height={54} alt="" crossOrigin="anonymous" src={avatar(person.id + '.jpg')} />}\r
    <div className="title">{hasChildren && <i className="oci oci-menu parentNodeSymbol" />}{String(person.name)}</div>\r
    <div className="content">{String(person.title ?? '')}</div>\r
  </>;\r
}\r
\r
const families = groupFamilies(data);\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  nodeTemplate: portrait,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={families} {...options} />;\r
}\r
`,"./examples/family-tree-with-flat-datasource/data.json":`[
  {
    "id": "8",
    "parent_id": null,
    "family_id": "grandparents",
    "name": "Lao Ye",
    "title": "Grandfather",
    "gender": "male"
  },
  {
    "id": "1",
    "parent_id": null,
    "family_id": "grandparents",
    "name": "Lao Lao",
    "title": "Grandmother",
    "gender": "female",
    "outsider": true
  },
  {
    "id": "2",
    "parent_id": "1",
    "family_id": "bo",
    "name": "Bo miao",
    "title": "Aunt",
    "gender": "female"
  },
  {
    "id": "3",
    "parent_id": "1",
    "family_id": "parents",
    "name": "Su Miao",
    "title": "Mother",
    "gender": "female"
  },
  {
    "id": "9",
    "parent_id": "1",
    "family_id": "parents",
    "name": "Tie Hua",
    "title": "Father",
    "gender": "male",
    "outsider": true
  },
  {
    "id": "10",
    "parent_id": "1",
    "family_id": "hong",
    "name": "Hong miao",
    "title": "Aunt",
    "gender": "female"
  },
  {
    "id": "12",
    "parent_id": "3",
    "family_id": "own",
    "name": "Pang Pang",
    "title": "Wife",
    "gender": "female",
    "outsider": true
  },
  {
    "id": "5",
    "parent_id": "3",
    "family_id": "own",
    "name": "Hei Hei",
    "title": "Me",
    "gender": "male"
  },
  {
    "id": "7",
    "parent_id": "12",
    "family_id": "dan",
    "name": "Dan Dan",
    "title": "Daughter",
    "gender": "female"
  },
  {
    "id": "6",
    "parent_id": "12",
    "family_id": "er",
    "name": "Er Dan",
    "title": "Daughter",
    "gender": "female"
  }
]
`,"./examples/family-tree-with-flat-datasource/groupFamilies.ts":`import type { DataSource, Family, NodeData } from '@dabeng/react-orgchart';\r
\r
// Each family_id is one spouse group; its parent_id identifies the member\r
// of the previous generation to whom the group belongs.\r
export function groupFamilies(source: DataSource): Family {\r
  if (!Array.isArray(source) || source.some(Array.isArray)) throw new Error('Expected flat family records.');\r
  const rows = source as NodeData[];\r
  const people = new Map<string, NodeData>();\r
  const groups = new Map<string, NodeData[]>();\r
  for (const row of rows) {\r
    if (row.id == null || row.family_id == null || people.has(String(row.id))) throw new Error('Expected unique IDs and a family_id for each person.');\r
    const member = { ...row };\r
    delete member.children;\r
    people.set(String(member.id), member);\r
    const group = groups.get(String(member.family_id)) ?? [];\r
    group.push(member);\r
    groups.set(String(member.family_id), group);\r
  }\r
  const roots: Family = [];\r
  for (const group of groups.values()) {\r
    const parentId = group[0].parent_id;\r
    if (group.some(p => p.parent_id !== parentId)) throw new Error('Members of a family group must share a parent.');\r
    if (parentId == null) roots.push(group);\r
    else {\r
      const parent = people.get(String(parentId));\r
      if (!parent) throw new Error(\`Unknown parent: \${parentId}\`);\r
      ((parent.children ??= []) as Family).push(group);\r
    }\r
  }\r
  let count = 0;\r
  function visit(groups: Family) {\r
    for (const group of groups) for (const person of group) { count++; if (person.children) visit(person.children as Family); }\r
  }\r
  visit(roots);\r
  if (count !== rows.length) throw new Error('Family records contain a cycle.');\r
  return roots;\r
}\r
`,"./examples/familytree-custom-properties/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  nodeTemplate: person => <div className="family-person">\r
    <div className="title">{String(person.name)}</div><div className="content">{String(person.title)}</div>\r
    <div className="property-tags"><span>{String(person.gender)}</span>{person.outsider === true && <span>Spouse</span>}\r
      {person.ex === true && <span>Ex</span>}{person.adopted === true && <span>Adopted</span>}</div>\r
  </div>,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/familytree-custom-properties/data.json":`[
  [
    {
      "id": "8",
      "name": "Lao Ye",
      "title": "Grandfather",
      "gender": "male"
    },
    {
      "id": "1",
      "name": "Lao Lao",
      "title": "Grandmother",
      "gender": "female",
      "outsider": true,
      "children": [
        [
          {
            "id": "2",
            "name": "Bo miao",
            "title": "Aunt",
            "gender": "female"
          }
        ],
        [
          {
            "id": "3",
            "name": "Su Miao",
            "title": "Mother",
            "gender": "female",
            "children": [
              [
                {
                  "id": "11",
                  "name": "Pang Pang",
                  "title": "EX-Wife",
                  "gender": "female",
                  "outsider": true,
                  "ex": true,
                  "children": [
                    [
                      {
                        "id": "7",
                        "name": "Dan Dan",
                        "title": "Daughter",
                        "gender": "female"
                      }
                    ],
                    [
                      {
                        "id": "6",
                        "name": "2 Dan",
                        "title": "Daughter",
                        "gender": "female",
                        "adopted": true
                      }
                    ]
                  ]
                },
                {
                  "id": "5",
                  "name": "Hei Hei",
                  "title": "Me",
                  "gender": "male"
                },
                {
                  "id": "12",
                  "name": "2 Pang",
                  "title": "Current Wife",
                  "gender": "female",
                  "outsider": true,
                  "children": [
                    [
                      {
                        "id": "14",
                        "name": "3 Dan",
                        "title": "Daughter",
                        "gender": "female"
                      }
                    ]
                  ]
                }
              ],
              [
                {
                  "id": "13",
                  "name": "2 Hei",
                  "title": "Brother",
                  "gender": "male"
                }
              ]
            ]
          },
          {
            "id": "9",
            "name": "Tie Hua",
            "title": "Father",
            "gender": "male",
            "outsider": true
          }
        ],
        [
          {
            "id": "10",
            "name": "Hong miao",
            "title": "Aunt",
            "gender": "female"
          }
        ]
      ]
    }
  ]
]
`,"./examples/filter-node/Example.tsx":`import { useMemo, useState } from 'react';\r
import { OrgChart, type ChartOptions, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const [query, setQuery] = useState('');\r
  const filtered = useMemo(() => {\r
    const term = query.trim().toLowerCase();\r
    function keep(node: NodeData): NodeData | null {\r
      const children = (node.children as NodeData[] | undefined)?.map(keep).filter(n => n !== null);\r
      const matches = [node.name, node.title, node.id].join(' ').toLowerCase().includes(term);\r
      return matches || children?.length ? { ...node, children } : null;\r
    }\r
    return term ? keep(data) : data;\r
  }, [query]);\r
  return <>\r
    <label>Filter <input value={query} onChange={e => setQuery(e.target.value)} /></label>\r
    {filtered ? <OrgChart data={filtered} {...options} /> : <p>No matches</p>}\r
  </>;\r
}\r
`,"./examples/filter-node/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Li Jing",
          "title": "senior engineer",
          "id": "n3"
        },
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "children": [
            {
              "name": "To To",
              "title": "engineer",
              "id": "n5"
            },
            {
              "name": "Fei Fei",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xuan Xuan",
              "title": "engineer",
              "id": "n7"
            }
          ],
          "id": "n4"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "id": "n9"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n11"
            },
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n12"
            },
            {
              "name": "Zai Zai",
              "title": "engineer",
              "id": "n13"
            }
          ],
          "id": "n10"
        }
      ],
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/flat-datasource/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import './style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {};\r
\r
export default function Example() {\r
  return <div data-demo="flat-datasource"><OrgChart data={data} {...options} /></div>;\r
}\r
`,"./examples/flat-datasource/data.json":`[
  {
    "id": 1,
    "name": "ELECTRONICS",
    "parent_id": null
  },
  {
    "id": 2,
    "name": "TELEVISIONS",
    "parent_id": 1
  },
  {
    "id": 3,
    "name": "TUBE",
    "parent_id": 2
  },
  {
    "id": 4,
    "name": "LCD",
    "parent_id": 2
  },
  {
    "id": 5,
    "name": "PLASMA",
    "parent_id": 2
  },
  {
    "id": 6,
    "name": "PORTABLE ELECTRONICS",
    "parent_id": 1
  },
  {
    "id": 7,
    "name": "MP3 PLAYERS",
    "parent_id": 6
  },
  {
    "id": 8,
    "name": "FLASH",
    "parent_id": 7
  },
  {
    "id": 9,
    "name": "CD PLAYERS",
    "parent_id": 6
  },
  {
    "id": 10,
    "name": "2 WAY RADIOS",
    "parent_id": 6
  }
]
`,"./examples/flat-datasource/style.css":`[data-demo="flat-datasource"] .orgchart { --oc-node-width: 210px; }\r
`,"./examples/get-flat-datasource/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  draggable: true,\r
};\r
\r
export default function Example() {\r
  const [list, setList] = useState<HTMLUListElement | null>(null);\r
  const chart = useRef<ChartHandle>(null);\r
  const [json, setJson] = useState("");\r
  return <>\r
    <ul hidden ref={setList}>\r
    <li data-id="n1">Lao Lao\r
      <ul>\r
        <li data-id="n2">Bo Miao</li>\r
        <li data-id="n3">Su Miao\r
          <ul>\r
            <li data-id="n4">Tie Hua</li>\r
            <li data-id="n5">Hei Hei\r
              <ul>\r
                <li data-id="n6">Pang Pang</li>\r
                <li data-id="n7">Xiang Xiang</li>\r
              </ul>\r
            </li>\r
          </ul>\r
        </li>\r
      </ul>\r
    </li>\r
  </ul>\r
    {list && <OrgChart ref={chart} data={list} {...options} />}\r
    <button onClick={() => setJson(JSON.stringify(chart.current?.getFlatDatasource(), null, 2))}>Export flat records</button>\r
    <pre>{json}</pre>\r
  </>;\r
}\r
`,"./examples/get-hierarchy/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {};\r
\r
export default function Example() {\r
  const [list, setList] = useState<HTMLUListElement | null>(null);\r
  const chart = useRef<ChartHandle>(null);\r
  const [json, setJson] = useState("");\r
  return <>\r
    <ul hidden ref={setList}>\r
    <li data-id="n1">Lao Lao\r
      <ul>\r
        <li data-id="n2">Bo Miao</li>\r
        <li data-id="n3">Su Miao\r
          <ul>\r
            <li data-id="n4">Tie Hua</li>\r
            <li data-id="n5">Hei Hei\r
              <ul>\r
                <li data-id="n6">Pang Pang</li>\r
                <li data-id="n7">Xiang Xiang</li>\r
              </ul>\r
            </li>\r
          </ul>\r
        </li>\r
      </ul>\r
    </li>\r
  </ul>\r
    {list && <OrgChart ref={chart} data={list} {...options} />}\r
    <button onClick={() => setJson(JSON.stringify(chart.current?.getHierarchy(true), null, 2))}>Export hierarchy</button>\r
    <pre>{json}</pre>\r
  </>;\r
}\r
`,"./examples/get-related-nodes/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import './style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  verticalLevel: 4, visibleLevel: 6,\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [relations, setRelations] = useState<Record<string, string[]>>({});\r
  return <div onClick={event => {\r
    const api = chart.current;\r
    const node = event.target instanceof Element && event.target.closest<HTMLElement>('.node');\r
    if (!api || !node) return;\r
    api.chart?.querySelectorAll('[data-relation]').forEach(el => el.removeAttribute('data-relation'));\r
    const parent = api.getParent(node);\r
    const groups = { parent: parent ? [parent] : [], children: api.getChildren(node), siblings: api.getSiblings(node) };\r
    for (const [relation, nodes] of Object.entries(groups)) {\r
      nodes.forEach(el => { el.dataset.relation = relation; });\r
    }\r
    setRelations(Object.fromEntries(Object.entries(groups).map(([relation, nodes]) => [relation, nodes.map(el => el.id)])));\r
  }}>\r
    <OrgChart ref={chart} data={data} {...options} />\r
    <pre>{JSON.stringify(relations, null, 2)}</pre>\r
  </div>;\r
}\r
`,"./examples/get-related-nodes/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "name": "Er Dan",
                  "title": "engineer",
                  "id": "n8"
                },
                {
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "name": "Si Dan",
                      "title": "intern",
                      "id": "n10"
                    },
                    {
                      "name": "Wu Dan",
                      "title": "intern",
                      "id": "n11"
                    }
                  ],
                  "id": "n9"
                }
              ],
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Bing Qin",
          "title": "senior engineer",
          "children": [
            {
              "name": "John",
              "title": "engineer",
              "id": "n15"
            },
            {
              "name": "Do",
              "title": "UE engineer",
              "id": "n16"
            }
          ],
          "id": "n14"
        },
        {
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "name": "Er Yue",
              "title": "engineer",
              "id": "n18"
            },
            {
              "name": "San Yue",
              "title": "UE engineer",
              "id": "n19"
            }
          ],
          "id": "n17"
        }
      ],
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/get-related-nodes/style.css":`.orgchart [data-relation="parent"] > .title { background: #305b93; }\r
.orgchart [data-relation="children"] > .title { background: #9b450b; }\r
.orgchart [data-relation="siblings"] > .title { background: #765283; }\r
`,"./examples/integrate-map/Example.tsx":`import { useEffect, useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import { OfficeMap } from './OfficeMap';\r
import './style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [selected, setSelected] = useState<NodeData>();\r
  const [rows, setRows] = useState<NodeData[]>([]);\r
  useEffect(() => {\r
    const records = chart.current?.getFlatDatasource();\r
    if (Array.isArray(records)) setRows(records);\r
  }, []);\r
  return <>\r
    <div onClick={event => {\r
      const id = event.target instanceof Element && event.target.closest('.node')?.id;\r
      setSelected(rows.find(row => String(row.id) === id));\r
    }}><OrgChart ref={chart} data={data} {...options} /></div>\r
    <OfficeMap rows={rows} selected={selected} />\r
  </>;\r
}\r
`,"./examples/integrate-map/OfficeMap.tsx":`import { useEffect, useRef, useState } from 'react';\r
import Map from 'ol/Map.js';\r
import View from 'ol/View.js';\r
import TileLayer from 'ol/layer/Tile.js';\r
import VectorLayer from 'ol/layer/Vector.js';\r
import XYZ from 'ol/source/XYZ.js';\r
import VectorSource from 'ol/source/Vector.js';\r
import Feature from 'ol/Feature.js';\r
import Point from 'ol/geom/Point.js';\r
import { fromLonLat } from 'ol/proj.js';\r
import type { NodeData } from '@dabeng/react-orgchart';\r
import 'ol/ol.css';\r
\r
const locationOf = (row?: NodeData) => {\r
  const xy = row?.position;\r
  return Array.isArray(xy) && xy.length === 2 && xy.every(Number.isFinite) ? fromLonLat(xy) : null;\r
};\r
export function OfficeMap({ rows, selected }: { rows: NodeData[]; selected?: NodeData }) {\r
  const target = useRef<HTMLDivElement>(null);\r
  const [view] = useState(() => new View({ center: fromLonLat([-83, 37]), zoom: 4 }));\r
  const [points] = useState(() => new VectorSource());\r
  const [unavailable, setUnavailable] = useState(false);\r
  useEffect(() => {\r
    const tiles = new XYZ({ attributions: '© OpenStreetMap contributors © CARTO',\r
      crossOrigin: 'anonymous', url: 'https://{a-d}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png' });\r
    tiles.on('tileloaderror', () => setUnavailable(true));\r
    const map = new Map({ target: target.current!, view, layers: [new TileLayer({ source: tiles }), new VectorLayer({ source: points })] });\r
    return () => { map.setTarget(undefined); map.dispose(); };\r
  }, [view, points]);\r
  useEffect(() => {\r
    points.clear();\r
    for (const row of rows) {\r
      const position = locationOf(row);\r
      if (position) points.addFeature(new Feature({ geometry: new Point(position), name: row.name }));\r
    }\r
  }, [rows, points]);\r
  useEffect(() => {\r
    const center = locationOf(selected);\r
    if (center) { view.cancelAnimations(); view.animate({ center, zoom: 8, duration: 400 }); }\r
  }, [selected, view]);\r
  return <section className="map-section"><header><strong>{String(selected?.title ?? 'Office locations')}</strong>\r
    {locationOf(selected) && \` · \${(selected!.position as number[]).join(', ')}\`}</header>\r
    <div className="office-map" ref={target} aria-label="Office locations map" />\r
    {unavailable && <small>Some basemap tiles could not be loaded. Office coordinates are shown independently.</small>}\r
  </section>;\r
}\r
`,"./examples/integrate-map/data.json":`{
  "name": "Lao Lao",
  "title": "President Office",
  "position": [
    -87.629798,
    41.878114
  ],
  "children": [
    {
      "name": "Bo Miao",
      "title": "Administration  Dept.",
      "position": [
        -83.045754,
        42.331427
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "R & D Dept.",
      "position": [
        -81.694361,
        41.49932
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "Product Dept.",
      "position": [
        -71.05888,
        42.360082
      ],
      "id": "n4"
    },
    {
      "name": "Yu Li",
      "title": "Legal Dept.",
      "position": [
        -74.005941,
        40.712784
      ],
      "id": "n5"
    },
    {
      "name": "Hong Miao",
      "title": "Finance Dept.",
      "position": [
        -80.843127,
        35.227087
      ],
      "id": "n6"
    },
    {
      "name": "Yu Wei",
      "title": "Security Dept.",
      "position": [
        -81.655651,
        30.332184
      ],
      "id": "n7"
    },
    {
      "name": "Chun Miao",
      "title": "HR Dept. ",
      "position": [
        -81.379236,
        28.538335
      ],
      "id": "n8"
    },
    {
      "name": "Yu Tie",
      "title": "Marketing Dept.",
      "position": [
        -80.19179,
        25.76168
      ],
      "id": "n9"
    }
  ],
  "id": "n1"
}
`,"./examples/integrate-map/style.css":`.office-map { height: 280px; }\r
`,"./examples/left2right/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  direction: 'l2r',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/left2right/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n6"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n7"
    }
  ],
  "id": "n1"
}
`,"./examples/level-offset/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  createNode: (element, node) => {\r
    const offset = Number(node.levelOffset || 0) * 70;\r
    if (!offset) return;\r
    element.style.marginTop = offset + 'px';\r
    element.style.setProperty('--top', (-11 - offset) + 'px');\r
    element.style.setProperty('--height', (9 + offset) + 'px');\r
    element.style.setProperty('--top-cross-point', (-13 - offset) + 'px');\r
    element.style.setProperty('--height-cross-point', (11 + offset) + 'px');\r
  },\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/level-offset/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "levelOffset": 1,
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n6"
            }
          ],
          "id": "n5"
        },
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "levelOffset": 1,
          "id": "n7"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "levelOffset": 2,
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/local-datasource/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/local-datasource/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n6"
            }
          ],
          "id": "n5"
        },
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "id": "n7"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/minimap/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  pan: true, zoom: true, minimap: true,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/minimap/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Ling",
          "title": "senior engineer",
          "id": "n3"
        },
        {
          "name": "Qing",
          "title": "product designer",
          "id": "n4"
        },
        {
          "name": "Yao",
          "title": "quality engineer",
          "id": "n5"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "children": [
                {
                  "name": "Ke Xin",
                  "title": "staff engineer",
                  "children": [
                    {
                      "name": "Iris Sun",
                      "title": "technical lead",
                      "children": [
                        {
                          "name": "Nina Wu",
                          "title": "platform engineer",
                          "children": [
                            {
                              "name": "Ethan Lin",
                              "title": "principal engineer",
                              "children": [
                                {
                                  "name": "Mila Tan",
                                  "title": "engineering manager",
                                  "children": [
                                    {
                                      "name": "Sophie He",
                                      "title": "senior platform engineer",
                                      "children": [
                                        {
                                          "name": "Leo Fang",
                                          "title": "platform architect",
                                          "children": [
                                            {
                                              "name": "Grace Qian",
                                              "title": "director of engineering",
                                              "children": [
                                                {
                                                  "name": "Victor Shen",
                                                  "title": "vp of infrastructure",
                                                  "children": [
                                                    {
                                                      "name": "Hazel Zhou",
                                                      "title": "cto advisor",
                                                      "children": [
                                                        {
                                                          "name": "Ryan Luo",
                                                          "title": "chief architect",
                                                          "children": [
                                                            {
                                                              "name": "Ava Meng",
                                                              "title": "distinguished engineer",
                                                              "children": [
                                                                {
                                                                  "name": "Noah Yao",
                                                                  "title": "innovation fellow",
                                                                  "children": [
                                                                    {
                                                                      "name": "Ella Jin",
                                                                      "title": "research director",
                                                                      "children": [
                                                                        {
                                                                          "name": "Caleb Xu",
                                                                          "title": "systems strategist",
                                                                          "children": [
                                                                            {
                                                                              "name": "Ruby Dai",
                                                                              "title": "transformation lead",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Simon Pei",
                                                                                  "title": "program executive",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Tina Mo",
                                                                                      "title": "senior advisor",
                                                                                      "id": "n26"
                                                                                    }
                                                                                  ],
                                                                                  "id": "n25"
                                                                                }
                                                                              ],
                                                                              "id": "n24"
                                                                            }
                                                                          ],
                                                                          "id": "n23"
                                                                        }
                                                                      ],
                                                                      "id": "n22"
                                                                    }
                                                                  ],
                                                                  "id": "n21"
                                                                }
                                                              ],
                                                              "id": "n20"
                                                            }
                                                          ],
                                                          "id": "n19"
                                                        }
                                                      ],
                                                      "id": "n18"
                                                    }
                                                  ],
                                                  "id": "n17"
                                                }
                                              ],
                                              "id": "n16"
                                            }
                                          ],
                                          "id": "n15"
                                        }
                                      ],
                                      "id": "n14"
                                    }
                                  ],
                                  "id": "n13"
                                }
                              ],
                              "id": "n12"
                            }
                          ],
                          "id": "n11"
                        },
                        {
                          "name": "Owen Gu",
                          "title": "site reliability engineer",
                          "id": "n27"
                        }
                      ],
                      "id": "n10"
                    }
                  ],
                  "id": "n9"
                }
              ],
              "id": "n8"
            },
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n28"
            },
            {
              "name": "Dan Dan",
              "title": "QA engineer",
              "id": "n29"
            }
          ],
          "id": "n7"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Jia Jia",
              "title": "engineer",
              "id": "n31"
            },
            {
              "name": "Ming Ming",
              "title": "DevOps engineer",
              "id": "n32"
            }
          ],
          "id": "n30"
        }
      ],
      "id": "n6"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Fei Fei",
          "title": "product manager",
          "id": "n34"
        },
        {
          "name": "A Hui",
          "title": "data analyst",
          "id": "n35"
        },
        {
          "name": "Xiao Yu",
          "title": "support lead",
          "id": "n36"
        }
      ],
      "id": "n33"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "children": [
        {
          "name": "Lin Lin",
          "title": "solution architect",
          "id": "n38"
        },
        {
          "name": "Qiao Qiao",
          "title": "technical writer",
          "id": "n39"
        },
        {
          "name": "Ran Ran",
          "title": "operations specialist",
          "id": "n40"
        }
      ],
      "id": "n37"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "children": [
        {
          "name": "An An",
          "title": "research engineer",
          "id": "n42"
        },
        {
          "name": "Le Le",
          "title": "frontend engineer",
          "id": "n43"
        },
        {
          "name": "Tao Tao",
          "title": "backend engineer",
          "id": "n44"
        }
      ],
      "id": "n41"
    }
  ],
  "id": "n1"
}
`,"./examples/nodes-of-different-widths/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import './style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  return <div data-demo="nodes-of-different-widths"><OrgChart data={data} {...options} /></div>;\r
}\r
`,"./examples/nodes-of-different-widths/data.json":`{
  "name": "Lao Lao",
  "title": "Lorem ipsum dolor sit amet",
  "children": [
    {
      "name": "Bo Miao",
      "title": "consectetur adipiscing elit",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "Nulla accumsan, metus ultrices eleifend gravida",
      "children": [
        {
          "name": "Tie Hua",
          "title": "nulla nunc varius lectus, nec rutrum justo nibh eu lectus",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "Ut vulputate semper dui",
          "children": [
            {
              "name": "Dan Dan",
              "title": "Fusce erat odio, sollicitudin vel erat vel",
              "id": "n6"
            }
          ],
          "id": "n5"
        },
        {
          "name": "Pang Pang",
          "title": "interdum mattis neque",
          "id": "n7"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "Curabitur accumsan turpis pharetra augue tincidunt blandit",
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/nodes-of-different-widths/style.css":`[data-demo="nodes-of-different-widths"] .node :is(.title,.content) { width: auto; min-width: 64px; padding-inline: 5px; }
[data-demo="nodes-of-different-widths"] .node { width: max-content; }
`,"./examples/ondemand-loading-data/Example.tsx":`import { createContext, useContext, useEffect, useRef, useState, type RefObject } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle, type DataSource, type NodeData } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import ancestors from './ancestors-n1.json?url&no-inline';\r
import n2Children from './descendants-n2.json?url&no-inline';\r
import n3Children from './descendants-n3.json?url&no-inline';\r
\r
const requests: Record<string, string> = { n1: ancestors, n2: n2Children, n3: n3Children };\r
export const Loading = createContext({ load: (_id: string) => {}, states: {} as Record<string, string> });\r
\r
function Person({ node }: { node: NodeData }) {\r
  const { states, load } = useContext(Loading);\r
  const id = String(node.id);\r
  return <><div className="title">{String(node.name)}</div><div className="content">{String(node.title ?? '')}</div>\r
    {requests[id] && <button className="load-button" disabled={!!states[id]} onClick={() => load(id)}>\r
      {states[id] || (id === 'n1' ? 'Load ancestors' : 'Load children')}\r
    </button>}\r
    {id === 'n1' && !states[id] && <button className="load-button" onClick={() => load(id)}>Load siblings</button>}</>;\r
}\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  nodeTemplate: node => <Person node={node} />,\r
};\r
\r
export function useRelationships(chart: RefObject<ChartHandle | null>, source: DataSource | null, setError: (message: string) => void) {\r
  const lookup = (id: string) => chart.current?.chart?.querySelector<HTMLElement>(\`.node[id="\${CSS.escape(id)}"]\`);\r
  const [states, setStates] = useState<Record<string, string>>({});\r
  const pending = useRef(new Map<string, AbortController>());\r
  useEffect(() => {\r
    setStates({});\r
    const requests = pending.current;\r
    return () => { requests.forEach(c => c.abort()); requests.clear(); };\r
  }, [source]);\r
  const load = async (id: string) => {\r
    const api = chart.current, node = lookup(id);\r
    if (!api || !node || states[id] || pending.current.has(id)) return;\r
    setError('');\r
    const request = new AbortController();\r
    pending.current.set(id, request);\r
    setStates(s => ({ ...s, [id]: 'Loading…' }));\r
    try {\r
      const response = await fetch(requests[id], { signal: request.signal });\r
      if (!response.ok) throw new Error('HTTP ' + response.status);\r
      const records = await response.json();\r
      const current = lookup(id);\r
      if (request.signal.aborted || !current) return;\r
      if (id === 'n1' ? api.getParent(current) : api.getChildren(current).length) throw new Error('This relationship already exists.');\r
      if (id === 'n1') api.addAncestors(records, records.id);\r
      else api.addChildren(current, records);\r
      setStates(s => ({ ...s, [id]: id === 'n1' ? 'Ancestors loaded' : 'Children loaded' }));\r
    } catch (error) {\r
      if (!request.signal.aborted) { setError(String(error)); setStates(s => ({ ...s, [id]: '' })); }\r
    } finally { if (pending.current.get(id) === request) pending.current.delete(id); }\r
  };\r
  return { states, load };\r
}\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [error, setError] = useState('');\r
  const relationships = useRelationships(chart, data, setError);\r
  return <Loading.Provider value={relationships}>\r
    {error && <p role="alert">{error}</p>}\r
    <OrgChart ref={chart} data={data} {...options} />\r
  </Loading.Provider>;\r
}\r
`,"./examples/ondemand-loading-data/ancestors-n1.json":`{
  "id": "n0",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "n10",
      "name": "Bo Miao",
      "title": "department engineer"
    },
    {
      "id": "n11",
      "name": "Yu Jie",
      "title": "department engineer"
    },
    {
      "id": "n12",
      "name": "Yu Li",
      "title": "department engineer"
    },
    {
      "id": "n13",
      "name": "Hong Miao",
      "title": "department engineer"
    },
    {
      "id": "n14",
      "name": "Yu Wei",
      "title": "department engineer"
    },
    {
      "id": "n15",
      "name": "Chun Miao",
      "title": "department engineer"
    },
    {
      "id": "n16",
      "name": "Yu Tie",
      "title": "department engineer"
    }
  ]
}
`,"./examples/ondemand-loading-data/data.json":`{
  "id": "n1",
  "name": "Su Miao",
  "title": "department manager",
  "children": [
    {
      "id": "n2",
      "name": "Tie Hua",
      "title": "senior engineer"
    },
    {
      "id": "n3",
      "name": "Hei Hei",
      "title": "senior engineer"
    }
  ]
}
`,"./examples/ondemand-loading-data/descendants-n2.json":`[
  {
    "id": "n4",
    "name": "Xiang Xiang",
    "title": "engineer"
  }
]
`,"./examples/ondemand-loading-data/descendants-n3.json":`[
  {
    "id": "n5",
    "name": "Pang Pang",
    "title": "engineer",
    "children": [
      {
        "id": "n6",
        "name": "Er Dan",
        "title": "UE engineer"
      }
    ]
  },
  {
    "id": "n7",
    "name": "Dan Dan",
    "title": "engineer"
  }
]
`,"./examples/option-createNode/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.\r
const avatar = (filename: unknown) => \`\${import.meta.env.BASE_URL}demo/img/avatar/\${encodeURIComponent(String(filename))}\`;\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  visibleLevel: 2,\r
  createNode: (element, node) => {\r
    const tag = document.createElement('span');\r
    tag.className = 'node-tag';\r
    tag.textContent = \`Employee \${node.id}\`;\r
    element.append(tag);\r
  },\r
  nodeTemplate: node => <><div className="title">{String(node.name)}</div>\r
    <div className="content">{String(node.title ?? '')}</div>\r
    {/^(?:[1-9]|1[0-3])$/.test(String(node.id)) && <details><summary>Portrait</summary>\r
      <img width={54} alt={String(node.name)} src={avatar(node.id + '.jpg')} /></details>}</>,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/option-createNode/data.json":`{
  "id": "1",
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "id": "2",
      "name": "Bo Miao",
      "title": "department manager"
    },
    {
      "id": "3",
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "id": "4",
          "name": "Tie Hua",
          "title": "senior engineer"
        },
        {
          "id": "5",
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "id": "6",
              "name": "Pang Pang",
              "title": "engineer"
            },
            {
              "id": "7",
              "name": "Xiang Xiang",
              "title": "UE engineer"
            }
          ]
        }
      ]
    },
    {
      "id": "8",
      "name": "Yu Jie",
      "title": "department manager"
    },
    {
      "id": "9",
      "name": "Yu Li",
      "title": "department manager"
    },
    {
      "id": "10",
      "name": "Hong Miao",
      "title": "department manager"
    },
    {
      "id": "11",
      "name": "Yu Wei",
      "title": "department manager"
    },
    {
      "id": "12",
      "name": "Chun Miao",
      "title": "department manager"
    },
    {
      "id": "13",
      "name": "Yu Tie",
      "title": "department manager"
    }
  ]
}
`,"./examples/options-compact-drag/Example.tsx":`import { useEffect, useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import './style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  compact: true, draggable: true, pan: true, zoom: true, zoominLimit: 2,\r
  createNode: (element, node) => { element.dataset.kind = String(node.kind); },\r
  dropCriteria: (dragged, parent, target) =>\r
    dragged.dataset.kind === 'member' && target.dataset.kind === 'team' && parent !== target,\r
};\r
\r
export default function Example() {\r
  const frame = useRef<HTMLDivElement>(null);\r
  const [assignment, setAssignment] = useState('Drag a member to a different team.');\r
  useEffect(() => {\r
    const host = frame.current;\r
    const onDrop = (event: Event) => {\r
      const { draggedNode, dropZone } = (event as CustomEvent<{ draggedNode: HTMLElement; dropZone: HTMLElement }>).detail;\r
      setAssignment([draggedNode, dropZone].map(el => el.querySelector(':scope > .title')?.textContent).join(' / '));\r
    };\r
    host?.addEventListener('nodedrop.orgchart', onDrop);\r
    return () => host?.removeEventListener('nodedrop.orgchart', onDrop);\r
  }, [frame]);\r
  return <div ref={frame} data-demo="options-compact-drag"><output>{assignment}</output>\r
    <OrgChart data={data} {...options} />\r
  </div>;\r
}\r
`,"./examples/options-compact-drag/data.json":`{
  "id": "studio",
  "name": "Lao Lao",
  "title": "Studio director",
  "kind": "director",
  "children": [
    {
      "id": "engineering-team",
      "name": "Engineering",
      "title": "Delivery team",
      "kind": "team",
      "children": [
        {
          "id": "member-tie",
          "name": "Tie Hua",
          "title": "Services engineer",
          "kind": "member"
        },
        {
          "id": "member-hei",
          "name": "Hei Hei",
          "title": "Platform engineer",
          "kind": "member"
        },
        {
          "id": "member-pang",
          "name": "Pang Pang",
          "title": "API engineer",
          "kind": "member"
        },
        {
          "id": "member-xiang",
          "name": "Xiang Xiang",
          "title": "UI engineer",
          "kind": "member"
        },
        {
          "id": "member-dan",
          "name": "Dan Dan",
          "title": "Quality engineer",
          "kind": "member"
        },
        {
          "id": "member-yu",
          "name": "Yu Wei",
          "title": "Data engineer",
          "kind": "member"
        },
        {
          "id": "member-chun",
          "name": "Chun Miao",
          "title": "Release engineer",
          "kind": "member"
        },
        {
          "id": "member-hong",
          "name": "Hong Miao",
          "title": "Security engineer",
          "kind": "member"
        }
      ]
    },
    {
      "id": "product-team",
      "name": "Product",
      "title": "Experience team",
      "kind": "team",
      "children": [
        {
          "id": "member-bo",
          "name": "Bo Miao",
          "title": "Product owner",
          "kind": "member"
        },
        {
          "id": "member-jie",
          "name": "Yu Jie",
          "title": "UX researcher",
          "kind": "member"
        },
        {
          "id": "member-li",
          "name": "Yu Li",
          "title": "Product designer",
          "kind": "member"
        },
        {
          "id": "member-miao",
          "name": "Su Miao",
          "title": "Content designer",
          "kind": "member"
        }
      ]
    }
  ]
}
`,"./examples/options-compact-drag/style.css":`[data-demo="options-compact-drag"] .orgchart .node[data-kind="team"] > .title { background-color: var(--oc-control-hover-color); }
[data-demo="options-compact-drag"] .orgchart .node[data-kind="team"] > .content { border-color: var(--oc-control-hover-color); }
`,"./examples/options-export-navigation/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import './style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'role',\r
  direction: 'b2t', nodeId: 'key', nodeTitle: 'employee',\r
  pan: true, zoom: true, zoominLimit: 2, chartClass: 'delivery-chart',\r
  exportButton: true, exportFilename: 'Regional-Delivery', exportButtonName: 'Export PDF',\r
  exportFileextension: 'pdf', exportScale: 2,\r
  createNode: (element, node) => { if (node.region) element.dataset.region = String(node.region); },\r
};\r
\r
export default function Example() {\r
  return <div data-demo="options-export-navigation"><OrgChart data={data} {...options} /></div>;\r
}\r
`,"./examples/options-export-navigation/data.json":`{
  "key": "delivery-director",
  "employee": "Lao Lao",
  "role": "Delivery director",
  "children": [
    {
      "key": "west-manager",
      "employee": "Bo Miao",
      "role": "West manager",
      "region": "west",
      "children": [
        {
          "key": "west-planning",
          "employee": "Tie Hua",
          "role": "Planning lead",
          "region": "west"
        },
        {
          "key": "west-logistics",
          "employee": "Yu Jie",
          "role": "Logistics lead",
          "region": "west"
        }
      ]
    },
    {
      "key": "east-manager",
      "employee": "Su Miao",
      "role": "East manager",
      "region": "east",
      "children": [
        {
          "key": "east-planning",
          "employee": "Hei Hei",
          "role": "Planning lead",
          "region": "east"
        },
        {
          "key": "east-logistics",
          "employee": "Yu Li",
          "role": "Logistics lead",
          "region": "east"
        }
      ]
    }
  ]
}
`,"./examples/options-export-navigation/style.css":`[data-demo="options-export-navigation"] .delivery-chart .node[data-region="west"] .title { background-color: var(--oc-control-hover-color); }
[data-demo="options-export-navigation"] .delivery-chart .node[data-region="west"] .content { border-color: var(--oc-control-hover-color); }
[data-demo="options-export-navigation"] .delivery-chart .node[data-region="east"] .title { background-color: #a53f60; }
[data-demo="options-export-navigation"] .delivery-chart .node[data-region="east"] .content { border-color: #a53f60; }
`,"./examples/options-horizontal-template/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import './style.css';\r
import data from './data.json';\r
\r
const customIcons = {\r
  theme: 'fa-solid fa-sm', parentNode: 'fa-user-tie', expandToUp: 'fa-angles-up',\r
  collapseToDown: 'fa-angles-down', collapseToLeft: 'fa-angles-left', expandToRight: 'fa-angles-right',\r
  collapsed: 'fa-circle-plus', expanded: 'fa-circle-minus',\r
};\r
\r
// Serve the sample portraits (or your own JPEGs) from public/demo/img/avatar/.\r
const avatar = (filename: unknown) => \`\${import.meta.env.BASE_URL}demo/img/avatar/\${encodeURIComponent(String(filename))}\`;\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'role',\r
  direction: 'l2r', nodeId: 'key', nodeTitle: 'label',\r
  pan: true, zoom: true, zoominLimit: 2, toggleSiblingsResp: true,\r
  icons: customIcons,\r
  createNode: (element, node) => {\r
    element.dataset.office = String(node.office);\r
    element.title = [node.label, node.role, node.office].join(' — ');\r
  },\r
  nodeTemplate: node => <>\r
    <div className="title"><img className="avatar" alt="" src={avatar(node.avatar)} />{String(node.label)}</div>\r
    <div className="content">{String(node.role)}</div>\r
  </>,\r
};\r
\r
export default function Example() {\r
  return <div data-demo="options-horizontal-template"><OrgChart data={data} {...options} /></div>;\r
}\r
`,"./examples/options-horizontal-template/data.json":`{
  "key": "design-director",
  "label": "Lao Lao",
  "role": "Design director",
  "office": "Shanghai",
  "avatar": "1.jpg",
  "children": [
    {
      "key": "research-lead",
      "label": "Bo Miao",
      "role": "Research lead",
      "office": "Beijing",
      "avatar": "2.jpg",
      "children": [
        {
          "key": "researcher",
          "label": "Yu Jie",
          "role": "UX researcher",
          "office": "Beijing",
          "avatar": "3.jpg"
        }
      ]
    },
    {
      "key": "experience-lead",
      "label": "Su Miao",
      "role": "Experience lead",
      "office": "Shanghai",
      "avatar": "4.jpg",
      "children": [
        {
          "key": "designer",
          "label": "Tie Hua",
          "role": "Product designer",
          "office": "Shanghai",
          "avatar": "5.jpg"
        },
        {
          "key": "content-designer",
          "label": "Hei Hei",
          "role": "Content designer",
          "office": "Shanghai",
          "avatar": "6.jpg"
        }
      ]
    },
    {
      "key": "systems-lead",
      "label": "Hong Miao",
      "role": "Design systems lead",
      "office": "Shenzhen",
      "avatar": "7.jpg"
    }
  ]
}
`,"./examples/options-horizontal-template/style.css":`[data-demo="options-horizontal-template"] .orgchart .node .avatar { float: left; width: 18px; height: 18px; margin: 1px 3px; object-fit: cover; border-radius: 3px; }
[data-demo="options-horizontal-template"] .orgchart .node .edge::before { color: var(--oc-control-hover-color); }
`,"./examples/options-hybrid-navigation/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  verticalLevel: 3, visibleLevel: 3, toggleSiblingsResp: true,\r
  pan: true, zoom: true, minimap: true, zoomoutLimit: 0.5, zoominLimit: 2,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/options-hybrid-navigation/data.json":`{
  "id": "platform",
  "name": "Lao Lao",
  "title": "Platform director",
  "children": [
    {
      "id": "engineering",
      "name": "Su Miao",
      "title": "Engineering manager",
      "children": [
        {
          "id": "services",
          "name": "Tie Hua",
          "title": "Services lead",
          "children": [
            {
              "id": "api",
              "name": "Pang Pang",
              "title": "API engineer"
            },
            {
              "id": "data",
              "name": "Xiang Xiang",
              "title": "Data engineer"
            }
          ]
        },
        {
          "id": "quality",
          "name": "Hei Hei",
          "title": "Quality lead",
          "children": [
            {
              "id": "automation",
              "name": "Dan Dan",
              "title": "Automation engineer"
            }
          ]
        }
      ]
    },
    {
      "id": "product",
      "name": "Bo Miao",
      "title": "Product manager",
      "children": [
        {
          "id": "design",
          "name": "Yu Jie",
          "title": "Design lead",
          "children": [
            {
              "id": "research",
              "name": "Yu Li",
              "title": "UX researcher"
            },
            {
              "id": "experience",
              "name": "Hong Miao",
              "title": "Product designer"
            }
          ]
        }
      ]
    },
    {
      "id": "operations",
      "name": "Chun Miao",
      "title": "Operations manager",
      "children": [
        {
          "id": "reliability",
          "name": "Yu Wei",
          "title": "Reliability lead",
          "children": [
            {
              "id": "infrastructure",
              "name": "Yu Tie",
              "title": "Infrastructure engineer"
            }
          ]
        }
      ]
    }
  ]
}
`,"./examples/pan-zoom/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  pan: true, zoom: true,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/pan-zoom/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "id": "n8"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "id": "n9"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n10"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "id": "n11"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/reload-data/Example.tsx":`import { useState } from 'react';\r
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import chart2 from './chart-2.json';\r
import chart3 from './chart-3.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const [index, setIndex] = useState(0);\r
  const teams = [data, chart2, chart3];\r
  return <>\r
    {teams.map((_, i) => <button key={i} aria-pressed={i === index} onClick={() => setIndex(i)}>Chart {i + 1}</button>)}\r
    <OrgChart data={teams[index]} {...options} />\r
  </>;\r
}\r
`,"./examples/reload-data/chart-2.json":`{
  "name": "Su Miao",
  "title": "department manager",
  "children": [
    {
      "name": "Tie Hua",
      "title": "senior engineer",
      "id": "n2"
    },
    {
      "name": "Hei Hei",
      "title": "senior engineer",
      "id": "n3"
    }
  ],
  "id": "n1"
}
`,"./examples/reload-data/chart-3.json":`{
  "name": "Hei Hei",
  "title": "senior engineer",
  "children": [
    {
      "name": "Pang Pang",
      "title": "engineer",
      "id": "n2"
    },
    {
      "name": "Dan Zai",
      "title": "UE engineer",
      "id": "n3"
    },
    {
      "name": "2Dan Zai",
      "title": "UE engineer",
      "id": "n4"
    }
  ],
  "id": "n1"
}
`,"./examples/reload-data/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "id": "n3"
    },
    {
      "name": "Yu Jie",
      "title": "department manager",
      "id": "n4"
    },
    {
      "name": "Yu Li",
      "title": "department manager",
      "id": "n5"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n6"
    },
    {
      "name": "Yu Wei",
      "title": "department manager",
      "id": "n7"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n8"
    },
    {
      "name": "Yu Tie",
      "title": "department manager",
      "id": "n9"
    }
  ],
  "id": "n1"
}
`,"./examples/report-path/Example.tsx":`import { useRef, useState } from 'react';\r
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
import './style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const chart = useRef<ChartHandle>(null);\r
  const [path, setPath] = useState<string[]>([]);\r
  return <div onClick={event => {\r
    const api = chart.current;\r
    if (!api || !(event.target instanceof Element)) return;\r
    const names: string[] = [];\r
    api.chart?.querySelectorAll('[data-path]').forEach(node => node.removeAttribute('data-path'));\r
    for (let node = event.target.closest<HTMLElement>('.node'); node; node = api.getParent(node)) {\r
      names.unshift(node.querySelector(':scope > .title')?.textContent ?? node.id);\r
      node.setAttribute('data-path', '');\r
    }\r
    setPath(names);\r
  }}>\r
    <OrgChart ref={chart} data={data} {...options} />\r
    <output>{path.join(' / ')}</output>\r
  </div>;\r
}\r
`,"./examples/report-path/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Li Jing",
          "title": "senior engineer",
          "id": "n3"
        },
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "children": [
            {
              "name": "To To",
              "title": "engineer",
              "id": "n5"
            },
            {
              "name": "Fei Fei",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Xuan Xuan",
              "title": "engineer",
              "id": "n7"
            }
          ],
          "id": "n4"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Pang Pang",
          "title": "senior engineer",
          "id": "n9"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Xiang Xiang",
              "title": "UE engineer",
              "id": "n11"
            },
            {
              "name": "Dan Dan",
              "title": "engineer",
              "id": "n12"
            },
            {
              "name": "Zai Zai",
              "title": "engineer",
              "id": "n13"
            }
          ],
          "id": "n10"
        }
      ],
      "id": "n8"
    }
  ],
  "id": "n1"
}
`,"./examples/report-path/style.css":`.orgchart .node[data-path] > .title { background: #9b450b; }\r
`,"./examples/responsive-design/Example.tsx":`import { useEffect, useState } from 'react';\r
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
};\r
\r
export default function Example() {\r
  const [narrow, setNarrow] = useState(() => matchMedia('(max-width: 576px)').matches);\r
  useEffect(() => {\r
    const media = matchMedia('(max-width: 576px)');\r
    const update = () => setNarrow(media.matches);\r
    update();\r
    media.addEventListener('change', update);\r
    return () => media.removeEventListener('change', update);\r
  }, []);\r
  return <OrgChart data={data} {...options} verticalLevel={narrow ? 2 : undefined} />;\r
}\r
`,"./examples/responsive-design/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "name": "Er Dan",
                  "title": "engineer",
                  "id": "n8"
                },
                {
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "name": "Si Dan",
                      "title": "intern",
                      "id": "n10"
                    },
                    {
                      "name": "Wu Dan",
                      "title": "intern",
                      "id": "n11"
                    }
                  ],
                  "id": "n9"
                }
              ],
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Bing Qin",
          "title": "senior engineer",
          "id": "n14"
        },
        {
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "name": "Er Yue",
              "title": "engineer",
              "id": "n16"
            },
            {
              "name": "San Yue",
              "title": "UE engineer",
              "id": "n17"
            }
          ],
          "id": "n15"
        }
      ],
      "id": "n13"
    }
  ],
  "id": "n1"
}
`,"./examples/right2left/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  direction: 'r2l',\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/right2left/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n6"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "id": "n7"
    }
  ],
  "id": "n1"
}
`,"./examples/toggle-sibs-resp/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  toggleSiblingsResp: true,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/toggle-sibs-resp/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Ren Wu",
          "title": "senior engineer",
          "id": "n3"
        },
        {
          "name": "Li Xin",
          "title": "senior engineer",
          "id": "n4"
        }
      ],
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "id": "n5"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Xing An",
          "title": "senior engineer",
          "id": "n7"
        },
        {
          "name": "Yi Dian",
          "title": "senior engineer",
          "id": "n8"
        }
      ],
      "id": "n6"
    }
  ],
  "id": "n1"
}
`,"./examples/ul-datasource/Example.tsx":`import { useState } from 'react';\r
import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
\r
export const options: Omit<ChartOptions, 'data'> = {};\r
\r
export default function Example() {\r
  const [list, setList] = useState<HTMLUListElement | null>(null);\r
  return <>\r
    <ul hidden ref={setList}>\r
    <li data-id="n1">Lao Lao\r
      <ul>\r
        <li data-id="n2">Bo Miao</li>\r
        <li data-id="n3">Su Miao\r
          <ul>\r
            <li data-id="n4">Tie Hua</li>\r
            <li data-id="n5">Hei Hei\r
              <ul>\r
                <li data-id="n6">Pang Pang</li>\r
                <li data-id="n7">Xiang Xiang</li>\r
              </ul>\r
            </li>\r
          </ul>\r
        </li>\r
      </ul>\r
    </li>\r
  </ul>\r
    {list && <OrgChart data={list} {...options} />}\r
  </>;\r
}\r
`,"./examples/vertical-level/Example.tsx":`import { OrgChart, type ChartOptions } from '@dabeng/react-orgchart';\r
import '@dabeng/react-orgchart/style.css';\r
import data from './data.json';\r
\r
export const options: Omit<ChartOptions, 'data'> = {\r
  nodeContent: 'title',\r
  verticalLevel: 3, visibleLevel: 4,\r
};\r
\r
export default function Example() {\r
  return <OrgChart data={data} {...options} />;\r
}\r
`,"./examples/vertical-level/data.json":`{
  "name": "Lao Lao",
  "title": "general manager",
  "children": [
    {
      "name": "Bo Miao",
      "title": "department manager",
      "id": "n2"
    },
    {
      "name": "Su Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Tie Hua",
          "title": "senior engineer",
          "id": "n4"
        },
        {
          "name": "Hei Hei",
          "title": "senior engineer",
          "children": [
            {
              "name": "Pang Pang",
              "title": "engineer",
              "id": "n6"
            },
            {
              "name": "Dan Dan",
              "title": "UE engineer",
              "children": [
                {
                  "name": "Er Dan",
                  "title": "engineer",
                  "id": "n8"
                },
                {
                  "name": "San Dan",
                  "title": "engineer",
                  "children": [
                    {
                      "name": "Si Dan",
                      "title": "intern",
                      "id": "n10"
                    },
                    {
                      "name": "Wu Dan",
                      "title": "intern",
                      "id": "n11"
                    }
                  ],
                  "id": "n9"
                }
              ],
              "id": "n7"
            }
          ],
          "id": "n5"
        }
      ],
      "id": "n3"
    },
    {
      "name": "Hong Miao",
      "title": "department manager",
      "id": "n12"
    },
    {
      "name": "Chun Miao",
      "title": "department manager",
      "children": [
        {
          "name": "Bing Qin",
          "title": "senior engineer",
          "id": "n14"
        },
        {
          "name": "Yue Yue",
          "title": "senior engineer",
          "children": [
            {
              "name": "San Yue",
              "title": "engineer",
              "id": "n16"
            },
            {
              "name": "Si Yue",
              "title": "UE engineer",
              "id": "n17"
            },
            {
              "name": "Er Yue",
              "title": "senior engineer",
              "id": "n18"
            }
          ],
          "id": "n15"
        }
      ],
      "id": "n13"
    }
  ],
  "id": "n1"
}
`}),Q=new Set([`option-createNode`,`family-tree`,`family-tree-with-flat-datasource`,`export-chart-with-pictures`,`options-horizontal-template`]);function he({id:e}){let t=`./examples/${e}/`,n=t+`Example.tsx`,r=[{name:`Example.tsx`,source:Z[n]},...Object.keys(Z).filter(e=>e.startsWith(t)&&e!==n).sort((e,t)=>Number(t.endsWith(`/data.json`))-Number(e.endsWith(`/data.json`))||e.localeCompare(t)).map(e=>({name:e.slice(t.length),source:Z[e]}))],[a,o]=(0,i.useState)(0),[s,c]=(0,i.useState)(``),l=(0,i.useRef)(0),u=(0,i.useRef)(null),d=r[a],f=e=>{l.current++,o(e),c(``)};async function p(){let e=++l.current;try{await navigator.clipboard.writeText(d.source),l.current===e&&c(`Copied`)}catch{l.current===e&&c(`Could not copy. Select the code to copy manually.`)}}return(0,J.jsxs)(`section`,{className:`source-panel`,id:`source-panel`,"aria-labelledby":`source-heading`,children:[(0,J.jsxs)(`header`,{className:`source-heading`,children:[(0,J.jsx)(`h3`,{id:`source-heading`,children:`Source code`}),(0,J.jsx)(`span`,{className:`source-language`,children:d.name.split(`.`).pop()}),(0,J.jsx)(`span`,{className:`copy-status`,role:`status`,children:s}),(0,J.jsx)(`button`,{"aria-label":`Copy source`,className:`command-button`,onClick:p,children:`Copy`})]}),(0,J.jsxs)(`p`,{className:`source-help`,children:[`Standalone usage: place these files together in a React 19 + Vite app, install `,(0,J.jsx)(`code`,{children:`@dabeng/react-orgchart`}),` and render `,(0,J.jsx)(`code`,{children:`<Example />`}),`.`,e===`integrate-map`&&(0,J.jsxs)(J.Fragment,{children:[` Install `,(0,J.jsx)(`code`,{children:`ol`}),` for the map; basemap tiles require network access.`]}),Q.has(e)&&(0,J.jsxs)(J.Fragment,{children:[` Put `,(0,J.jsx)(`a`,{href:`https://github.com/dabeng/react-orgchart/tree/master/public/demo/img/avatar`,children:`sample portraits`}),` or your own JPEGs in `,(0,J.jsx)(`code`,{children:`public/demo/img/avatar/`}),`.`]}),(e===`custom-icons`||e===`options-horizontal-template`)&&(0,J.jsxs)(J.Fragment,{children:[` Load Font Awesome Free (for example, install `,(0,J.jsx)(`code`,{children:`@fortawesome/fontawesome-free`}),` and import `,(0,J.jsx)(`code`,{children:`@fortawesome/fontawesome-free/css/all.min.css`}),`).`]})]}),(0,J.jsx)(`div`,{className:`source-tabs`,ref:u,role:`tablist`,"aria-label":`Source files`,onKeyDown:e=>{let t=e.key===`Home`?0:e.key===`End`?r.length-1:e.key===`ArrowLeft`?(a-1+r.length)%r.length:e.key===`ArrowRight`?(a+1)%r.length:-1;t!==-1&&(e.preventDefault(),f(t),u.current?.querySelectorAll(`button`)[t]?.focus())},children:r.map((e,t)=>(0,J.jsx)(`button`,{id:`source-tab-${t}`,role:`tab`,tabIndex:t===a?0:-1,"aria-controls":`source-code`,"aria-selected":t===a,onClick:()=>f(t),children:e.name},e.name))}),(0,J.jsx)(`pre`,{id:`source-code`,role:`tabpanel`,"aria-labelledby":`source-tab-${a}`,tabIndex:0,children:(0,J.jsx)(`code`,{children:d.source})})]})}var ge=Object.assign({"./examples/10000-nodes/Demo.tsx":()=>r(()=>import(`./Demo-C1CTBhDU.js`),__vite__mapDeps([0,1,2,3,4])),"./examples/ajax-datasource/Demo.tsx":()=>r(()=>import(`./Demo-CFRsNoc_.js`),__vite__mapDeps([5,1,2,3,4])),"./examples/bottom2top/Demo.tsx":()=>r(()=>import(`./Demo-pdT-vTf1.js`),__vite__mapDeps([6,1,2,3,4])),"./examples/center-on-selected-node/Demo.tsx":()=>r(()=>import(`./Demo-Dsvb91F3.js`),__vite__mapDeps([7,1,2,3,4])),"./examples/color-coded/Demo.tsx":()=>r(()=>import(`./Demo-C5Yr1RFv.js`),__vite__mapDeps([8,1,2,3,4,9])),"./examples/custom-icons/Demo.tsx":()=>r(()=>import(`./Demo-BmMN-hAM.js`),__vite__mapDeps([10,1,2,3,4])),"./examples/custom-template/Demo.tsx":()=>r(()=>import(`./Demo-wF8vtb8N.js`),__vite__mapDeps([11,1,2,3,4])),"./examples/data-prop-compact/Demo.tsx":()=>r(()=>import(`./Demo-CoIDMLy1.js`),__vite__mapDeps([12,1,2,3,4])),"./examples/data-prop-hybrid/Demo.tsx":()=>r(()=>import(`./Demo-CwsIdvL6.js`),__vite__mapDeps([13,1,2,3,4])),"./examples/default-collapsed/Demo.tsx":()=>r(()=>import(`./Demo-C9ZADAlk.js`),__vite__mapDeps([14,1,2,3,4])),"./examples/drag-drop/Demo.tsx":()=>r(()=>import(`./Demo-CWDhMMkA.js`),__vite__mapDeps([15,1,2,3,4])),"./examples/drag-drop-hybrid-chart/Demo.tsx":()=>r(()=>import(`./Demo-U1-ftQdJ.js`),__vite__mapDeps([16,1,2,3,4])),"./examples/edit-chart/Demo.tsx":()=>r(()=>import(`./Demo-BKzxniup.js`),__vite__mapDeps([17,1,2,3,4])),"./examples/edit-hybrid-chart/Demo.tsx":()=>r(()=>import(`./Demo-C_T5uGzM.js`),__vite__mapDeps([18,1,2,3,4])),"./examples/expand-to-given-depth/Demo.tsx":()=>r(()=>import(`./Demo-CEsJpY7b.js`),__vite__mapDeps([19,1,2,3,4])),"./examples/export-chart/Demo.tsx":()=>r(()=>import(`./Demo-CswmOqqQ.js`),__vite__mapDeps([20,1,2,3,4])),"./examples/export-chart-pdf/Demo.tsx":()=>r(()=>import(`./Demo-CD7rTWgr.js`),__vite__mapDeps([21,1,2,3,4])),"./examples/export-chart-with-pictures/Demo.tsx":()=>r(()=>import(`./Demo-DT4ER2Cy.js`),__vite__mapDeps([22,1,2,3,4])),"./examples/family-tree/Demo.tsx":()=>r(()=>import(`./Demo-wrZAPpwY.js`),__vite__mapDeps([23,1,2,3,4])),"./examples/family-tree-with-flat-datasource/Demo.tsx":()=>r(()=>import(`./Demo-wWr46sND.js`),__vite__mapDeps([24,1,2,3,4])),"./examples/familytree-custom-properties/Demo.tsx":()=>r(()=>import(`./Demo-BT6k1ee1.js`),__vite__mapDeps([25,1,2,3,4])),"./examples/filter-node/Demo.tsx":()=>r(()=>import(`./Demo-ANQbkOS-.js`),__vite__mapDeps([26,1,2,3,4])),"./examples/flat-datasource/Demo.tsx":()=>r(()=>import(`./Demo-BuCnZN3D.js`),__vite__mapDeps([27,1,2,3,4,28])),"./examples/get-flat-datasource/Demo.tsx":()=>r(()=>import(`./Demo-NcsFLGiL.js`),__vite__mapDeps([29,1,2,3,4])),"./examples/get-hierarchy/Demo.tsx":()=>r(()=>import(`./Demo-BIW-GRIK.js`),__vite__mapDeps([30,1,2,3,4])),"./examples/get-related-nodes/Demo.tsx":()=>r(()=>import(`./Demo-BkzwShWF.js`),__vite__mapDeps([31,1,2,3,4,32])),"./examples/integrate-map/Demo.tsx":()=>r(()=>import(`./Demo-DPjJCjiq.js`),__vite__mapDeps([33,1,2,3,4,34])),"./examples/left2right/Demo.tsx":()=>r(()=>import(`./Demo-CFLFEIf_.js`),__vite__mapDeps([35,1,2,3,4])),"./examples/level-offset/Demo.tsx":()=>r(()=>import(`./Demo-B7dGsL0U.js`),__vite__mapDeps([36,1,2,3,4])),"./examples/local-datasource/Demo.tsx":()=>r(()=>import(`./Demo-9nxI9pd7.js`),__vite__mapDeps([37,1,2,3,4])),"./examples/minimap/Demo.tsx":()=>r(()=>import(`./Demo-Dp6WGhMo.js`),__vite__mapDeps([38,1,2,3,4])),"./examples/nodes-of-different-widths/Demo.tsx":()=>r(()=>import(`./Demo-CJIBN1ww.js`),__vite__mapDeps([39,1,2,3,4,40])),"./examples/ondemand-loading-data/Demo.tsx":()=>r(()=>import(`./Demo-D9ERiF9Q.js`),__vite__mapDeps([41,1,2,3,4])),"./examples/option-createNode/Demo.tsx":()=>r(()=>import(`./Demo-DKxEZzgi.js`),__vite__mapDeps([42,1,2,3,4])),"./examples/options-compact-drag/Demo.tsx":()=>r(()=>import(`./Demo-CQ7CEtU6.js`),__vite__mapDeps([43,1,2,3,4,44])),"./examples/options-export-navigation/Demo.tsx":()=>r(()=>import(`./Demo-CX0TP91u.js`),__vite__mapDeps([45,1,2,3,4,46])),"./examples/options-horizontal-template/Demo.tsx":()=>r(()=>import(`./Demo-ClOHKvJn.js`),__vite__mapDeps([47,1,2,3,4,48])),"./examples/options-hybrid-navigation/Demo.tsx":()=>r(()=>import(`./Demo-7fvPuO7c.js`),__vite__mapDeps([49,1,2,3,4])),"./examples/pan-zoom/Demo.tsx":()=>r(()=>import(`./Demo-BQ6ZDEyo.js`),__vite__mapDeps([50,1,2,3,4])),"./examples/reload-data/Demo.tsx":()=>r(()=>import(`./Demo-Cn-33gN_.js`),__vite__mapDeps([51,1,2,3,4])),"./examples/report-path/Demo.tsx":()=>r(()=>import(`./Demo-pegdtlYl.js`),__vite__mapDeps([52,1,2,3,4,53])),"./examples/responsive-design/Demo.tsx":()=>r(()=>import(`./Demo-Dd3EtLE6.js`),__vite__mapDeps([54,1,2,3,4])),"./examples/right2left/Demo.tsx":()=>r(()=>import(`./Demo-B_MvUbP-.js`),__vite__mapDeps([55,1,2,3,4])),"./examples/toggle-sibs-resp/Demo.tsx":()=>r(()=>import(`./Demo-Cn6FD-zr.js`),__vite__mapDeps([56,1,2,3,4])),"./examples/ul-datasource/Demo.tsx":()=>r(()=>import(`./Demo-e8DvkiCw.js`),__vite__mapDeps([57,1,2,3,4])),"./examples/vertical-level/Demo.tsx":()=>r(()=>import(`./Demo-DEJIHV7R.js`),__vite__mapDeps([58,1,2,3,4]))}),_e=new Map(q.map(({id:e})=>[e,(0,i.lazy)(ge[`./examples/${e}/Demo.tsx`])])),$=()=>{let e=location.hash.replace(/^#\/?/,``)||new URLSearchParams(location.search).get(`demo`)||location.pathname.match(/\/demo\/([^/]+)\.html$/)?.[1];return q.find(t=>t.id===e)??q[0]};function ve(){let[e,t]=(0,i.useState)($),[n,r]=(0,i.useState)(0),[a,o]=(0,i.useState)(``),[s,c]=(0,i.useState)(!1),[l,u]=(0,i.useState)(!1),[d,f]=(0,i.useState)(``);(0,i.useEffect)(()=>{let e=()=>{t($()),u(!1),f(``),window.scrollTo(0,0)},n=e=>{e.key===`Escape`&&u(!1)};return window.addEventListener(`hashchange`,e),window.addEventListener(`popstate`,e),window.addEventListener(`keydown`,n),()=>{window.removeEventListener(`hashchange`,e),window.removeEventListener(`popstate`,e),window.removeEventListener(`keydown`,n)}},[]);let p=_e.get(e.id),m=new Map;for(let e of q)`${e.name} ${e.id} ${e.category}`.toLowerCase().includes(a.trim().toLowerCase())&&(m.has(e.category)||m.set(e.category,[]),m.get(e.category).push(e));let h=`/react-orgchart/`;return(0,J.jsxs)(`div`,{className:`workbench`+(s?` sidebar-collapsed`:``),children:[(0,J.jsxs)(`header`,{className:`app-header`,children:[(0,J.jsx)(`button`,{className:`icon-button desktop-menu`,title:s?`Expand demos`:`Collapse demos`,"aria-label":s?`Expand demos`:`Collapse demos`,"aria-controls":`demo-sidebar`,"aria-expanded":!s,onClick:()=>c(!s),children:s?(0,J.jsx)(ae,{size:20}):(0,J.jsx)(ie,{size:20})}),(0,J.jsx)(`button`,{className:`icon-button mobile-menu`,title:`Demos`,"aria-label":`Demos`,"aria-controls":`demo-sidebar`,"aria-expanded":l,onClick:()=>u(!l),children:(0,J.jsx)(P,{size:20})}),(0,J.jsx)(`img`,{src:`${h}logo.png`,alt:``,width:30,height:30}),(0,J.jsx)(`h1`,{children:`React OrgChart`}),(0,J.jsx)(`span`,{className:`version`,children:`React 19`}),(0,J.jsx)(`a`,{className:`repository`,href:`https://github.com/dabeng/react-orgchart`,children:`GitHub`})]}),(0,J.jsxs)(`aside`,{id:`demo-sidebar`,className:`sidebar`+(l?` open`:``),children:[(0,J.jsxs)(`div`,{className:`sidebar-search`,children:[(0,J.jsxs)(`label`,{className:`search-field`,children:[(0,J.jsx)(V,{size:16,"aria-hidden":`true`}),(0,J.jsx)(`input`,{type:`search`,"aria-label":`Search demos`,placeholder:`Search within ${q.length} demos`,value:a,onChange:e=>o(e.target.value)})]}),(0,J.jsx)(`button`,{className:`icon-button mobile-menu`,title:`Close demos`,"aria-label":`Close demos`,onClick:()=>u(!1),children:(0,J.jsx)(U,{size:16})})]}),(0,J.jsx)(`nav`,{"aria-label":`Demos`,children:Array.from(m,([t,n])=>(0,J.jsxs)(`section`,{children:[(0,J.jsx)(`h2`,{children:t}),n.map(t=>(0,J.jsx)(`a`,{"data-id":t.id,href:`#/${t.id}`,className:e===t?`active`:``,"aria-current":e===t?`page`:void 0,onClick:()=>u(!1),children:t.name},t.id))]},t))}),m.size===0&&(0,J.jsx)(`p`,{children:`No matching demos.`})]}),(0,J.jsx)(`main`,{className:`main-panel`,children:(0,J.jsxs)(Y.Provider,{value:{info:e,reload:()=>r(e=>e+1)},children:[(0,J.jsx)(i.Suspense,{fallback:(0,J.jsx)(`p`,{role:`status`,children:`Loading demo…`}),children:(0,J.jsx)(p,{},`${e.id}:${n}`)}),(0,J.jsx)(he,{id:e.id},e.id),(0,J.jsxs)(`footer`,{children:[`OrgChart · MIT `,(0,J.jsxs)(`div`,{className:`permalink`,children:[(0,J.jsxs)(`a`,{href:`${h}demo/${e.id}.html`,children:[`Direct link: `,e.id,`.html`]}),(0,J.jsx)(`button`,{className:`command-button`,onClick:async()=>{try{await navigator.clipboard.writeText(new URL(`${h}demo/${e.id}.html`,location.href).href),f(`Link copied`)}catch{f(`Use the direct link to share this demo.`)}},children:`Copy demo link`}),(0,J.jsx)(`span`,{role:`status`,children:d})]})]})]})})]})}document.title=`React OrgChart`,(0,ce.createRoot)(document.getElementById(`root`)).render((0,J.jsx)(ve,{}));export{me as t};