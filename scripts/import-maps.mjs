// One-time importer for the map game (see "Map games" in CLAUDE.md). Not part of build:seo: run it
// by hand when the Natural Earth files change, then commit data/maps/.
//   node scripts/import-maps.mjs <ne_50m_admin_0_countries.geojson> <ne_110m_admin_1_states_provinces.geojson>
// Natural Earth (public domain, naturalearthdata.com, v5.1.2). Runs mapshaper (npx mapshaper@0.8.40):
// the 50 states and DC in the Albers USA layout (Alaska and Hawaii moved in), and the world countries
// as five region maps (Africa, Americas, Asia, Europe, Oceania), each drawn in its own equal-area
// projection and cropped to a rectangle, so the small countries are big enough to tap; Oceania is cut
// on both sides of the 180th meridian and joined. Writes data/maps/us.json and data/maps/world.json,
// minified: per shape its id, an SVG path (relative, 0.1 unit), its box and a point inside it (for the
// tap circle around tiny shapes). Which shapes are asked about is scripts/lib/mapCountries.mjs (the
// UN members plus observers, matched on ADM0_A3); the build throws unless all 195 are found.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { UN_MEMBERS, UN_OBSERVERS } from './lib/mapCountries.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const [countriesFile, statesFile] = process.argv.slice(2).map(f => f && path.resolve(f));
if (!countriesFile || !statesFile) throw new Error('usage: node scripts/import-maps.mjs <countries 50m geojson> <states 110m geojson>');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'qb-maps-'));
const W = 1000; // every map is drawn 1000 units wide
const PX = 1; // simplify to one unit (Visvalingam interval), keeping every island

function mapshaper(args) {
  execFileSync('npx', ['--yes', 'mapshaper@0.8.40', '-quiet', ...args], { cwd: TMP, stdio: ['ignore', 'ignore', 'inherit'] });
}
const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const tmp = name => path.join(TMP, name);

// The five regions: the UN geoscheme regions (Natural Earth REGION_UN), each drawn in Lambert
// azimuthal equal-area centred on it (lon0, lat0). `pre` is a generous longitude and latitude box cut
// first (two boxes on either side of the 180th meridian for Oceania); `view` [west, south, east,
// north] sets the rectangle the map is cropped to after projecting: west and east measured on the
// middle latitude, south and north on the middle longitude, so the edges of the map are straight.
const REGIONS = {
  africa: { lon0: 18, lat0: 2, pre: [[-40, -45, 75, 45]], view: [-26, -36, 64, 39] },
  americas: { lon0: -80, lat0: 10, pre: [[-180, -60, -10, 85]], view: [-125, -56, -30, 75] },
  asia: { lon0: 88, lat0: 25, pre: [[10, -20, 170, 70]], view: [26, -11, 148, 55] },
  europe: { lon0: 12, lat0: 52, pre: [[-40, 25, 70, 80]], view: [-25, 35, 45, 72] },
  oceania: { lon0: 160, lat0: -15, pre: [[100, -55, 180, 25], [-180, -55, -145, 16]], view: [112, -48, 210, 16] },
};
// Spherical Lambert azimuthal equal-area, used only to place the crop rectangle (metres).
function laea(lon, lat, lon0, lat0) {
  const R = 6371007, rad = Math.PI / 180;
  const [l, p, p0] = [(lon - lon0) * rad, lat * rad, lat0 * rad];
  const k = Math.sqrt(2 / (1 + Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)));
  return [R * k * Math.cos(p) * Math.sin(l), R * k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l))];
}
function cropBox({ lon0, lat0, view: [w, s, e, n] }) {
  const midLat = (s + n) / 2, midLon = (w + e) / 2;
  return [laea(w, midLat, lon0, lat0)[0], laea(midLon, s, lon0, lat0)[1], laea(e, midLat, lon0, lat0)[0], laea(midLon, n, lon0, lat0)[1]].map(v => Math.round(v));
}
const REGION_OF = { Africa: 'africa', Americas: 'americas', Asia: 'asia', Europe: 'europe', Oceania: 'oceania' };

// English names: the browser's region names (CLDR) with three plainer English forms.
const EN_NAME = { CD: 'Democratic Republic of the Congo', CG: 'Republic of the Congo', PS: 'Palestine' };
const dn = new Intl.DisplayNames(['en'], { type: 'region' });
const enName = iso2 => (EN_NAME[iso2] || dn.of(iso2)).replace(/ & /g, ' and ');

// Projects, then simplifies to PX units at the final scale (two passes: the first finds the size).
function projectRegion(key, input, r) {
  const box = cropBox(r);
  mapshaper(['-i', input, '-proj', `+proj=laea +lon_0=${r.lon0} +lat_0=${r.lat0}`, 'init=wgs84', '-clip', `bbox=${box.join(',')}`, '-o', 'format=geojson', tmp(`${key}-p.json`)]);
  const unit = (box[2] - box[0]) / W;
  mapshaper(['-i', tmp(`${key}-p.json`), '-simplify', `interval=${unit * PX}`, 'keep-shapes', '-o', 'format=geojson', tmp(`${key}-s.json`)]);
  mapshaper(['-i', tmp(`${key}-s.json`), '-points', 'inner', '-o', 'format=geojson', tmp(`${key}-i.json`)]);
  return { box, shapes: readJson(tmp(`${key}-s.json`)).features, points: readJson(tmp(`${key}-i.json`)).features };
}

function eachPoint(geom, fn) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  for (const poly of polys) for (const ring of poly) for (const p of ring) fn(p);
}
function bboxOf(features) {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const f of features) if (f.geometry) eachPoint(f.geometry, ([x, y]) => { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); });
  return b;
}

