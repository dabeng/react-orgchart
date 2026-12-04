import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, PanelLeftClose, PanelLeftOpen, Search, X } from 'lucide-react';
import { demos } from './catalog';
import { Page } from './Workbench';
import { SourcePanel } from './SourcePanel';
import './workbench.css';

const modules = import.meta.glob<{ default: ComponentType }>('./examples/*/Demo.tsx');
const components = new Map(demos.map(({ id }) => [id, lazy(modules[`./examples/${id}/Demo.tsx`])]));
const route = () => {
  const id = location.hash.replace(/^#\/?/, '') || new URLSearchParams(location.search).get('demo') || location.pathname.match(/\/demo\/([^/]+)\.html$/)?.[1];
  return demos.find(d => d.id === id) ?? demos[0];
};
function App() {
  const [info, setInfo] = useState(route);
  const [revision, reset] = useState(0);
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [copied, setCopied] = useState('');
  useEffect(() => {
    const navigate = () => { setInfo(route()); setMobile(false); setCopied(''); window.scrollTo(0, 0); };
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobile(false); };
    window.addEventListener('hashchange', navigate); window.addEventListener('popstate', navigate); window.addEventListener('keydown', escape);
    return () => { window.removeEventListener('hashchange', navigate); window.removeEventListener('popstate', navigate); window.removeEventListener('keydown', escape); };
  }, []);
  useEffect(() => { document.title = `${info.name} · React OrgChart`; }, [info]);
  const Component = components.get(info.id)!;
  const groups = new Map<string, typeof demos>();
  for (const d of demos) {
    if (!`${d.name} ${d.id} ${d.category}`.toLowerCase().includes(search.trim().toLowerCase())) continue;
    if (!groups.has(d.category)) groups.set(d.category, []);
    groups.get(d.category)!.push(d);
  }
  const base = import.meta.env.BASE_URL;
  return <div className={'workbench' + (collapsed ? ' sidebar-collapsed' : '')}>
    <header className="app-header">
      <button className="icon-button desktop-menu" title={collapsed ? 'Expand demos' : 'Collapse demos'} aria-label={collapsed ? 'Expand demos' : 'Collapse demos'} aria-controls="demo-sidebar" aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}</button>
      <button className="icon-button mobile-menu" title="Demos" aria-label="Demos" aria-controls="demo-sidebar" aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Menu size={20} /></button>
      <img src={`${base}logo.png`} alt="" width={30} height={30} /><h1>React OrgChart</h1><span className="version">React 19</span>
      <a className="repository" href="https://github.com/dabeng/react-orgchart">GitHub</a>
    </header>
    <aside id="demo-sidebar" className={'sidebar' + (mobile ? ' open' : '')}><div className="sidebar-heading"><strong>Demos</strong><span>{demos.length}</span>
      <button className="icon-button mobile-menu" title="Close demos" aria-label="Close demos" onClick={() => setMobile(false)}><X size={16} /></button></div>
      <label className="search-field"><Search size={16} /><input type="search" aria-label="Search demos" placeholder="Search demos" value={search} onChange={e => setSearch(e.target.value)} /></label>
      <nav aria-label="Demos">{Array.from(groups, ([group, list]) => <section key={group}><h2>{group}</h2>{list.map(demo =>
        <a key={demo.id} data-id={demo.id} href={`#/${demo.id}`} className={info === demo ? 'active' : ''} aria-current={info === demo ? 'page' : undefined}
          onClick={() => setMobile(false)}>{demo.name}</a>)}</section>)}</nav>
      {groups.size === 0 && <p>No matching demos.</p>}
    </aside>
    <main className="main-panel"><Page.Provider value={{ info, reload: () => reset(v => v + 1) }}>
      <Suspense fallback={<p role="status">Loading demo…</p>}><Component key={`${info.id}:${revision}`} /></Suspense>
      <SourcePanel key={info.id} id={info.id} />
      <footer>OrgChart · MIT <div className="permalink"><a href={`${base}demo/${info.id}.html`}>Direct link: {info.id}.html</a>
        <button className="command-button" onClick={async () => {
          try { await navigator.clipboard.writeText(new URL(`${base}demo/${info.id}.html`, location.href).href); setCopied('Link copied'); }
          catch { setCopied('Use the direct link to share this demo.'); }
        }}>Copy demo link</button><span role="status">{copied}</span></div></footer>
    </Page.Provider></main>
  </div>;
}
createRoot(document.getElementById('root')!).render(<App />);
