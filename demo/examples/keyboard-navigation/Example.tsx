import { useCallback, useEffect, useRef } from 'react';
import { OrgChart, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

const data = { id: 'engineering', name: 'Engineering', children: [
  { id: 'platform', name: 'Platform' }, { id: 'product', name: 'Product' },
] };
export default function Example({ Chart = OrgChart } = {}) {
  const api = useRef<ChartHandle>(null), cleanup = useRef<() => void>(undefined);
  useEffect(() => () => cleanup.current?.(), []);
  const bind = useCallback((chart: HTMLElement) => {
    cleanup.current?.();
    const listeners = new AbortController();
    const visible = (card: HTMLElement) => api.current!.getNodeState(card).visible && !card.matches('.sliding.slide-up');
    let active = chart.querySelector<HTMLElement>('.node')!;
    const refresh = () => {
      const cards = [...chart.querySelectorAll<HTMLElement>('.node')];
      if (!chart.contains(active) || !visible(active)) active = cards.find(visible) ?? active;
      cards.forEach(card => { card.tabIndex = card === active ? 0 : -1; });
      chart.querySelectorAll<HTMLElement>('.node > [role=button]').forEach(control => { control.tabIndex = -1; });
    };
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(chart, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    chart.addEventListener('focusin', e => {
      const node = (e.target as Element).closest<HTMLElement>('.node');
      if (node) { active = node; refresh(); }
    }, { signal: listeners.signal });
    chart.addEventListener('keydown', e => {
      const node = e.target as HTMLElement;
      if (!node.matches('.node') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const manager = api.current!.getParent(node);
      let next: HTMLElement | null | undefined;
      if (e.key === 'ArrowUp') next = manager;
      else if (e.key === 'ArrowDown') next = api.current!.getChildren(node).find(visible);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const peers = manager ? api.current!.getChildren(manager).filter(visible) : [];
        next = peers[peers.indexOf(node) + (e.key === 'ArrowLeft' ? -1 : 1)];
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (!e.repeat) node.querySelector<HTMLElement>(':scope > .bottomEdge')?.click();
      } else return;
      e.preventDefault(); e.stopPropagation();
      if (next && visible(next)) next.focus();
    }, { signal: listeners.signal });
    cleanup.current = () => { observer.disconnect(); listeners.abort(); };
  }, []);
  return <Chart ref={api} data={data} visibleLevel={1} initCompleted={bind} />;
}
