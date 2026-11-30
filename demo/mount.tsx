import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { createRef } from 'react';
import { ChartView } from '../src/library/ChartView';
import type { ChartHandle, ChartOptions } from '../src/library/types';

const roots = new WeakMap<HTMLElement, Root>();
export function mountChart({ chartContainer, ...options }: ChartOptions & { chartContainer: string | HTMLElement }) {
  const host = typeof chartContainer === 'string' ? document.querySelector<HTMLElement>(chartContainer) : chartContainer;
  if (!host) throw new Error('Chart container not found');
  const root = roots.get(host) ?? createRoot(host);
  roots.set(host, root);
  const ref = createRef<ChartHandle>();
  flushSync(() => root.render(<ChartView embedded={host} ref={ref} {...options} />));
  return ref.current!;
}