const r1 = v => Math.round(v * 10) / 10;
// An SVG path in a W-wide box (y down): absolute moveto, then relative lineto steps at 0.1 unit.
function toPath(geom, tf) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  let d = '';
  for (const poly of polys) for (const ring of poly) {
    const pts = [];
    for (const p of ring) {
      const [x, y] = tf(p).map(v => Math.round(v * 10));
      const last = pts[pts.length - 1];
      if (!last || last[0] !== x || last[1] !== y) pts.push([x, y]);
    }
    if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop();
    if (pts.length < 3) continue;
    d += `M${pts[0][0] / 10} ${pts[0][1] / 10}`;
    let s = 'l';
    for (let i = 1; i < pts.length; i++) {
      const dx = (pts[i][0] - pts[i - 1][0]) / 10, dy = (pts[i][1] - pts[i - 1][1]) / 10;
      s += `${i > 1 && dx >= 0 ? ' ' : ''}${dx}${dy >= 0 ? ' ' : ''}${dy}`;
    }
    d += `${s}z`;
  }
  return d;
}

// Shapes of one map: id, path, box [x0, y0, x1, y1] and inner point [x, y], in map units.
function buildMap({ box, shapes, points }, idField) {
  const k = W / (box[2] - box[0]);
  const tf = ([x, y]) => [(x - box[0]) * k, (box[3] - y) * k];
  const inner = new Map(points.map(p => [p.properties[idField], tf(p.geometry.coordinates).map(r1)]));
  const out = [];
  for (const f of shapes) {
    if (!f.geometry) continue;
    const d = toPath(f.geometry, tf);
    if (!d) continue;
    const b = bboxOf([f]);
    const [x0, y1] = tf([b[0], b[1]]), [x1, y0] = tf([b[2], b[3]]);
    out.push({ id: f.properties[idField], d, b: [x0, y0, x1, y1].map(r1), c: inner.get(f.properties[idField]) });
  }
  return { w: W, h: r1((box[3] - box[1]) * k), shapes: out.sort((a, b) => (a.id < b.id ? -1 : 1)) };
}

// The countries layer, Antarctica dropped, keeping only the fields the game needs.
const src = readJson(countriesFile);
const props = new Map(src.features.map(f => [f.properties.ADM0_A3, f.properties]));
const asked = [...UN_MEMBERS, ...UN_OBSERVERS];
if (asked.length !== 195 || new Set(asked).size !== 195) throw new Error('the country list must hold 195 distinct codes');
for (const id of asked) if (!props.has(id)) throw new Error(`country ${id} is not in the Natural Earth file`);
const slim = tmp('countries.json');
mapshaper(['-i', countriesFile, '-filter', "ADM0_A3 != 'ATA'", '-filter-fields', 'ADM0_A3', '-o', 'format=geojson', slim]);

const world = { src: 'Natural Earth 1:50m Admin 0 Countries v5.1.2', regions: {}, countries: {} };
for (const [key, r] of Object.entries(REGIONS)) {
  const input = tmp(`${key}-c.json`);
  const parts = r.pre.map((b, i) => {
    mapshaper(['-i', slim, '-clip', `bbox=${b.join(',')}`, '-o', 'format=geojson', tmp(`${key}-${i}.json`)]);
    return tmp(`${key}-${i}.json`);
  });
  if (parts.length > 1) mapshaper(['-i', ...parts, 'combine-files', '-merge-layers', 'force', '-dissolve2', 'ADM0_A3', '-o', 'format=geojson', input]);
  else fs.copyFileSync(parts[0], input);
  world.regions[key] = buildMap(projectRegion(key, input, r), 'ADM0_A3');
}
for (const id of asked) {
  const p = props.get(id);
  const reg = REGION_OF[p.REGION_UN];
  if (!reg) throw new Error(`${id}: no region (${p.REGION_UN})`);
  if (!world.regions[reg].shapes.some(s => s.id === id)) throw new Error(`${id} is not drawn on the ${reg} map`);
  world.countries[id] = { iso: p.ISO_A2_EH, n: enName(p.ISO_A2_EH), r: reg };
}

// The US: 50 states and DC, Albers USA.
mapshaper(['-i', statesFile, '-filter-fields', 'postal,name', '-proj', 'albersusa', '-o', 'format=geojson', tmp('us-p.json')]);
mapshaper(['-i', tmp('us-p.json'), '-points', 'inner', '-o', 'format=geojson', tmp('us-i.json')]);
const usShapes = readJson(tmp('us-p.json')).features;
const usMap = buildMap({ box: bboxOf(usShapes), shapes: usShapes, points: readJson(tmp('us-i.json')).features }, 'postal');
const names = new Map(usShapes.map(f => [f.properties.postal, f.properties.name]));
for (const s of usMap.shapes) s.n = names.get(s.id);
if (usMap.shapes.length !== 51 || !usMap.shapes.some(s => s.id === 'DC')) throw new Error('the US map must have 50 states and DC');
const us = { src: 'Natural Earth 1:110m Admin 1 States and Provinces v5.1.2', ...usMap };

fs.mkdirSync(path.join(ROOT, 'data/maps'), { recursive: true });
for (const [name, data] of [['us', us], ['world', world]]) {
  const text = JSON.stringify(data);
  fs.writeFileSync(path.join(ROOT, 'data/maps', `${name}.json`), text);
  console.log(`data/maps/${name}.json: ${(text.length / 1024).toFixed(1)} KB, ${(zlib.gzipSync(text).length / 1024).toFixed(1)} KB gzipped`);
}
for (const [key, m] of Object.entries(world.regions)) console.log(`  ${key}: ${m.shapes.length} shapes, ${m.w} x ${m.h}, ${Object.values(world.countries).filter(c => c.r === key).length} asked`);
fs.rmSync(TMP, { recursive: true, force: true });
