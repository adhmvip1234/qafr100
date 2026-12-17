/* ==== world.js ==== */
/* QAFR 100 — world layout, terrain height field, surface mask, terrain mesh */
(function () {
  'use strict';
  var SIZE = 100, HALF = 50;

  // ---------------------------------------------------------------- layout
  var roads = [
    { pts: [[-50, -26], [-22, -19], [2, -7], [26, 5], [50, 13]], w: 7.0 }
  ];
  var paths = [
    { pts: [[2, -7], [-5, 2], [-13, 10]], w: 4.6 }
  ];
  var sandZones = [
    { x: 33, z: -31, r: 26 },
    { x: -41, z: 35, r: 13 }
  ];
  var cobbleRects = [
    { x: -13, z: 11, w: 30, d: 24 }
  ];

  var buildings = [
    { id: 'brickA', x: -16, z: 5,  w: 9,  d: 7, h: 3.2, rot: 0.00, style: 'brick',  door: 's', roof: 'metal' },
    { id: 'stuccoB', x: -1, z: 15, w: 8,  d: 6, h: 3.4, rot: 0.10, style: 'stucco', door: 's', roof: 'metal' },
    { id: 'warehouse', x: 15, z: 19, w: 12, d: 8, h: 4.6, rot: -0.06, style: 'brick', door: 'w', roof: 'metal' },
    { id: 'shop', x: -25, z: 17, w: 6, d: 6, h: 3.0, rot: 0.18, style: 'stucco', door: 'e', roof: 'metal' },
    { id: 'bunker', x: 24, z: -13, w: 9, d: 6, h: 2.3, rot: 0.00, style: 'rconcrete', door: 'n', roof: 'concrete' },
    { id: 'tower', x: -33, z: -20, w: 5, d: 5, h: 4.4, rot: 0.00, style: 'brick', door: 'n', roof: 'metal' }
  ];

  var containers = [
    { x: 7, z: 1.5, rot: 0.05, y: 0 },
    { x: 7, z: 4.3, rot: 0.05, y: 0 },
    { x: 7, z: 1.5, rot: 0.05, y: 2.62 },
    { x: 13.5, z: -2.2, rot: 1.62, y: 0 },
    { x: -6.5, z: -6.0, rot: 1.55, y: 0 },
    { x: 20, z: 6.5, rot: 0.35, y: 0 }
  ];

  var tarpCamps = [
    { x: -31, z: -6, w: 7, d: 5, rot: 0.1 },
    { x: -35, z: 1, w: 6, d: 4.4, rot: -0.22 },
    { x: 30, z: 26, w: 6.5, d: 4.6, rot: 0.5 }
  ];

  var crates = [
    [-19.5, 2.2, 0.2], [-19.5, 3.5, 0.2], [-19.4, 2.9, 1.3],
    [-11.5, 7.4, 0.0], [-11.5, 8.6, 0.5], [-10.4, 7.9, 0.9],
    [-2.5, 11.2, 0.3], [-2.5, 12.4, 0.3], [-2.4, 11.8, 1.4],
    [11.6, 14.2, 0.4], [11.6, 15.5, 0.4], [12.7, 14.8, 0.1],
    [18.4, 23.0, 0.7], [19.6, 23.4, 0.7],
    [3.5, -3.2, 1.1], [4.7, -3.6, 1.1], [4.1, -3.4, 2.2],
    [-29.5, -4.2, 0.15], [-28.4, -4.8, 0.15],
    [28.6, 22.6, 0.6], [29.8, 22.2, 0.6],
    [21.4, -17.4, 0.3], [22.6, -17.9, 0.3]
  ];

  var ruins = [
    { x: -6, z: -16, w: 6.5, d: 0.5, h: 1.9, rot: 0.30 },
    { x: 10, z: -2, w: 0.5, d: 5.0, h: 2.2, rot: 0.00 },
    { x: -22, z: -9, w: 4.2, d: 0.5, h: 1.4, rot: -0.42 },
    { x: 34, z: 9, w: 0.5, d: 4.2, h: 1.7, rot: 0.18 },
    { x: 3, z: 24, w: 5.0, d: 0.5, h: 2.0, rot: 0.10 },
    { x: -30, z: 8, w: 4.6, d: 0.5, h: 1.5, rot: 0.62 },
    { x: 18, z: -24, w: 5.2, d: 0.5, h: 1.6, rot: -0.25 }
  ];

  var sandbagNests = [
    { x: 24, z: -8.6, rot: 0.0 },
    { x: -8.5, z: 1.4, rot: 0.9 },
    { x: 12.4, z: 2.6, rot: -0.5 },
    { x: -20, z: -16.5, rot: 0.35 }
  ];

  var trees = [
    [-38, 12, 1.05], [-30, 24, .9], [2, 27, 1.1], [26, 15, .95],
    [38, -4, 1.0], [-20, -26, .95], [16, -22, 1.05], [-44, -8, .9]
  ];

  var rocks = [
    [34, 12, 1.6], [-27, -14, 1.2], [11, -13, 1.0], [-9, 26, 1.3],
    [41, -18, 2.0], [-42, 20, 1.5], [24, 30, 1.1], [-3, -20, 1.35],
    [31, -22, 1.7], [-16, 22, .9]
  ];

  var barrels = [
    [-22.2, 1.2], [-21.2, 0.6], [9.2, 6.6], [10.4, 7.1],
    [26.8, -9.2], [-34.4, -7.8]
  ];

  var WORLD = {
    SIZE: SIZE, HALF: HALF, roads: roads, paths: paths, sandZones: sandZones,
    cobbleRects: cobbleRects, buildings: buildings, containers: containers,
    ruins: ruins, sandbagNests: sandbagNests,
    tarpCamps: tarpCamps, crates: crates, trees: trees, rocks: rocks, barrels: barrels,
    colliders: [], circles: []
  };
  window.WORLD = WORLD;

  // ---------------------------------------------------------------- noise
  function hash(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    var u = smooth(xf), v = smooth(yf);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  function fbm(x, y, oct) {
    var s = 0, amp = 0.5, f = 1, tot = 0;
    for (var i = 0; i < oct; i++) { s += amp * vnoise(x * f, y * f); tot += amp; amp *= 0.5; f *= 2.03; }
    return s / tot;
  }

  // ---------------------------------------------------------------- geometry helpers
  function distToPolyline(x, z, pts) {
    var best = 1e9;
    for (var i = 0; i < pts.length - 1; i++) {
      var ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
      var dx = bx - ax, dz = bz - az;
      var l2 = dx * dx + dz * dz;
      var t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0;
      t = Math.max(0, Math.min(1, t));
      var px = ax + dx * t, pz = az + dz * t;
      var d = Math.hypot(x - px, z - pz);
      if (d < best) best = d;
    }
    return best;
  }
  WORLD.distToRoad = function (x, z) {
    var d = 1e9;
    for (var i = 0; i < roads.length; i++) d = Math.min(d, distToPolyline(x, z, roads[i].pts) - roads[i].w / 2);
    return Math.max(0, d);
  };

  function inRect(x, z, r, pad) {
    pad = pad || 0;
    return Math.abs(x - r.x) < r.w / 2 + pad && Math.abs(z - r.z) < r.d / 2 + pad;
  }

  // ---------------------------------------------------------------- height field
  var flatZones = [];
  buildings.forEach(function (b) { flatZones.push({ x: b.x, z: b.z, w: b.w + 3, d: b.d + 3, r: 4.2 }); });
  cobbleRects.forEach(function (r) { flatZones.push({ x: r.x, z: r.z, w: r.w, d: r.d, r: 5.0 }); });
  tarpCamps.forEach(function (t) { flatZones.push({ x: t.x, z: t.z, w: t.w, d: t.d, r: 3.4 }); });

  function ridged(x, z, oct) {
    var s = 0, amp = 0.5, f = 1, tot = 0;
    for (var i = 0; i < oct; i++) {
      var n = 1 - Math.abs(vnoise(x * f, z * f) * 2 - 1);
      s += amp * n * n; tot += amp; amp *= 0.5; f *= 2.07;
    }
    return s / tot;
  }

  // nearest point on any road centreline: { d, px, pz, w }
  function nearestRoad(x, z) {
    var best = { d: 1e9, px: 0, pz: 0, w: 7 };
    for (var i = 0; i < roads.length; i++) {
      var pts = roads[i].pts;
      for (var j = 0; j < pts.length - 1; j++) {
        var ax = pts[j][0], az = pts[j][1], bx = pts[j + 1][0], bz = pts[j + 1][1];
        var dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
        var t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0;
        t = Math.max(0, Math.min(1, t));
        var px = ax + dx * t, pz = az + dz * t;
        var d = Math.hypot(x - px, z - pz);
        if (d < best.d) best = { d: d, px: px, pz: pz, w: roads[i].w };
      }
    }
    return best;
  }
  WORLD.nearestRoad = nearestRoad;

  var EDGE_START = 37.0;   // where the rim mountains start to climb

  function baseHeight(x, z) {
    // broad rolling hills
    var h = 5.2 * (fbm(x * 0.017 + 11.3, z * 0.017 + 4.7, 4) - 0.5) * 2.0;
    // ridges running across the map
    h += 3.4 * (ridged(x * 0.026 + 3.1, z * 0.026 + 8.2, 3) - 0.42);
    // fine surface detail
    h += 0.6 * (fbm(x * 0.085, z * 0.085, 2) - 0.5);

    // valley carved along the road corridor
    var nr = nearestRoad(x, z);
    if (nr.d < 34) {
      var vt = Math.max(0, 1 - nr.d / 34);
      h -= 7.0 * smooth(vt);
    }

    // dunes in the sand zones
    for (var i = 0; i < sandZones.length; i++) {
      var s = sandZones[i];
      var d = Math.hypot(x - s.x, z - s.z) / s.r;
      if (d < 1.35) {
        var k = Math.max(0, 1 - d * d);
        var ripple = 0.5 + 0.5 * Math.sin((x * 0.30 + z * 0.17) + fbm(x * 0.04, z * 0.04, 2) * 5);
        h += k * (1.5 + 0.9 * ripple);
      }
    }

    // rim mountains: they rise past the play area and hide the map boundary
    var edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge > EDGE_START) {
      var t = smooth(Math.min(1, (edge - EDGE_START) / 30.0));
      var rg = ridged(x * 0.030 + 5.5, z * 0.030 + 1.7, 4);
      var rg2 = ridged(x * 0.075 + 9.1, z * 0.075 + 2.3, 3);
      h += t * t * (10.0 + 26.0 * rg + 6.0 * rg2);
    }
    return h;
  }
  WORLD.baseHeight = baseHeight;

  // terrain with the road corridor graded to follow its own centreline
  function graded(x, z) {
    var h = baseHeight(x, z);
    var nr = nearestRoad(x, z);
    var half = nr.w * 0.5, shoulder = 7.5;
    if (nr.d < half + shoulder) {
      var centreH = baseHeight(nr.px, nr.pz);
      var t = smooth(Math.min(1, Math.max(0, (half + shoulder - nr.d) / shoulder)));
      // the corridor fades out at the map edge so it does not cut the rim mountains open
      t *= 1.0 - smooth(Math.min(1, Math.max(0, (Math.max(Math.abs(x), Math.abs(z)) - 43.0) / 9.0)));
      h = h * (1 - t) + centreH * t;
    }
    return h;
  }
  WORLD.graded = graded;

  var heightCache = {};
  function heightAt(x, z) {
    var key = (x * 4 | 0) + ':' + (z * 4 | 0);
    if (heightCache[key] !== undefined) return heightCache[key];
    var h = graded(x, z);
    // level pads under buildings, plazas and camps
    for (var i = 0; i < flatZones.length; i++) {
      var f = flatZones[i];
      var dx = Math.abs(x - f.x) - f.w / 2, dz = Math.abs(z - f.z) - f.d / 2;
      var d2 = Math.max(dx, dz);
      if (d2 < f.r) {
        var tt = smooth(Math.min(1, Math.max(0, (f.r - d2) / f.r)));
        var target = graded(f.x, f.z);
        h = h * (1 - tt) + target * tt;
      }
    }
    heightCache[key] = h;
    return h;
  }
  WORLD.heightAt = heightAt;
  WORLD.inRect = inRect;

  // ---------------------------------------------------------------- surface mask
  var _masks = null;
  WORLD.makeMasks = function () {
    if (_masks) return _masks;
    var N = 512, k = N / SIZE;
    var px = function (x) { return (x + HALF) * k; };
    function layer() {
      var c = document.createElement('canvas'); c.width = c.height = N;
      var g = c.getContext('2d');
      g.fillStyle = '#000'; g.fillRect(0, 0, N, N);
      return { c: c, g: g };
    }
    function grey(l) {
      var d = l.g.getImageData(0, 0, N, N).data;
      var out = new Float32Array(N * N);
      for (var i = 0; i < N * N; i++) out[i] = d[i * 4] / 255;
      return out;
    }
    var lS = layer();
    sandZones.forEach(function (s) {
      var grd = lS.g.createRadialGradient(px(s.x), px(s.z), s.r * k * 0.30, px(s.x), px(s.z), s.r * k * 1.10);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.62, 'rgba(255,255,255,0.92)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      lS.g.fillStyle = grd;
      lS.g.beginPath(); lS.g.arc(px(s.x), px(s.z), s.r * k * 1.12, 0, 6.2832); lS.g.fill();
    });
    var lA = layer();
    lA.g.lineCap = 'round'; lA.g.lineJoin = 'round';
    roads.forEach(function (r) {
      lA.g.strokeStyle = 'rgba(255,255,255,0.5)'; lA.g.lineWidth = (r.w + 4.5) * k;
      lA.g.beginPath(); lA.g.moveTo(px(r.pts[0][0]), px(r.pts[0][1]));
      for (var i = 1; i < r.pts.length; i++) lA.g.lineTo(px(r.pts[i][0]), px(r.pts[i][1]));
      lA.g.stroke();
      lA.g.strokeStyle = 'rgba(255,255,255,1)'; lA.g.lineWidth = r.w * k;
      lA.g.beginPath(); lA.g.moveTo(px(r.pts[0][0]), px(r.pts[0][1]));
      for (var j = 1; j < r.pts.length; j++) lA.g.lineTo(px(r.pts[j][0]), px(r.pts[j][1]));
      lA.g.stroke();
    });
    var lC = layer();
    lC.g.fillStyle = '#fff';
    cobbleRects.forEach(function (r) {
      lC.g.fillRect(px(r.x - r.w / 2), px(r.z - r.d / 2), r.w * k, r.d * k);
    });
    lC.g.strokeStyle = '#fff'; lC.g.lineCap = 'round'; lC.g.lineJoin = 'round';
    paths.forEach(function (p) {
      lC.g.lineWidth = p.w * k;
      lC.g.beginPath(); lC.g.moveTo(px(p.pts[0][0]), px(p.pts[0][1]));
      for (var i = 1; i < p.pts.length; i++) lC.g.lineTo(px(p.pts[i][0]), px(p.pts[i][1]));
      lC.g.stroke();
    });
    var sand = grey(lS), asp = grey(lA), cob = grey(lC);
    var out = document.createElement('canvas'); out.width = out.height = N;
    var og = out.getContext('2d');
    var img = og.createImageData(N, N);
    for (var i = 0; i < N * N; i++) {
      var o = i * 4;
      var s2 = sand[i], a2 = asp[i], c2 = cob[i];
      var wC = c2;
      var wA = a2 * (1 - wC);
      var wS = s2 * (1 - Math.max(wC, wA));
      var wG = 1 - Math.max(wC, wA, wS);
      img.data[o] = Math.round(wG * 255);
      img.data[o + 1] = Math.round(wS * 255);
      img.data[o + 2] = Math.round(wA * 255);
      img.data[o + 3] = 255;
    }
    og.putImageData(img, 0, 0);

    // ---- baked contact shadow / AO map (white = lit, dark = shadowed)
    var raw = document.createElement('canvas'); raw.width = raw.height = N;
    var rg = raw.getContext('2d');
    rg.fillStyle = '#fff'; rg.fillRect(0, 0, N, N);
    function blob(x, z, w, d, alpha) {
      rg.fillStyle = 'rgba(0,0,0,' + alpha + ')';
      rg.beginPath();
      var rx = px(x - w / 2), ry = px(z - d / 2), rw = w * k, rh = d * k;
      var rr = Math.min(rw, rh) * 0.28;
      rg.moveTo(rx + rr, ry);
      rg.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
      rg.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
      rg.arcTo(rx, ry + rh, rx, ry, rr);
      rg.arcTo(rx, ry, rx + rw, ry, rr);
      rg.closePath();
      rg.fill();
    }
    buildings.forEach(function (b) { blob(b.x - 0.35, b.z - 0.35, b.w + 0.3, b.d + 0.3, 0.72); });
    containers.forEach(function (c) { blob(c.x - 0.3, c.z - 0.3, 6.0, 2.4, 0.62); });
    tarpCamps.forEach(function (t) { blob(t.x - 0.5, t.z - 0.5, t.w + 0.6, t.d + 0.6, 0.36); });
    crates.forEach(function (c) { blob(c[0] - 0.25, c[1] - 0.25, 1.3, 1.3, 0.55); });
    ruins.forEach(function (r) { blob(r.x - 0.15, r.z - 0.15, Math.max(r.w, 0.9), Math.max(r.d, 0.9), 0.55); });
    trees.forEach(function (t) { blob(t[0] - 0.3, t[1] - 0.3, 2.2 * t[2], 2.2 * t[2], 0.5); });
    rocks.forEach(function (r) { blob(r[0] - 0.25, r[1] - 0.25, r[2] * 2.0, r[2] * 2.0, 0.5); });
    barrels.forEach(function (b) { blob(b[0] - 0.15, b[1] - 0.15, 0.9, 0.9, 0.5); });

    var ao = document.createElement('canvas'); ao.width = ao.height = N;
    var ag = ao.getContext('2d');
    ag.fillStyle = '#fff'; ag.fillRect(0, 0, N, N);
    ag.filter = 'blur(5px)';
    ag.drawImage(raw, 0, 0);
    ag.filter = 'none';

    _masks = { mask: out, ao: ao };
    return _masks;
  };

  // ---------------------------------------------------------------- terrain mesh
  WORLD.buildTerrain = function (maskTex, aoTex, tex) {
    var THALF = 74, SEG = 176, verts = SEG + 1;
    var pos = new Float32Array(verts * verts * 3);
    var nor = new Float32Array(verts * verts * 3);
    var uv = new Float32Array(verts * verts * 2);
    var idx = [];
    var step = (THALF * 2) / SEG, p = 0, q = 0, w = 0;
    for (var iz = 0; iz < verts; iz++) {
      for (var ix = 0; ix < verts; ix++) {
        var x = -THALF + ix * step, z = -THALF + iz * step;
        var y = heightAt(x, z);
        pos[p++] = x; pos[p++] = y; pos[p++] = z;
        var e = 0.45;
        var hx = heightAt(x + e, z) - heightAt(x - e, z);
        var hz = heightAt(x, z + e) - heightAt(x, z - e);
        var nx = -hx, ny = 2 * e, nz = -hz;
        var l = Math.hypot(nx, ny, nz) || 1;
        nor[q++] = nx / l; nor[q++] = ny / l; nor[q++] = nz / l;
        uv[w++] = (x + HALF) / SIZE; uv[w++] = (z + HALF) / SIZE;
      }
    }
    for (var z2 = 0; z2 < SEG; z2++) {
      for (var x2 = 0; x2 < SEG; x2++) {
        var a = z2 * verts + x2, b = a + 1, c = a + verts, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        tGrass: { value: tex.grass }, tSand: { value: tex.sand },
        tRoad: { value: tex.asphalt }, tCobble: { value: tex.cobble },
        tRock: { value: tex.rock },
        tMask: { value: maskTex },
        tAO: { value: aoTex },
        uSun: { value: new THREE.Vector3(0.42, 0.78, 0.46).normalize() },
        uSunCol: { value: new THREE.Color(0xfff1d6) },
        uSkyCol: { value: new THREE.Color(0x8fa6bd) },
        uGndCol: { value: new THREE.Color(0x6b6350) },
        uFogCol: { value: new THREE.Color(0xc3c8c4) },
        uFogNear: { value: 85.0 }, uFogFar: { value: 210.0 }
      },
      vertexShader: [
        'varying vec3 vW; varying vec3 vN; varying float vDist;',
        'void main(){',
        '  vec4 wp = modelMatrix * vec4(position,1.0);',
        '  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);',
        '  vec4 mv = viewMatrix * wp; vDist = -mv.z;',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D tGrass,tSand,tRoad,tCobble,tRock,tMask,tAO;',
        'uniform vec3 uSun,uSunCol,uSkyCol,uGndCol,uFogCol;',
        'uniform float uFogNear,uFogFar;',
        'varying vec3 vW; varying vec3 vN; varying float vDist;',
        'void main(){',
        '  vec2 muv = (vW.xz + 50.0) / 100.0;',
        '  float inside = 1.0 - smoothstep(46.0, 58.0, max(abs(vW.x), abs(vW.z)));',
        '  vec4 m = mix(vec4(1.0,0.0,0.0,0.0), texture2D(tMask, clamp(muv,0.0,1.0)), inside);',
        '  float wG = m.r, wS = m.g, wR = m.b;',
        '  float wC = max(0.0, 1.0 - (wG + wS + wR));',
        '  float tot = wG + wS + wR + wC + 0.0001;',
        '  vec2 uvA = vW.xz * 0.10;',
        '  vec2 uvB = vW.xz * 0.31;',
        '  vec3 cG = texture2D(tGrass, uvA).rgb * (0.72 + 0.55 * texture2D(tGrass, uvB).g);',
        '  vec3 cS = texture2D(tSand, uvA * 1.3).rgb * (0.80 + 0.40 * texture2D(tSand, uvB * 1.4).g);',
        '  vec3 cR = texture2D(tRoad, uvA * 2.2).rgb * (0.88 + 0.24 * texture2D(tRoad, uvB * 1.1).r);',
        '  vec3 cC = texture2D(tCobble, uvA * 4.0).rgb;',
        '  vec3 col = (cG * wG + cS * wS + cR * wR + cC * wC) / tot;',
        '  vec3 n0 = normalize(vN);',
        '  float slope = 1.0 - clamp(n0.y, 0.0, 1.0);',
        '  float wRock = smoothstep(0.16, 0.46, slope);',
        '  vec3 cK = texture2D(tRock, vW.xz * 0.16).rgb * (0.80 + 0.35 * texture2D(tRock, vW.xz * 0.05).g);',
        '  col = mix(col, cK, wRock * 0.92);',
        '  float macro = texture2D(tGrass, vW.xz * 0.011).r;',
        '  col *= 0.82 + 0.36 * macro;',
        '  float ao = texture2D(tAO, muv).r;',
        '  col *= mix(0.52, 1.0, ao);',
        '  vec3 n = normalize(vN);',
        '  float diff = max(dot(n, uSun), 0.0);',
        '  float hemi = 0.5 + 0.5 * n.y;',
        '  vec3 light = uSunCol * (0.34 + 0.78 * diff) + mix(uGndCol, uSkyCol, hemi) * 0.55;',
        '  col *= light;',
        '  float f = smoothstep(uFogNear, uFogFar, vDist);',
        '  col = mix(col, uFogCol, f);',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n')
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    return mesh;
  };
})();

/* ==== build.js ==== */
/* QAFR 100 — geometry builder: merged buckets per surface texture */
(function () {
  'use strict';
  var W = window.WORLD;

  function Bucket() { this.pos = []; this.nor = []; this.uv = []; this.idx = []; }
  Bucket.prototype.quad = function (p0, p1, p2, p3, n, tile) {
    var base = this.pos.length / 3;
    // winding check
    var ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
    var bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
    var cx = ay * bz - az * by, cy = az * bx - ax * bz, cz = ax * by - ay * bx;
    var flip = (cx * n[0] + cy * n[1] + cz * n[2]) < 0;
    var pts = flip ? [p0, p3, p2, p1] : [p0, p1, p2, p3];
    // uv basis: pick the two axes not aligned with the normal
    var uA, vA;
    if (Math.abs(n[1]) > 0.5) { uA = [1, 0, 0]; vA = [0, 0, 1]; }
    else if (Math.abs(n[0]) > 0.5) { uA = [0, 0, 1]; vA = [0, 1, 0]; }
    else { uA = [1, 0, 0]; vA = [0, 1, 0]; }
    for (var i = 0; i < 4; i++) {
      var p = pts[i];
      this.pos.push(p[0], p[1], p[2]);
      this.nor.push(n[0], n[1], n[2]);
      this.uv.push((p[0] * uA[0] + p[2] * uA[2]) / tile, (p[1] * vA[1] + p[2] * vA[2] * (vA[2] || 0) + p[0] * 0) / tile);
    }
    // correct uv v for horizontal faces (v from z)
    if (Math.abs(n[1]) > 0.5) {
      for (var k = 0; k < 4; k++) {
        var o = (base + k) * 2;
        this.uv[o] = pts[k][0] / tile;
        this.uv[o + 1] = pts[k][2] / tile;
      }
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  function rot2(x, z, a) {
    var c = Math.cos(a), s = Math.sin(a);
    return [x * c - z * s, x * s + z * c];
  }

  // axis aligned box in local space, rotated about Y, then translated
  var FACES = [
    { n: [1, 0, 0], u: [0, 0, 1], v: [0, 1, 0], h: [1, 0, 0] },
    { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0], h: [1, 0, 0] },
    { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1], h: [0, 1, 0] },
    { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1], h: [0, 1, 0] },
    { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], h: [0, 0, 1] },
    { n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0], h: [0, 0, 1] }
  ];

  function addBox(b, cx, cy, cz, w, h, d, rot, tile, skip, slope) {
    var hw = w / 2, hh = h / 2, hd = d / 2;
    for (var f = 0; f < 6; f++) {
      if (skip && skip.indexOf(f) >= 0) continue;
      var F = FACES[f];
      var hu = (F.u[0] ? hw : (F.u[2] ? hd : 0));
      var hv = (F.v[1] ? hh : (F.v[2] ? hd : 0));
      var hu2 = Math.abs(F.u[0]) * hw + Math.abs(F.u[2]) * hd;
      var hv2 = Math.abs(F.v[1]) * hh + Math.abs(F.v[2]) * hd;
      var cxl = F.n[0] * hw, cyl = F.n[1] * hh, czl = F.n[2] * hd;
      var cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      var pts = [];
      for (var i = 0; i < 4; i++) {
        var uu = cs[i][0] * hu2, vv = cs[i][1] * hv2;
        var lx = cxl + F.u[0] * uu + F.v[0] * vv;
        var ly = cyl + F.u[1] * uu + F.v[1] * vv;
        var lz = czl + F.u[2] * uu + F.v[2] * vv;
        if (slope) ly += lz * slope;
        var r = rot2(lx, lz, rot);
        pts.push([cx + r[0], cy + ly, cz + r[1]]);
      }
      var nr = rot2(F.n[0], F.n[2], rot);
      b.quad(pts[0], pts[1], pts[2], pts[3], [nr[0], F.n[1], nr[1]], tile);
    }
  }

  function addShadow(cx, cz, w, d, pad) {
    var y = W.heightAt(cx, cz) + 0.11;
    return { x: cx - 0.5, z: cz - 0.5, w: w + (pad || 1.2), d: d + (pad || 1.2), y: y };
  }

  function addCollider(cx, cz, w, d, rot) {
    var r = Math.abs(Math.cos(rot || 0)), s = Math.abs(Math.sin(rot || 0));
    var ex = (w / 2) * r + (d / 2) * s, ez = (w / 2) * s + (d / 2) * r;
    W.colliders.push({ x0: cx - ex, x1: cx + ex, z0: cz - ez, z1: cz + ez });
  }

  // ---------------------------------------------------------------- build
  W.buildWorld = function (scene, tex) {
    var B = {
      brick: new Bucket(), stucco: new Bucket(), metal: new Bucket(), wood: new Bucket(),
      crate: new Bucket(), container: new Bucket(), camo: new Bucket(), concrete: new Bucket(),
      paint: new Bucket(), glass: new Bucket(), sandbag: new Bucket()
    };
    var shadows = [];
    var solids = [];   // untextured vertex-colour geometry groups

    function pushSolid(kind, geo, matrix, color) {
      solids.push({ kind: kind, geo: geo, m: matrix, color: color });
    }

    // ---------------------------------------------------------- buildings
    var T = { brick: 1.4, stucco: 2.2, metal: 1.2, wood: 1.5, crate: 1.15, container: 2.6, camo: 1.8, concrete: 2.4 };

    W.buildings.forEach(function (bd) {
      var by = W.heightAt(bd.x, bd.z);
      var rot = bd.rot, hw = bd.w / 2, hd = bd.d / 2, t = 0.36;
      var wallB = bd.style === 'brick' ? B.brick : (bd.style === 'stucco' ? B.stucco : B.concrete);
      var tile = T[bd.style === 'brick' ? 'brick' : (bd.style === 'stucco' ? 'stucco' : 'concrete')];
      var doorW = 1.7, doorH = 2.25;
      var doorSide = bd.door;

      function wall(cx, cz, w, d) {
        var p = rot2(cx, cz, rot);
        addBox(wallB, bd.x + p[0], by + bd.h / 2, bd.z + p[1], w, bd.h, d, rot, tile);
        addCollider(bd.x + p[0], bd.z + p[1], w, d, rot);
      }
      // north wall (z = -hd) / south (z = +hd) / west (x=-hw) / east (+hw)
      var sides = {
        n: { cx: 0, cz: -hd + t / 2, w: bd.w, d: t },
        s: { cx: 0, cz: hd - t / 2, w: bd.w, d: t },
        w: { cx: -hw + t / 2, cz: 0, w: t, d: bd.d },
        e: { cx: hw - t / 2, cz: 0, w: t, d: bd.d }
      };
      Object.keys(sides).forEach(function (k) {
        var s = sides[k];
        if (k === doorSide) {
          var along = (k === 'n' || k === 's') ? s.w : s.d;
          var seg = (along - doorW) / 2;
          if (k === 'n' || k === 's') {
            wall(-along / 2 + seg / 2, s.cz, seg, t);
            wall(along / 2 - seg / 2, s.cz, seg, t);
            // lintel above door
            var p = rot2(0, s.cz, rot);
            addBox(wallB, bd.x + p[0], by + doorH + (bd.h - doorH) / 2, bd.z + p[1], doorW, bd.h - doorH, t, rot, tile);
          } else {
            wall(s.cx, -along / 2 + seg / 2, t, seg);
            wall(s.cx, along / 2 - seg / 2, t, seg);
            var p2 = rot2(s.cx, 0, rot);
            addBox(wallB, bd.x + p2[0], by + doorH + (bd.h - doorH) / 2, bd.z + p2[1], t, bd.h - doorH, doorW, rot, tile);
          }
        } else {
          wall(s.cx, s.cz, s.w, s.d);
        }
      });

      // interior floor: wood planks
      var fp = rot2(0, 0, rot);
      addBox(B.wood, bd.x + fp[0], by + 0.05, bd.z + fp[1], bd.w - t, 0.12, bd.d - t, rot, T.wood);

      // roof
      var over = 0.55;
      if (bd.roof === 'metal') {
        addBox(B.metal, bd.x, by + bd.h + 0.16, bd.z, bd.w + over * 2, 0.14, bd.d + over * 2, rot, T.metal, [3], 0.075);
        // fascia
        addBox(B.wood, bd.x, by + bd.h + 0.02, bd.z, bd.w + over * 2, 0.16, bd.d + over * 2, rot, T.wood, [2, 3]);
      } else {
        addBox(B.concrete, bd.x, by + bd.h + 0.2, bd.z, bd.w + over, 0.3, bd.d + over, rot, T.concrete);
        // parapet
        var ph = 0.5, pt = 0.28;
        addBox(B.concrete, bd.x, by + bd.h + 0.5, bd.z - hd, bd.w + over, ph, pt, rot, T.concrete);
        addBox(B.concrete, bd.x, by + bd.h + 0.5, bd.z + hd, bd.w + over, ph, pt, rot, T.concrete);
      }

      // windows: dark inset panels on two walls
      if (bd.style !== 'rconcrete') {
        var winY = by + bd.h * 0.62;
        [[-bd.w * 0.28, -hd - 0.01], [bd.w * 0.28, -hd - 0.01], [bd.w * 0.28, hd + 0.01]].forEach(function (wp) {
          var r = rot2(wp[0], wp[1], rot);
          addBox(B.glass, bd.x + r[0], winY, bd.z + r[1], 1.0, 0.85, 0.07, rot, 1.0);
        });
      }
      shadows.push(addShadow(bd.x, bd.z, bd.w, bd.d, 1.9));
      // bunker firing slits
      if (bd.style === 'rconcrete') {
        [-1.6, 0, 1.6].forEach(function (ox) {
          var r = rot2(ox, -hd - 0.01, rot);
          addBox(B.glass, bd.x + r[0], by + 1.35, bd.z + r[1], 1.1, 0.32, 0.07, rot, 1.0);
        });
      }
    });

    // (lane markings come from the asphalt texture itself)

    // ---------------------------------------------------------- containers
    W.containers.forEach(function (c) {
      var y = W.heightAt(c.x, c.z) + 1.31 + (c.y || 0);
      addBox(B.container, c.x, y, c.z, 6.06, 2.6, 2.44, c.rot, T.container);
      shadows.push(addShadow(c.x, c.z, 6.06, 2.44, 1.0));
      addCollider(c.x, c.z, 6.06, 2.44, c.rot);
    });

    // ---------------------------------------------------------- crates
    W.crates.forEach(function (c) {
      var s = 1.15;
      var y = W.heightAt(c[0], c[1]) + s / 2 + (c[2] || 0);
      addBox(B.crate, c[0], y, c[1], s, s, s, c[2] || 0, T.crate);
      shadows.push(addShadow(c[0], c[1], s, s, 0.55));
      if ((c[2] || 0) < 0.5) addCollider(c[0], c[1], s, s, 0);
    });

    // ---------------------------------------------------------- ruins (brick wall fragments)
    W.ruins.forEach(function (r) {
      var y = W.heightAt(r.x, r.z);
      addBox(B.brick, r.x, y + r.h / 2, r.z, r.w, r.h, r.d, r.rot, T.brick);
      addCollider(r.x, r.z, r.w, r.d, r.rot);
      var n = (r.w * r.d > 2) ? 4 : 2;
      for (var i = 0; i < n; i++) {
        var off = (i / n - 0.5) * (r.w > r.d ? r.w : r.d) * 0.8;
        var px2 = r.x + (r.w > r.d ? off : 0), pz2 = r.z + (r.w > r.d ? 0 : off);
        addBox(B.brick, px2, y + r.h + 0.09, pz2, 0.28, 0.18, 0.42, r.rot + i, T.brick);
      }
    });

    // ---------------------------------------------------------- sandbag nests
    W.sandbagNests.forEach(function (sn) {
      var y = W.heightAt(sn.x, sn.z);
      for (var ring = 0; ring < 2; ring++) {
        var rad = 1.5 - ring * 0.42, cnt = Math.round(9 - ring * 2);
        for (var i = 0; i < cnt; i++) {
          var a = (i / cnt) * Math.PI * 2 + sn.rot;
          var bx = sn.x + Math.cos(a) * rad, bz = sn.z + Math.sin(a) * rad;
          if (Math.sin(a) < -0.35) continue;
          addBox(B.sandbag, bx, y + 0.16 + ring * 0.3, bz, 0.56, 0.3, 0.34, a + Math.PI / 2, 0.8);
        }
      }
      W.circles.push({ x: sn.x, z: sn.z, r: 1.15 });
    });

    // ---------------------------------------------------------- tarp camps
    W.tarpCamps.forEach(function (tp) {
      var by = W.heightAt(tp.x, tp.z);
      var ph = 2.5;
      // poles
      [[-tp.w / 2 + .2, -tp.d / 2 + .2], [tp.w / 2 - .2, -tp.d / 2 + .2],
       [-tp.w / 2 + .2, tp.d / 2 - .2], [tp.w / 2 - .2, tp.d / 2 - .2]].forEach(function (p) {
        var r = rot2(p[0], p[1], tp.rot);
        addBox(B.wood, tp.x + r[0], by + ph / 2, tp.z + r[1], 0.13, ph, 0.13, tp.rot, 1.0);
      });
      // canopy: sagging grid
      var SEG = 6, pts = [];
      for (var i = 0; i <= SEG; i++) {
        for (var j = 0; j <= SEG; j++) {
          var u = i / SEG, v = j / SEG;
          var lx = (u - 0.5) * (tp.w + 0.7), lz = (v - 0.5) * (tp.d + 0.7);
          var sag = Math.sin(Math.PI * u) * Math.sin(Math.PI * v) * 0.42;
          var ly = ph + 0.12 - sag;
          var r = rot2(lx, lz, tp.rot);
          pts.push([tp.x + r[0], by + ly, tp.z + r[1]]);
        }
      }
      var row = SEG + 1;
      for (var i2 = 0; i2 < SEG; i2++) {
        for (var j2 = 0; j2 < SEG; j2++) {
          var a = pts[i2 * row + j2], b3 = pts[i2 * row + j2 + 1];
          var c2 = pts[(i2 + 1) * row + j2 + 1], d2 = pts[(i2 + 1) * row + j2];
          var nx = 0, ny = 1, nz = 0;
          B.camo.quad(a, b3, c2, d2, [nx, ny, nz], T.camo);
        }
      }
      // crates under the canopy
      [[-1.1, 0.9], [0.4, -0.7]].forEach(function (p) {
        var r = rot2(p[0], p[1], tp.rot);
        addBox(B.crate, tp.x + r[0], by + 0.58, tp.z + r[1], 1.15, 1.15, 1.15, tp.rot + 0.2, T.crate);
      });
      addCollider(tp.x, tp.z, tp.w * 0.5, tp.d * 0.5, tp.rot);
      shadows.push(addShadow(tp.x, tp.z, tp.w * 1.2, tp.d * 1.2, 1.0));
    });

    // ---------------------------------------------------------- barrels
    W.barrels.forEach(function (b) {
      var y = W.heightAt(b[0], b[1]);
      var g = new THREE.CylinderGeometry(0.31, 0.31, 0.9, 12, 1, false);
      var m = new THREE.Matrix4().makeTranslation(b[0], y + 0.45, b[1]);
      pushSolid('barrel', g, m);
      var g2 = new THREE.CylinderGeometry(0.335, 0.335, 0.07, 12, 1, false);
      pushSolid('barrel', g2, new THREE.Matrix4().makeTranslation(b[0], y + 0.62, b[1]));
      pushSolid('barrel', g2, new THREE.Matrix4().makeTranslation(b[0], y + 0.26, b[1]));
      W.circles.push({ x: b[0], z: b[1], r: 0.45 });
      shadows.push(addShadow(b[0], b[1], 0.9, 0.9, 0.35));
    });

    // ---------------------------------------------------------- trees
    W.trees.forEach(function (t) {
      var y = W.heightAt(t[0], t[1]), s = t[2];
      var trunk = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.1 * s, 6);
      pushSolid('trunk', trunk, new THREE.Matrix4().makeTranslation(t[0], y + 1.05 * s, t[1]));
      for (var k = 0; k < 3; k++) {
        var fg = new THREE.IcosahedronGeometry(1.25 * s * (1 - k * 0.16), 0);
        var mm = new THREE.Matrix4().makeTranslation(
          t[0] + (k - 1) * 0.42 * s, y + (2.3 + k * 0.75) * s, t[1] + (k % 2 ? 0.3 : -0.25) * s);
        mm.multiply(new THREE.Matrix4().makeScale(1, 0.78, 1));
        pushSolid('leaf', fg, mm, k);
      }
      W.circles.push({ x: t[0], z: t[1], r: 0.42 * s });
      shadows.push(addShadow(t[0], t[1], 2.4 * s, 2.4 * s, 0.6));
    });

    // ---------------------------------------------------------- rocks
    W.rocks.forEach(function (r) {
      var y = W.heightAt(r[0], r[1]), s = r[2];
      var g = new THREE.IcosahedronGeometry(s, 0);
      var pos = g.attributes.position;
      for (var i = 0; i < pos.count; i++) {
        var f = 0.72 + 0.5 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1);
        pos.setXYZ(i, pos.getX(i) * f, pos.getY(i) * f * 0.72, pos.getZ(i) * f);
      }
      g.computeVertexNormals();
      pushSolid('rock', g, new THREE.Matrix4().makeTranslation(r[0], y + s * 0.42, r[1]));
      W.circles.push({ x: r[0], z: r[1], r: s * 0.72 });
      shadows.push(addShadow(r[0], r[1], s * 2.2, s * 2.2, 0.5));
    });

    // (perimeter barriers removed: the rim mountains close the map now)

    // ---------------------------------------------------------- materials + meshes
    var texMap = {
      brick: tex.brick, stucco: tex.stucco, metal: tex.metal, wood: tex.wood,
      crate: tex.crate, container: tex.container, camo: tex.camo, concrete: tex.concrete,
      sandbag: tex.sand
    };
    var group = new THREE.Group();
    Object.keys(B).forEach(function (k) {
      var b = B[k];
      if (!b.idx.length) return;
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      g.setIndex(b.idx);
      var mat;
      if (k === 'paint') {
        mat = new THREE.MeshBasicMaterial({ color: 0xe8e4d6, side: THREE.DoubleSide });
      } else if (k === 'glass') {
        mat = new THREE.MeshLambertMaterial({ color: 0x1d2429 });
      } else {
        mat = new THREE.MeshLambertMaterial({ map: texMap[k] });
        if (k === 'camo') { mat.side = THREE.DoubleSide; mat.emissive = new THREE.Color(0x2a2a22); }
        if (k === 'concrete') mat.color.setHex(0x9c988e);
        if (k === 'sandbag') mat.color.setHex(0xd8cdb4);
      }
      var mesh = new THREE.Mesh(g, mat);
      mesh.frustumCulled = false;
      group.add(mesh);
    });

    // solids (vertex-colour, untextured): barrels, trees, rocks
    var colMap = {
      trunk: [0x6b4f34, 0x6b4f34, 0x6b4f34],
      leaf: [0x4a5c2e, 0x56682f, 0x3f5129],
      rock: [0x8b8579, 0x8b8579, 0x8b8579],
      metal: [0x6f6a62, 0x6f6a62, 0x6f6a62],
      barrel: [0x7d5a34, 0x7d5a34, 0x7d5a34]
    };
    var byKind = {};
    solids.forEach(function (s) {
      (byKind[s.kind] = byKind[s.kind] || []).push(s);
    });
    Object.keys(byKind).forEach(function (kind) {
      var list = byKind[kind];
      var geos = [];
      list.forEach(function (s) {
        var g = s.geo.clone();
        g.applyMatrix4(s.m);
        if (!g.attributes.uv) {
          var cnt = g.attributes.position.count;
          g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(cnt * 2), 2));
        }
        geos.push(g);
      });
      var merged = mergeGeos(geos);
      var mat;
      if (kind === 'metal') {
        mat = new THREE.MeshLambertMaterial({ map: tex.metal });
      } else {
        mat = new THREE.MeshLambertMaterial({ vertexColors: true });
        var cols = colMap[kind];
        var arr = new Float32Array(merged.attributes.position.count * 3);
        var c = new THREE.Color(cols[1]);
        for (var i = 0; i < merged.attributes.position.count; i++) {
          arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b;
        }
        merged.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      }
      var m = new THREE.Mesh(merged, mat);
      m.frustumCulled = false;
      group.add(m);
    });

    return group;
  };

  var _shadowTex = null;
  function shadowTexture() {
    if (_shadowTex) return _shadowTex;
    var S = 128;
    var c = document.createElement('canvas'); c.width = c.height = S;
    var g = c.getContext('2d');
    g.clearRect(0, 0, S, S);
    var grd = g.createRadialGradient(S / 2, S / 2, S * 0.10, S / 2, S / 2, S * 0.5);
    grd.addColorStop(0, 'rgba(26,22,16,0.60)');
    grd.addColorStop(0.55, 'rgba(26,22,16,0.32)');
    grd.addColorStop(1, 'rgba(26,22,16,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, S, S);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    _shadowTex = t;
    return t;
  }

  function mergeGeos(geos) {
    var pos = [], nor = [], uv = [], idx = [], off = 0;
    geos.forEach(function (g) {
      var p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv.array;
      for (var i = 0; i < p.length; i++) pos.push(p[i]);
      for (var j = 0; j < n.length; j++) nor.push(n[j]);
      for (var k = 0; k < u.length; k++) uv.push(u[k]);
      var ind = g.index ? g.index.array : null;
      if (ind) { for (var m = 0; m < ind.length; m++) idx.push(ind[m] + off); }
      else { for (var q = 0; q < g.attributes.position.count; q++) idx.push(q + off); }
      off += g.attributes.position.count;
    });
    var out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    out.setIndex(idx);
    return out;
  }
  window.mergeGeos = mergeGeos;
})();

