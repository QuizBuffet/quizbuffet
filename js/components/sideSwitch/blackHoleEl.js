// The black hole itself, seen almost edge-on: a still black core with a thin white-hot ring of
// bent light around it, inside a tilted glowing disk of gas that swirls (the only moving part).
// The back half of the disk passes behind the core and the front half in front of it. Styled
// inline, so it still draws after swallow.js has switched every stylesheet off. Decoration only
// (aria-hidden). Its animations carry the id 'bh'.
const FILL = 'position:absolute;inset:0;';
const DISK = 'conic-gradient(#fff6dc, #ffc46b, #ff7a2e, #c2380f, #5c1206, #c2380f, #ff7a2e, #ffc46b, #fff6dc)';
const RING = 'radial-gradient(circle, transparent 0 31%, #000 34%, #000 44%, transparent 50%)';

function disk(front) {
  const tilt = document.createElement('div');
  tilt.style.cssText = `${FILL}transform:rotate(-12deg) scaleY(0.24);${front ? 'clip-path:inset(50% 0 0 0);' : ''}`;
  const gas = document.createElement('div');
  gas.style.cssText = `${FILL}border-radius:50%;background:${DISK};-webkit-mask:${RING};mask:${RING};filter:blur(1.5px) brightness(1.15);`;
  tilt.appendChild(gas);
  const spin = gas.animate([{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }], { duration: 1600, iterations: Infinity });
  spin.id = 'bh';
  return tilt;
}

export function blackHoleEl() {
  const el = document.createElement('div');
  el.className = 'bh-hole';
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = 'position:fixed;left:50%;top:50%;z-index:2147483647;width:min(80vmin,460px);height:min(80vmin,460px);transform:translate(-50%,-50%);pointer-events:none;opacity:0;';
  const glow = document.createElement('div');
  glow.style.cssText = `${FILL}border-radius:50%;background:radial-gradient(circle, rgba(255,150,70,0.45) 0 16%, rgba(255,110,40,0.18) 30%, rgba(90,40,160,0.12) 45%, transparent 62%);`;
  const lens = document.createElement('div');
  lens.style.cssText = 'position:absolute;left:50%;top:50%;width:25%;height:25%;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 2px #fff3d6,0 0 10px 3px #ffd08a,0 0 34px 12px rgba(255,140,50,0.75);';
  const core = document.createElement('div');
  core.style.cssText = 'position:absolute;left:50%;top:50%;width:23.5%;height:23.5%;transform:translate(-50%,-50%);border-radius:50%;background:#000;';
  el.append(glow, disk(false), lens, core, disk(true));
  return el;
}
