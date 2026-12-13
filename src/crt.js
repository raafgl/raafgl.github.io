// ==========================================================================
// CRT renderer: draws each background video onto a WebGL canvas with
// barrel distortion (fish-eye), dark rounded tube corners, vignette and
// chromatic aberration at the edges. If WebGL is unavailable the plain
// <video> elements are shown instead.
// initUiCurve() bends the interface layer with the same barrel formula
// (SVG displacement filter), so text and video curve together.
// ==========================================================================

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
varying vec2 v;
uniform sampler2D tex;
uniform vec2 res;      // canvas size
uniform vec2 vid;      // video size
uniform float curve;   // barrel strength
uniform float dim;     // 0..1, project open

// object-fit: cover
vec2 cover(vec2 uv) {
  float sr = res.x / res.y;
  float vr = vid.x / vid.y;
  vec2 s = sr > vr ? vec2(1.0, vr / sr) : vec2(sr / vr, 1.0);
  return (uv - 0.5) * s + 0.5;
}

// Bulge normalised so the middle of each edge still touches the border:
// only the corners curve away into black, like a real tube.
vec2 barrel(vec2 uv, float k) {
  vec2 c = uv * 2.0 - 1.0;
  c *= (1.0 + k * dot(c, c)) / (1.0 + k);
  return c * 0.5 + 0.5;
}