/* ==== player.js ==== */
/* QAFR 100 — first person controller, touch + mouse + keyboard, collision */
(function () {
  'use strict';
  var W = window.WORLD;

  function Player(camera) {
    this.cam = camera;
    this.pos = new THREE.Vector3(-40, 0, -20);
    this.pos.y = W.heightAt(this.pos.x, this.pos.z);
    this.yaw = -0.9; this.pitch = -0.02;
    this.vy = 0; this.onGround = true;
    this.eye = 1.62; this.radius = 0.36;
    this.move = { x: 0, y: 0 };
    this.sprint = false; this.enabled = false;
    this.keys = {};
    this.bob = 0;
    this._bind();
  }

  Player.prototype._bind = function () {
    var self = this;
    window.addEventListener('keydown', function (e) {
      self.keys[e.code] = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') self.sprint = true;
      if (e.code === 'Space' && self.enabled) { self.jump(); e.preventDefault(); }
    });
    window.addEventListener('keyup', function (e) {
      self.keys[e.code] = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') self.sprint = false;
    });

    // mouse look with pointer lock
    var canvas = document.getElementById('c');
    canvas.addEventListener('click', function () {
      if (self.enabled && !self.touchMode && canvas.requestPointerLock) canvas.requestPointerLock();
    });
    document.addEventListener('mousemove', function (e) {
      if (document.pointerLockElement === canvas) {
        self.yaw -= e.movementX * 0.0022;
        self.pitch -= e.movementY * 0.0022;
        self.pitch = Math.max(-1.35, Math.min(1.35, self.pitch));
      }
    });

    // ---- touch: joystick
    var stick = document.getElementById('stick');
    var knob = document.getElementById('knob');
    var stickId = null, sc = { x: 0, y: 0 }, srad = 62;
    function stickStart(e) {
      var r = stick.getBoundingClientRect();
      sc.x = r.left + r.width / 2; sc.y = r.top + r.height / 2;
      stickId = e.pointerId; stick.setPointerCapture(e.pointerId); self.touchMode = true;
      stickMove(e); e.preventDefault();
    }
    function stickMove(e) {
      if (stickId !== e.pointerId) return;
      var dx = e.clientX - sc.x, dy = e.clientY - sc.y;
      var d = Math.hypot(dx, dy), m = Math.min(1, d / srad);
      if (d > 0.001) { dx = dx / d * m; dy = dy / d * m; } else { dx = dy = 0; }
      self.move.x = dx; self.move.y = dy;
      knob.style.transform = 'translate(' + (dx * srad * 0.62) + 'px,' + (dy * srad * 0.62) + 'px)';
      e.preventDefault();
    }
    function stickEnd(e) {
      if (stickId !== e.pointerId) return;
      stickId = null; self.move.x = self.move.y = 0;
      knob.style.transform = 'translate(0,0)';
    }
    stick.addEventListener('pointerdown', stickStart);
    stick.addEventListener('pointermove', stickMove);
    stick.addEventListener('pointerup', stickEnd);
    stick.addEventListener('pointercancel', stickEnd);

    // ---- touch: look pad
    var pad = document.getElementById('lookpad');
    var lookId = null, last = { x: 0, y: 0 };
    pad.addEventListener('pointerdown', function (e) {
      lookId = e.pointerId; last.x = e.clientX; last.y = e.clientY;
      pad.setPointerCapture(e.pointerId); self.touchMode = true; e.preventDefault();
    });
    pad.addEventListener('pointermove', function (e) {
      if (lookId !== e.pointerId) return;
      var dx = e.clientX - last.x, dy = e.clientY - last.y;
      last.x = e.clientX; last.y = e.clientY;
      self.yaw -= dx * 0.0055;
      self.pitch -= dy * 0.0055;
      self.pitch = Math.max(-1.35, Math.min(1.35, self.pitch));
      e.preventDefault();
    });
    function lookEnd(e) { if (lookId === e.pointerId) lookId = null; }
    pad.addEventListener('pointerup', lookEnd);
    pad.addEventListener('pointercancel', lookEnd);

    // ---- buttons
    var bj = document.getElementById('bJump');
    bj.addEventListener('pointerdown', function (e) { e.preventDefault(); self.jump(); });
    var br = document.getElementById('bRun');
    br.addEventListener('pointerdown', function (e) {
      e.preventDefault(); self.sprint = !self.sprint;
      br.classList.toggle('on', self.sprint);
    });
  };

  Player.prototype.jump = function () {
    if (this.onGround) { this.vy = 4.6; this.onGround = false; }
  };

  Player.prototype._collide = function () {
    var r = this.radius, p = this.pos;
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < W.colliders.length; i++) {
        var c = W.colliders[i];
        if (p.x > c.x0 - r && p.x < c.x1 + r && p.z > c.z0 - r && p.z < c.z1 + r) {
          var dxl = p.x - (c.x0 - r), dxr = (c.x1 + r) - p.x;
          var dzl = p.z - (c.z0 - r), dzr = (c.z1 + r) - p.z;
          var m = Math.min(dxl, dxr, dzl, dzr);
          if (m === dxl) p.x = c.x0 - r;
          else if (m === dxr) p.x = c.x1 + r;
          else if (m === dzl) p.z = c.z0 - r;
          else p.z = c.z1 + r;
        }
      }
      for (var j = 0; j < W.circles.length; j++) {
        var s = W.circles[j];
        var dx = p.x - s.x, dz = p.z - s.z;
        var d = Math.hypot(dx, dz), min = s.r + r;
        if (d < min && d > 0.0001) {
          p.x = s.x + dx / d * min;
          p.z = s.z + dz / d * min;
        }
      }
    }
    var lim = W.HALF - 1.6;
    p.x = Math.max(-lim, Math.min(lim, p.x));
    p.z = Math.max(-lim, Math.min(lim, p.z));
  };

  Player.prototype.update = function (dt) {
    if (!this.enabled) return;
    var mx = this.move.x, mz = this.move.y;
    if (this.keys['KeyW'] || this.keys['ArrowUp']) mz -= 1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) mz += 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) mx -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) mx += 1;
    var len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; }

    var speed = this.sprint ? 5.9 : 3.1;
    var sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    // forward is -Z in camera space
    var wx = mx * cy + mz * sy;
    var wz = -mx * sy + mz * cy;
    this.pos.x += wx * speed * dt;
    this.pos.z += wz * speed * dt;

    // gravity
    this.vy -= 16 * dt;
    this.pos.y += this.vy * dt;
    this._collide();
    var g = W.heightAt(this.pos.x, this.pos.z);
    if (this.pos.y <= g) { this.pos.y = g; this.vy = 0; this.onGround = true; }
    else if (this.pos.y > g + 0.05) this.onGround = false;

    // head bob
    var moving = (Math.abs(mx) + Math.abs(mz)) > 0.05 && this.onGround;
    this.bob += dt * (this.sprint ? 13 : 8.5) * (moving ? 1 : 0);
    var bobY = moving ? Math.sin(this.bob) * 0.035 : 0;

    this.cam.position.set(this.pos.x, this.pos.y + this.eye + bobY, this.pos.z);
    this.cam.rotation.set(0, 0, 0);
    this.cam.rotateY(this.yaw);
    this.cam.rotateX(this.pitch);
    this.cam.rotateZ(moving ? Math.sin(this.bob * 0.5) * 0.006 : 0);
  };

  window.Player = Player;
})();

