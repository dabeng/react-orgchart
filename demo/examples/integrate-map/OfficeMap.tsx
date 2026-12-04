import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map.js';
import View from 'ol/View.js';
import TileLayer from 'ol/layer/Tile.js';
import VectorLayer from 'ol/layer/Vector.js';
import XYZ from 'ol/source/XYZ.js';
import VectorSource from 'ol/source/Vector.js';
import Feature from 'ol/Feature.js';
import Point from 'ol/geom/Point.js';
import { fromLonLat } from 'ol/proj.js';
import type { NodeData } from '@dabeng/react-orgchart';
import 'ol/ol.css';

const locationOf = (row?: NodeData) => {
  const xy = row?.position;
  return Array.isArray(xy) && xy.length === 2 && xy.every(Number.isFinite) ? fromLonLat(xy) : null;
};
export function OfficeMap({ rows, selected }: { rows: NodeData[]; selected?: NodeData }) {
  const target = useRef<HTMLDivElement>(null);
  const [view] = useState(() => new View({ center: fromLonLat([-83, 37]), zoom: 4 }));
  const [points] = useState(() => new VectorSource());
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const tiles = new XYZ({ attributions: '© OpenStreetMap contributors © CARTO',
      crossOrigin: 'anonymous', url: 'https://{a-d}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png' });
    tiles.on('tileloaderror', () => setUnavailable(true));
    const map = new Map({ target: target.current!, view, layers: [new TileLayer({ source: tiles }), new VectorLayer({ source: points })] });
    return () => { map.setTarget(undefined); map.dispose(); };
  }, [view, points]);
  useEffect(() => {
    points.clear();
    for (const row of rows) {
      const position = locationOf(row);
      if (position) points.addFeature(new Feature({ geometry: new Point(position), name: row.name }));
    }
  }, [rows, points]);
  useEffect(() => {
    const center = locationOf(selected);
    if (center) { view.cancelAnimations(); view.animate({ center, zoom: 8, duration: 400 }); }
  }, [selected, view]);
  return <section className="map-section"><header><strong>{String(selected?.title ?? 'Office locations')}</strong>
    {locationOf(selected) && ` · ${(selected!.position as number[]).join(', ')}`}</header>
    <div className="office-map" ref={target} aria-label="Office locations map" />
    {unavailable && <small>Some basemap tiles could not be loaded. Office coordinates are shown independently.</small>}
  </section>;
}
