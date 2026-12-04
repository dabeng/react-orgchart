import { useRef, useState } from 'react';
const files = import.meta.glob<string>(['./examples/*/*.{tsx,ts,css,json}', '!./examples/*/Demo.tsx'], {
  query: '?raw', import: 'default', eager: true,
});
const portraits = new Set(['option-createNode', 'family-tree', 'family-tree-with-flat-datasource', 'export-chart-with-pictures', 'options-horizontal-template']);

export function SourcePanel({ id }: { id: string }) {
  const folder = `./examples/${id}/`;
  const entry = folder + 'Example.tsx';
  const entries = [
    { name: 'Example.tsx', source: files[entry] },
    ...Object.keys(files).filter(name => name.startsWith(folder) && name !== entry)
      .sort((a, b) => Number(b.endsWith('/data.json')) - Number(a.endsWith('/data.json')) || a.localeCompare(b))
      .map(path => ({ name: path.slice(folder.length), source: files[path] })),
  ];
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState('');
  const serial = useRef(0);
  const buttons = useRef<HTMLDivElement>(null);
  const file = entries[index];
  const choose = (i: number) => { serial.current++; setIndex(i); setMessage(''); };
  async function copy() {
    const ticket = ++serial.current;
    try { await navigator.clipboard.writeText(file.source); if (serial.current === ticket) setMessage('Copied'); }
    catch { if (serial.current === ticket) setMessage('Could not copy. Select the code to copy manually.'); }
  }
  return <section className="source-panel" id="source-panel" aria-labelledby="source-heading">
    <header className="source-heading"><h3 id="source-heading">Source code</h3><span className="source-language">{file.name.split('.').pop()}</span>
      <span className="copy-status" role="status">{message}</span><button aria-label="Copy source" className="command-button" onClick={copy}>Copy</button></header>
    <p className="source-help">Standalone usage: place these files together in a React 19 + Vite app, install <code>@dabeng/react-orgchart</code> and render <code>&lt;Example /&gt;</code>.
      {id === 'integrate-map' && <> Install <code>ol</code> for the map; basemap tiles require network access.</>}
      {portraits.has(id) && <> Put <a href="https://github.com/dabeng/react-orgchart/tree/master/public/demo/img/avatar">sample portraits</a> or your own JPEGs in <code>public/demo/img/avatar/</code>.</>}
      {(id === 'custom-icons' || id === 'options-horizontal-template') && <> Load Font Awesome Free (for example, install <code>@fortawesome/fontawesome-free</code> and import <code>@fortawesome/fontawesome-free/css/all.min.css</code>).</>}
    </p>
    <div className="source-tabs" ref={buttons} role="tablist" aria-label="Source files" onKeyDown={e => {
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? entries.length - 1 : e.key === 'ArrowLeft' ? (index - 1 + entries.length) % entries.length
        : e.key === 'ArrowRight' ? (index + 1) % entries.length : -1;
      if (next !== -1) { e.preventDefault(); choose(next); buttons.current?.querySelectorAll('button')[next]?.focus(); }
    }}>{entries.map((entry, i) => <button key={entry.name} id={`source-tab-${i}`} role="tab" tabIndex={i === index ? 0 : -1}
      aria-controls="source-code" aria-selected={i === index} onClick={() => choose(i)}>{entry.name}</button>)}</div>
    <pre id="source-code" role="tabpanel" aria-labelledby={`source-tab-${index}`} tabIndex={0}><code>{file.source}</code></pre>
  </section>;
}