/* ==== hud.js ==== */
/* QAFR 100 — HUD: compass, minimap, coordinates, fps, info panel */
(function () {
  'use strict';
  var W = window.WORLD;

  function HUD(maskCanvas) {
    this.mask = maskCanvas;
    this.el = document.getElementById('hud');
    this.strip = document.getElementById('cstrip');
    this.coords = document.getElementById('coords');
    this.fpsEl = document.getElementById('fps');
    this.mm = document.getElementById('minimap');
    this.mmCtx = this.mm.getContext('2d');
    this.frames = 0; this.acc = 0; this.fps = 0; this.lastMap = 0;
    this._buildCompass();
    this._buildBaseMap();
  }

  HUD.prototype._buildCompass = function () {
    var labels = [];
    var names = { 0: 'ش', 45: 'ش.شرق', 90: 'شرق', 135: 'ج.شرق', 180: 'ج', 225: 'ج.غرب', 270: 'غرب', 315: 'ش.غرب' };
    for (var rep = -1; rep <= 1; rep++) {
      for (var a = 0; a < 360; a += 15) {
        var txt = names[a] ? names[a] : String(a);
        labels.push('<i class="' + (names[a] ? 'card' : '') + '">' + txt + '</i>');
      }
    }
    this.strip.innerHTML = labels.join('');
    this.strip.style.width = (40 * 72) + 'px';
    this.strip.style.left = (-40 * 24) + 'px';
  };

  HUD.prototype._buildBaseMap = function () {
    // pre-render the surface mask once, then blit + overlay props each frame
    var S = 208;
    var c = document.createElement('canvas'); c.width = c.height = S;
    var g = c.getContext('2d');
    g.drawImage(this.mask, 0, 0, S, S);
    var d = g.getImageData(0, 0, S, S), p = d.data;
    var k = S / W.SIZE;
    for (var i = 0; i < S * S; i++) {
      var o = i * 4;
      var r = p[o], gg = p[o + 1], b = p[o + 2], a = p[o + 3];
      // grass / sand / asphalt / cobble to map colours
      var tot = r + gg + b + a + 1;
      var cr = (108 * r + 196 * gg + 92 * b + 138 * a) / tot;
      var cg = (112 * r + 168 * gg + 90 * b + 132 * a) / tot;
      var cb = (74 * r + 122 * gg + 86 * b + 120 * a) / tot;
      p[o] = cr; p[o + 1] = cg; p[o + 2] = cb; p[o + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    // props overlay
    g.fillStyle = 'rgba(232,226,208,0.85)';
    W.buildings.forEach(function (b) {
      g.fillRect((b.x + W.HALF) * k - b.w * k / 2, (b.z + W.HALF) * k - b.d * k / 2, b.w * k, b.d * k);
    });
    g.fillStyle = 'rgba(70,110,140,0.9)';
    W.containers.forEach(function (c2) {
      g.fillRect((c2.x + W.HALF) * k - 3, (c2.z + W.HALF) * k - 2, 6, 4);
    });
    g.strokeStyle = 'rgba(90,120,70,0.9)';
    g.lineWidth = 1;
    W.trees.forEach(function (t) {
      g.beginPath(); g.arc((t[0] + W.HALF) * k, (t[1] + W.HALF) * k, 2.2, 0, 6.2832); g.stroke();
    });
    this.baseMap = c;
  };

  HUD.prototype.show = function (on) { this.el.classList.toggle('on', on); };

  HUD.prototype.tick = function (dt, player) {
    this.frames++; this.acc += dt;
    if (this.acc > 0.5) {
      this.fps = Math.round(this.frames / this.acc);
      this.frames = 0; this.acc = 0;
      this.fpsEl.textContent = this.fps + ' FPS';
    }
    // compass
    var deg = ((-player.yaw * 180 / Math.PI) % 360 + 360) % 360;
    this.strip.style.transform = 'translateX(' + (-deg * (40 / 15)) + 'px)';
    // coordinates
    var x = player.pos.x, z = player.pos.z;
    this.coords.textContent = 'X ' + x.toFixed(0) + '  Z ' + z.toFixed(0) + '  (' + (x + 50).toFixed(0) + ',' + (z + 50).toFixed(0) + ')';
    // minimap
    if (performance.now() - this.lastMap > 90) {
      this.lastMap = performance.now();
      var S = 208, k = S / W.SIZE;
      var g = this.mmCtx;
      g.clearRect(0, 0, S, S);
      g.drawImage(this.baseMap, 0, 0);
      var px = (x + W.HALF) * k, pz = (z + W.HALF) * k;
      g.save();
      g.translate(px, pz);
      g.rotate(-player.yaw);
      g.fillStyle = '#c8352a';
      g.beginPath(); g.moveTo(0, -6); g.lineTo(4.5, 5); g.lineTo(0, 2.5); g.lineTo(-4.5, 5); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(200,53,42,0.55)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -14); g.stroke();
      g.restore();
    }
  };

  window.HUD = HUD;
})();

/* ==== main.js ==== */
/* QAFR 100 — boot, renderer, sky, loop, debug cameras */
(function () {
  'use strict';
  var W = window.WORLD;
  var params = new URLSearchParams(location.search);

  var renderer, scene, camera, player, hud, clock, maskTex;
  var TEX = {};
  var started = false;
  var lowFrames = 0, quality = 1.3;

  var FILES = {
    grass: 'terrain_grass_dirt.jpg',
    sand: 'terrain_sand_soil.jpg',
    asphalt: 'terrain_asphalt.jpg',
    cobble: 'terrain_cobblestone.jpg',
    brick: 'wall_aged_brick.jpg',
    stucco: 'wall_stucco.jpg',
    metal: 'roof_corrugated.jpg',
    wood: 'floor_wood_plank.jpg',
    crate: 'prop_wood_crate.jpg',
    container: 'prop_container.jpg',
    camo: 'prop_camo.jpg',
    concrete: 'surface_reinforced_concrete.jpg',
    rock: 'rock_gray.jpg'
  };

  function init() {
    var canvas = document.getElementById('c');
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, powerPreference: 'high-performance' });
    quality = Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.setPixelRatio(quality);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xc3c8c4, 85, 210);
    camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.1, 400);
    camera.position.set(-40, 2, -20);

    var hemi = new THREE.HemisphereLight(0xdce8f4, 0x7a7059, 0.95);
    scene.add(new THREE.AmbientLight(0xfff2e0, 0.22));
    scene.add(hemi);
    var sun = new THREE.DirectionalLight(0xfff0d2, 1.1);
    sun.position.set(42, 78, 46);
    scene.add(sun);
    scene.add(buildSky());

    window.addEventListener('resize', onResize);
    loadTextures(function () { boot(); });
  }

  function buildSky() {
    var geo = new THREE.SphereGeometry(300, 16, 10);
    var mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTop: { value: new THREE.Color(0x8fb0d0) }, uMid: { value: new THREE.Color(0xd9dcd6) }, uBot: { value: new THREE.Color(0xd8cdb4) } },
      vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: [
        'uniform vec3 uTop,uMid,uBot; varying float vY;',
        'void main(){',
        '  float h = clamp(vY*1.35+0.08, -1.0, 1.0);',
        '  vec3 c = h > 0.0 ? mix(uMid, uTop, pow(h,0.75)) : mix(uMid, uBot, pow(-h,0.6));',
        '  gl_FragColor = vec4(c,1.0);',
        '}'
      ].join('\n')
    });
    var m = new THREE.Mesh(geo, mat);
    m.frustumCulled = false;
    return m;
  }

  function loadTextures(done) {
    var loader = new THREE.TextureLoader();
    var keys = Object.keys(FILES), n = 0;
    var bar = document.getElementById('pbar'), txt = document.getElementById('ptxt');
    keys.forEach(function (k) {
      loader.load(FILES[k], function (t) {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        t.generateMipmaps = true;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        TEX[k] = t;
        n++;
        bar.style.width = Math.round(n / keys.length * 100) + '%';
        txt.textContent = 'بتحميل الخامات… ' + n + '/' + keys.length;
        if (n === keys.length) setTimeout(done, 120);
      }, undefined, function () {
        n++;
        if (n === keys.length) setTimeout(done, 120);
      });
    });
  }

  function boot() {
    var masks = W.makeMasks();
    maskTex = new THREE.CanvasTexture(masks.mask);
    var aoTex = new THREE.CanvasTexture(masks.ao);
    aoTex.flipY = false;
    aoTex.minFilter = THREE.LinearFilter;
    aoTex.magFilter = THREE.LinearFilter;
    aoTex.colorSpace = THREE.NoColorSpace;
    maskTex.wrapS = maskTex.wrapT = THREE.ClampToEdgeWrapping;
    maskTex.minFilter = THREE.LinearFilter;
    maskTex.magFilter = THREE.LinearFilter;
    maskTex.colorSpace = THREE.NoColorSpace;
    maskTex.flipY = false;

    scene.add(W.buildTerrain(maskTex, aoTex, TEX));
    scene.add(W.buildWorld(scene, TEX));

    player = new window.Player(camera);
    hud = new window.HUD(masks.mask);
    clock = new THREE.Clock();

    document.getElementById('loader').classList.add('gone');
    document.getElementById('start').classList.remove('hidden');

    var auto = params.get('auto');
    if (auto === '1' || auto === 'true') { startGame(); }
    else document.getElementById('play').addEventListener('click', startGame);

    document.getElementById('bInfo').addEventListener('pointerdown', function (e) {
      e.preventDefault(); document.getElementById('info').classList.add('on');
    });
    document.getElementById('infoClose').addEventListener('click', function () {
      document.getElementById('info').classList.remove('on');
    });
    document.getElementById('info').addEventListener('click', function (e) {
      if (e.target.id === 'info') this.classList.remove('on');
    });

    if (params.get('cam')) setupDebugCam(params.get('cam'));
    if (params.get('hud') === '0') document.getElementById('hud').style.display = 'none';

    animate();
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    }
  }

  function startGame() {
    started = true;
    document.getElementById('start').classList.add('hidden');
    player.enabled = true;
    hud.show(true);
    var t = params.get('spawn');
    if (t) {
      var p = t.split(',').map(Number);
      if (p.length >= 2) {
        player.pos.x = p[0]; player.pos.z = p[1];
        player.pos.y = W.heightAt(p[0], p[1]);
      }
    }
    if (params.get('yaw')) player.yaw = parseFloat(params.get('yaw'));
  }

  function setupDebugCam(kind) {
    document.getElementById('start').classList.add('hidden');
    document.getElementById('loader').classList.add('gone');
    player.enabled = false;
    var cam = camera;
    var tgt = new THREE.Vector3(0, 0, 0);
    var pos = new THREE.Vector3(0, 60, 0);
    if (kind === 'top') { pos.set(0.1, 150, 0.1); tgt.set(0, 0, 0); cam.fov = 52; }
    else if (kind === 'aerial') { pos.set(-64, 62, -52); tgt.set(2, 4, 4); cam.fov = 58; }
    else if (kind === 'aerial2') { pos.set(58, 56, 52); tgt.set(-4, 4, 6); cam.fov = 58; }
    else if (kind === 'hillside') { pos.set(-34, 0, 26); tgt.set(6, 0, -2); cam.fov = 70; }
    else if (kind === 'plaza') { pos.set(-24, 2.4, -1); tgt.set(-8, 1.6, 12); cam.fov = 74; }
    else if (kind === 'street') { pos.set(-42, 2.2, -22); tgt.set(-10, 1.2, -10); cam.fov = 74; }
    else if (kind === 'containers') { pos.set(-2, 2.6, -9); tgt.set(12, 1.4, 3); cam.fov = 74; }
    else if (kind === 'bunker') { pos.set(12, 3.0, -20); tgt.set(25, 1.4, -12); cam.fov = 74; }
    else if (kind === 'camp') { pos.set(-40, 2.2, 3); tgt.set(-30, 1.6, -5); cam.fov = 74; }
    else if (kind === 'interior') { pos.set(-16, 2.0, 4.2); tgt.set(-16, 1.4, -2); cam.fov = 80; }
    else if (kind === 'warehouse') { pos.set(6, 2.2, 16); tgt.set(18, 1.6, 21); cam.fov = 74; }
    var GROUND = ['plaza', 'street', 'containers', 'bunker', 'camp', 'interior', 'warehouse', 'hillside'];
    if (GROUND.indexOf(kind) >= 0) {
      pos.y = W.heightAt(pos.x, pos.z) + 1.7;
      tgt.y = W.heightAt(tgt.x, tgt.z) + 1.5;
    }
    cam.position.copy(pos);
    cam.lookAt(tgt);
    document.getElementById('hud').classList.remove('on');
    window.__frozen = true;
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  var last = 0, acc = 0, diagTick = 0;
  function animate(now) {
    requestAnimationFrame(animate);
    var dt = Math.min(0.05, clock.getDelta());
    if (player && player.enabled) player.update(dt);
    if (hud && started) hud.tick(dt, player);
    renderer.render(scene, camera);

    // auto quality: drop resolution if the phone is struggling
    acc += dt;
    if (acc > 2.5) {
      var fps = 1 / Math.max(dt, 0.0001);
      if (fps < 26 && quality > 0.85) { quality = Math.max(0.85, quality - 0.25); renderer.setPixelRatio(quality); }
      acc = 0;
    }

    diagTick += dt;
    if (diagTick > 0.5) {
      diagTick = 0;
      var info = renderer.info.render;
      var el = document.getElementById('stDraw');
      if (el) el.textContent = info.calls + ' draw calls';
      var el2 = document.getElementById('stTri');
      if (el2) el2.textContent = (info.triangles / 1000).toFixed(0) + 'k tris';
      window.__stats = { calls: info.calls, tris: info.triangles, fps: Math.round(1 / Math.max(dt, 0.001)) };
    }
  }

  window.addEventListener('load', init);
})();
