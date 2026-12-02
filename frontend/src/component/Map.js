import { useEffect } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import mapAsset from '../asset/map.json';
import '../styles/Map.css'

import * as maplibregl from 'https://unpkg.com/maplibre-gl@^6.20.0/dist/maplibre-gl.mjs';

//https://maplibre.org/maplibre-gl-js/docs/

export default function Map() {
  useEffect(() => {
    const map = new maplibregl.Map({
      container: 'map',
      style: mapAsset,
      center: [-74.0060,40.7143],
      zoom: 12,
    });
    return () => map.remove();
  }, []);

  return (
    <div id='map'/>
  );
}