void main() {
  // Chromatic aberration: red and blue curve slightly more / less than green
  float ca = 0.035;
  vec2 ug = barrel(v, curve);
  vec2 ur = barrel(v, curve * (1.0 + ca));
  vec2 ub = barrel(v, curve * (1.0 - ca));

  vec3 col = vec3(
    texture2D(tex, cover(ur)).r,
    texture2D(tex, cover(ug)).g,
    texture2D(tex, cover(ub)).b
  );

  // Outside the curved tube: black, with a soft edge
  float e = 0.006;
  float inside = smoothstep(0.0, e, ug.x) * smoothstep(0.0, e, 1.0 - ug.x)
               * smoothstep(0.0, e, ug.y) * smoothstep(0.0, e, 1.0 - ug.y);
  // Vignette: soft along the edges, strongest in the corners
  vec2 c = ug * 2.0 - 1.0;
  float edge = pow(clamp(16.0 * ug.x * ug.y * (1.0 - ug.x) * (1.0 - ug.y), 0.0, 1.0), 0.15);
  float vig = edge * (1.0 - 0.45 * smoothstep(0.7, 1.9, dot(c, c)));
  col *= inside * vig;

  // Project open: black & white, dark
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(g) * 0.75, dim) * mix(1.0, 0.14, dim);

  gl_FragColor = vec4(col, 1.0);
}`;

const createRenderer = (bg, video, curve, onFirstFrame) => {
  const canvas = document.createElement('canvas');
  canvas.className = 'crt-canvas absolute inset-0 w-full h-full pointer-events-none';
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const u = Object.fromEntries(['res', 'vid', 'curve', 'dim']
    .map((name) => [name, gl.getUniformLocation(prog, name)]));

  // Keep the canvas sharp but cheap: capped device pixel ratio
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const resizeObserver = new ResizeObserver(resize);

  bg.insertBefore(canvas, video);
  video.classList.add('crt-source');
  resizeObserver.observe(canvas);
  resize();

  const state = { dim: 0, hasFrame: false };
  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
    canvas.remove();
    video.classList.remove('crt-source');
  });

  const draw = (dt) => {
    if (lost || bg.style.visibility === 'hidden') return;
    // Smoothly follow the "project open" state of this section
    // The page tweens video._dim in step with the text; fall back to a smooth follow
    if (video._dim) state.dim = video._dim.v;
    else state.dim += ((video.classList.contains('is-dimmed') ? 1 : 0) - state.dim) * (1 - Math.exp(-dt / 450));

    if (video.readyState >= 2) {
      if (video.paused && video.getAttribute('src')) video.play().catch(() => {});
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      if (!state.hasFrame) {
        state.hasFrame = true;
        onFirstFrame(canvas);
      }
    }
    if (!state.hasFrame) return;
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.vid, video.videoWidth || 16, video.videoHeight || 9);
    gl.uniform1f(u.curve, curve);
    gl.uniform1f(u.dim, state.dim);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  return { canvas, draw };
};

// layers: one background element per panel, each holding its <video>
export const initCRT = ({ gsap, layers, curve, fade }) => {
  // Backgrounds start invisible and fade in with their first frame (never pop in)
  const fadeIn = (el) => gsap.to(el, { opacity: 1, ...fade });
  const renderers = layers.map((bg) => {
    const video = bg.querySelector('video');
    try {
      const r = createRenderer(bg, video, curve, fadeIn);
      if (r) {
        r.canvas.style.opacity = '0';
        return r;
      }
    } catch (err) {
      console.warn('CRT renderer unavailable, showing plain video', err);
    }
    // Plain video fallback: same fade once it has data
    video.style.opacity = '0';
    if (video.readyState >= 2) fadeIn(video);
    else video.addEventListener('loadeddata', () => fadeIn(video), { once: true });
    return null;
  });

  if (renderers.some(Boolean)) {
    gsap.ticker.add((time, deltaMs) => {
      const dt = Math.min(deltaMs, 50);
      renderers.forEach((r) => r?.draw(dt));
    });
  }

  // Element that background transitions should move/scale
  return { mediaOf: (index) => renderers[index]?.canvas || layers[index].querySelector('video') };
};

// --------------------------------------------------------------------------
// Interface curvature: an SVG displacement filter whose map encodes, for each
// screen pixel, where to read from: the same normalised barrel as the shader.
// --------------------------------------------------------------------------
export const initUiCurve = (el, k) => {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML = `
    <filter id="crt-ui-curve" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage x="0" y="0" preserveAspectRatio="none" result="map" />
      <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" />
    </filter>`;
  document.body.appendChild(svg);
  const filter = svg.querySelector('filter');
  const image = svg.querySelector('feImage');
  const displace = svg.querySelector('feDisplacementMap');

  const build = () => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    // The map is smooth, so half resolution is plenty
    const mw = Math.max(2, Math.round(W / 2));
    const mh = Math.max(2, Math.round(H / 2));
    const fCorner = (1 + 2 * k) / (1 + k);
    const scale = 2.1 * Math.max((fCorner - 1) * W / 2, (fCorner - 1) * H / 2, 1);

    const canvas = document.createElement('canvas');
    canvas.width = mw;
    canvas.height = mh;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(mw, mh);
    for (let y = 0; y < mh; y++) {
      const cy = (y / (mh - 1)) * 2 - 1;
      for (let x = 0; x < mw; x++) {
        const cx = (x / (mw - 1)) * 2 - 1;
        const f = (1 + k * (cx * cx + cy * cy)) / (1 + k);
        const dx = cx * (f - 1) * W / 2; // px to read further out
        const dy = cy * (f - 1) * H / 2;
        const i = (y * mw + x) * 4;
        img.data[i] = Math.round((dx / scale + 0.5) * 255);
        img.data[i + 1] = Math.round((dy / scale + 0.5) * 255);
        img.data[i + 2] = 0;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    for (const [node, attrs] of [[filter, { x: 0, y: 0, width: W, height: H }], [image, { width: W, height: H }]]) {
      Object.entries(attrs).forEach(([a, v]) => node.setAttribute(a, v));
    }
    image.setAttribute('href', canvas.toDataURL('image/png'));
    displace.setAttribute('scale', scale.toFixed(2));
  };

  build();
  el.style.filter = 'url(#crt-ui-curve)';
  let timer = null;
  window.addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(build, 150);
  });
};
