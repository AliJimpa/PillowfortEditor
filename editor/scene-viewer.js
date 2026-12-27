// Self-contained WebGL 3D Scene Viewer (zero external dependencies)
// Unity-style camera navigation:
//   - Right-click + drag: Free-look (FPS yaw/pitch) + WASD/QE fly (Shift = sprint)
//   - Alt + Left-click + drag: Orbit around pivot
//   - Middle-click + drag (or Alt + Middle): Pan camera
//   - Mouse Wheel: Zoom / Dolly
//   - F key: Frame active model / origin

function mat4Identity() {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
  ]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
    out[c * 4 + 0] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = (2 * far * near) * nf;
  return out;
}

function mat4LookAt(eye, target, up) {
  let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz);
  if (len < 1e-6) { xx = 1; xy = 0; xz = 0; } else { xx /= len; xy /= len; xz /= len; }

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  const out = new Float32Array(16);
  out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
  out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
  out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
  out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  out[15] = 1;
  return out;
}

function mat4FromTRS(t, q, s) {
  const x = q[0], y = q[1], z = q[2], w = q[3];
  const x2 = x + x, y2 = y + y, z2 = z + z;
  const xx = x * x2, xy = x * y2, xz = x * z2;
  const yy = y * y2, yz = y * z2, zz = z * z2;
  const wx = w * x2, wy = w * y2, wz = w * z2;
  const sx = s[0], sy = s[1], sz = s[2];
  return new Float32Array([
    (1 - (yy + zz)) * sx, (xy + wz) * sx,       (xz - wy) * sx,       0,
    (xy - wz) * sy,       (1 - (xx + zz)) * sy, (yz + wx) * sy,       0,
    (xz + wy) * sz,       (yz - wx) * sz,       (1 - (xx + yy)) * sz, 0,
    t[0],                 t[1],                 t[2],                 1,
  ]);
}

function eulerDegToQuat(rxDeg, ryDeg, rzDeg) {
  const rx = (Number(rxDeg) || 0) * Math.PI / 360;
  const ry = (Number(ryDeg) || 0) * Math.PI / 360;
  const rz = (Number(rzDeg) || 0) * Math.PI / 360;
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return [
    sx * cy * cz + cx * sy * sz,
    cx * sy * cz - sx * cy * sz,
    cx * cy * sz + sx * sy * cz,
    cx * cy * cz - sx * sy * sz,
  ];
}

function quatToEulerDeg(q) {
  const [x, y, z, w] = q || [0, 0, 0, 1];
  const sinr = 2 * (w * x + y * z);
  const cosr = 1 - 2 * (x * x + y * y);
  const rx = Math.atan2(sinr, cosr);
  const sinp = 2 * (w * y - z * x);
  const ry = Math.abs(sinp) >= 1 ? Math.sign(sinp) * Math.PI / 2 : Math.asin(sinp);
  const siny = 2 * (w * z + x * y);
  const cosy = 1 - 2 * (y * y + z * z);
  const rz = Math.atan2(siny, cosy);
  const d = 180 / Math.PI;
  return { x: +(rx * d).toFixed(2), y: +(ry * d).toFixed(2), z: +(rz * d).toFixed(2) };
}

function mat4FromTransform(transform) {
  const p = transform?.position || { x: 0, y: 0, z: 0 };
  const r = transform?.rotation || { x: 0, y: 0, z: 0 };
  const s = transform?.scale || { x: 1, y: 1, z: 1 };
  const q = eulerDegToQuat(r.x, r.y, r.z);
  return mat4FromTRS([p.x || 0, p.y || 0, p.z || 0], q, [s.x ?? 1, s.y ?? 1, s.z ?? 1]);
}

function mat4Translation(tx, ty, tz) {
  const m = mat4Identity();
  m[12] = tx; m[13] = ty; m[14] = tz;
  return m;
}

function transformPoint(m, x, y, z) {
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12],
    m[1] * x + m[5] * y + m[9] * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
  ];
}

function transformDir(m, x, y, z) {
  const nx = m[0] * x + m[4] * y + m[8] * z;
  const ny = m[1] * x + m[5] * y + m[9] * z;
  const nz = m[2] * x + m[6] * y + m[10] * z;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

// ---------- GLB (glTF 2.0 binary) Parser ----------
function readAccessor(json, binView, accessorIndex) {
  const acc = json.accessors[accessorIndex];
  const bv = json.bufferViews[acc.bufferView];
  const baseOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const compCounts = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
  const nComp = compCounts[acc.type] || 1;
  const count = acc.count;
  const ct = acc.componentType;
  const bytesMap = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
  const bSize = bytesMap[ct];
  const stride = bv.byteStride || (nComp * bSize);
  const out = ct === 5126 ? new Float32Array(count * nComp) : new Uint32Array(count * nComp);

  for (let i = 0; i < count; i++) {
    const off = baseOffset + i * stride;
    for (let k = 0; k < nComp; k++) {
      const p = off + k * bSize;
      if (ct === 5126) out[i * nComp + k] = binView.getFloat32(p, true);
      else if (ct === 5125) out[i * nComp + k] = binView.getUint32(p, true);
      else if (ct === 5123) out[i * nComp + k] = binView.getUint16(p, true);
      else if (ct === 5121) out[i * nComp + k] = binView.getUint8(p);
      else if (ct === 5122) out[i * nComp + k] = binView.getInt16(p, true);
      else if (ct === 5120) out[i * nComp + k] = binView.getInt8(p);
    }
  }
  return out;
}

function computeFlatNormals(positions) {
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 9) {
    const ax = positions[i], ay = positions[i + 1], az = positions[i + 2];
    const bx = positions[i + 3], by = positions[i + 4], bz = positions[i + 5];
    const cx = positions[i + 6], cy = positions[i + 7], cz = positions[i + 8];
    const abx = bx - ax, aby = by - ay, abz = bz - az;
    const acx = cx - ax, acy = cy - ay, acz = cz - az;
    let nx = aby * acz - abz * acy;
    let ny = abz * acx - abx * acz;
    let nz = abx * acy - aby * acx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    for (let k = 0; k < 3; k++) {
      normals[i + k * 3 + 0] = nx;
      normals[i + k * 3 + 1] = ny;
      normals[i + k * 3 + 2] = nz;
    }
  }
  return normals;
}

function decodeDataUri(uri) {
  const comma = uri.indexOf(',');
  const header = uri.slice(0, comma);
  const data = uri.slice(comma + 1);
  if (/;base64/i.test(header)) {
    const bin = atob(data);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  return new TextEncoder().encode(decodeURIComponent(data)).buffer;
}

function resolveRelUrl(baseDir, uri) {
  if (/^(https?:|data:|blob:)/i.test(uri)) return uri;
  const clean = (baseDir ? `${baseDir}/${uri}` : uri).replace(/\\/g, '/');
  const parts = [];
  for (const seg of clean.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return `/api/file/raw?path=${encodeURIComponent(parts.join('/'))}`;
}

function loadImageFromUrl(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function parseGLTFDocument(json, bufferViewsData, baseDir) {
  const imageCache = new Map();
  async function getImage(imgIdx) {
    if (imgIdx === undefined || !json.images?.[imgIdx]) return null;
    if (imageCache.has(imgIdx)) return imageCache.get(imgIdx);
    const imgDef = json.images[imgIdx];
    let img = null;
    if (imgDef.uri) {
      const src = imgDef.uri.startsWith('data:') ? imgDef.uri : resolveRelUrl(baseDir, imgDef.uri);
      img = await loadImageFromUrl(src);
    } else if (imgDef.bufferView !== undefined) {
      const bv = json.bufferViews[imgDef.bufferView];
      const bufView = bufferViewsData[bv.buffer || 0];
      if (bufView) {
        const bytes = new Uint8Array(bufView.buffer, bufView.byteOffset + (bv.byteOffset || 0), bv.byteLength);
        const blob = new Blob([bytes], { type: imgDef.mimeType || 'image/png' });
        const blobUrl = URL.createObjectURL(blob);
        img = await loadImageFromUrl(blobUrl);
        URL.revokeObjectURL(blobUrl);
      }
    }
    imageCache.set(imgIdx, img);
    return img;
  }

  function readAccessorMulti(accessorIndex) {
    const acc = json.accessors[accessorIndex];
    const bv = json.bufferViews[acc.bufferView];
    const bufView = bufferViewsData[bv.buffer || 0];
    if (!bufView) return null;
    const baseOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const compCounts = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
    const nComp = compCounts[acc.type] || 1;
    const count = acc.count;
    const ct = acc.componentType;
    const bytesMap = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
    const bSize = bytesMap[ct];
    const stride = bv.byteStride || (nComp * bSize);
    const out = ct === 5126 ? new Float32Array(count * nComp) : new Uint32Array(count * nComp);

    for (let i = 0; i < count; i++) {
      const off = baseOffset + i * stride;
      for (let k = 0; k < nComp; k++) {
        const p = off + k * bSize;
        if (ct === 5126) out[i * nComp + k] = bufView.getFloat32(p, true);
        else if (ct === 5125) out[i * nComp + k] = bufView.getUint32(p, true);
        else if (ct === 5123) out[i * nComp + k] = bufView.getUint16(p, true);
        else if (ct === 5121) out[i * nComp + k] = bufView.getUint8(p);
        else if (ct === 5122) out[i * nComp + k] = bufView.getInt16(p, true);
        else if (ct === 5120) out[i * nComp + k] = bufView.getInt8(p);
      }
    }
    return out;
  }

  const parts = [];
  const sceneIdx = json.scene ?? 0;
  const scene = json.scenes?.[sceneIdx];
  const rootNodes = scene?.nodes || (json.nodes ? json.nodes.map((_, i) => i) : []);

  async function visitNode(nodeIdx, parentMat) {
    const node = json.nodes?.[nodeIdx];
    if (!node) return;
    let local = mat4Identity();
    if (node.matrix) {
      local = new Float32Array(node.matrix);
    } else if (node.translation || node.rotation || node.scale) {
      local = mat4FromTRS(
        node.translation || [0, 0, 0],
        node.rotation || [0, 0, 0, 1],
        node.scale || [1, 1, 1],
      );
    }
    const world = mat4Multiply(parentMat, local);

    if (node.mesh !== undefined && json.meshes?.[node.mesh]) {
      const mesh = json.meshes[node.mesh];
      for (const prim of mesh.primitives || []) {
        if (prim.mode !== undefined && prim.mode !== 4) continue; // TRIANGLES only
        if (prim.attributes?.POSITION === undefined) continue;

        const rawPos = readAccessorMulti(prim.attributes.POSITION);
        if (!rawPos) continue;
        const rawNorm = prim.attributes.NORMAL !== undefined
          ? readAccessorMulti(prim.attributes.NORMAL)
          : null;
        const rawUv = prim.attributes.TEXCOORD_0 !== undefined
          ? readAccessorMulti(prim.attributes.TEXCOORD_0)
          : null;
        const indices = prim.indices !== undefined
          ? readAccessorMulti(prim.indices)
          : null;

        const triVertCount = indices ? indices.length : (rawPos.length / 3);
        const positions = new Float32Array(triVertCount * 3);
        const normals = rawNorm ? new Float32Array(triVertCount * 3) : null;
        const uvs = rawUv ? new Float32Array(triVertCount * 2) : null;

        for (let i = 0; i < triVertCount; i++) {
          const vi = indices ? indices[i] : i;
          const p = transformPoint(world, rawPos[vi * 3], rawPos[vi * 3 + 1], rawPos[vi * 3 + 2]);
          positions[i * 3] = p[0];
          positions[i * 3 + 1] = p[1];
          positions[i * 3 + 2] = p[2];
          if (rawNorm && normals) {
            const n = transformDir(world, rawNorm[vi * 3], rawNorm[vi * 3 + 1], rawNorm[vi * 3 + 2]);
            normals[i * 3] = n[0];
            normals[i * 3 + 1] = n[1];
            normals[i * 3 + 2] = n[2];
          }
          if (rawUv && uvs) {
            uvs[i * 2] = rawUv[vi * 2] ?? 0;
            uvs[i * 2 + 1] = rawUv[vi * 2 + 1] ?? 0;
          }
        }

        const mat = prim.material !== undefined ? json.materials?.[prim.material] : null;
        const bc = mat?.pbrMetallicRoughness?.baseColorFactor || [0.85, 0.87, 0.9, 1];
        const texIdx = mat?.pbrMetallicRoughness?.baseColorTexture?.index;
        let image = null;
        if (texIdx !== undefined && json.textures?.[texIdx]?.source !== undefined && uvs) {
          image = await getImage(json.textures[texIdx].source);
        }

        parts.push({
          positions,
          normals: normals || computeFlatNormals(positions),
          uvs,
          image,
          color: [bc[0], bc[1], bc[2]],
        });
      }
    }

    for (const childIdx of node.children || []) {
      await visitNode(childIdx, world);
    }
  }

  for (const r of rootNodes) {
    await visitNode(r, mat4Identity());
  }
  const nodes = (json.nodes || []).map((n, index) => ({
    index,
    name: n.name || `Node_${index}`,
    hasMesh: n.mesh !== undefined,
    position: {
      x: +(n.translation?.[0] ?? 0).toFixed(3),
      y: +(n.translation?.[1] ?? 0).toFixed(3),
      z: +(n.translation?.[2] ?? 0).toFixed(3),
    },
    rotation: n.rotation ? quatToEulerDeg(n.rotation) : { x: 0, y: 0, z: 0 },
    scale: {
      x: +(n.scale?.[0] ?? 1).toFixed(3),
      y: +(n.scale?.[1] ?? 1).toFixed(3),
      z: +(n.scale?.[2] ?? 1).toFixed(3),
    },
  }));
  return { parts, nodes };
}

async function parseGLB(arrayBuffer, baseDir) {
  const dv = new DataView(arrayBuffer);
  const magic = dv.getUint32(0, true);
  if (magic !== 0x46546c67) throw new Error('Invalid GLB magic header');
  const totalLen = dv.getUint32(8, true);

  let offset = 12;
  let json = null;
  let binView = null;

  while (offset + 8 <= Math.min(totalLen, arrayBuffer.byteLength)) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    const dataStart = offset + 8;
    if (chunkType === 0x4e4f534a) {
      const text = new TextDecoder().decode(new Uint8Array(arrayBuffer, dataStart, chunkLen));
      json = JSON.parse(text);
    } else if (chunkType === 0x004e4942) {
      binView = new DataView(arrayBuffer, dataStart, chunkLen);
    }
    offset = dataStart + chunkLen;
  }

  if (!json) throw new Error('GLB missing JSON chunk');
  return parseGLTFDocument(json, [binView], baseDir);
}

async function parseGLTF(json, baseDir) {
  const bufferViewsData = [];
  for (const bufDef of json.buffers || []) {
    if (!bufDef.uri) {
      bufferViewsData.push(null);
      continue;
    }
    let ab;
    if (bufDef.uri.startsWith('data:')) {
      ab = decodeDataUri(bufDef.uri);
    } else {
      const res = await fetch(resolveRelUrl(baseDir, bufDef.uri));
      if (!res.ok) throw new Error(`Missing glTF buffer: ${bufDef.uri}`);
      ab = await res.arrayBuffer();
    }
    bufferViewsData.push(new DataView(ab));
  }
  return parseGLTFDocument(json, bufferViewsData, baseDir);
}

// ---------- OBJ Parser ----------
function parseOBJ(text) {
  const verts = [];
  const norms = [];
  const posOut = [];
  const normOut = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts[0] === 'v' && parts.length >= 4) {
      verts.push([parseFloat(parts[1]), parseFloat(parts[2]), parseFloat(parts[3])]);
    } else if (parts[0] === 'vn' && parts.length >= 4) {
      norms.push([parseFloat(parts[1]), parseFloat(parts[2]), parseFloat(parts[3])]);
    } else if (parts[0] === 'f' && parts.length >= 4) {
      const refs = parts.slice(1).map((tok) => {
        const [vi, , ni] = tok.split('/');
        const vIdx = parseInt(vi, 10);
        const nIdx = ni ? parseInt(ni, 10) : 0;
        return {
          v: vIdx < 0 ? verts.length + vIdx : vIdx - 1,
          n: nIdx ? (nIdx < 0 ? norms.length + nIdx : nIdx - 1) : -1,
        };
      });
      for (let i = 1; i + 1 < refs.length; i++) {
        for (const r of [refs[0], refs[i], refs[i + 1]]) {
          const vp = verts[r.v] || [0, 0, 0];
          posOut.push(vp[0], vp[1], vp[2]);
          if (r.n >= 0 && norms[r.n]) {
            const np = norms[r.n];
            normOut.push(np[0], np[1], np[2]);
          }
        }
      }
    }
  }

  const positions = new Float32Array(posOut);
  const normals = normOut.length === posOut.length ? new Float32Array(normOut) : computeFlatNormals(positions);
  return [{ positions, normals, color: [0.76, 0.78, 0.8] }];
}

// ---------- Scene Viewer Class ----------
export class SceneViewer {
  constructor(canvas, gizmoCanvas, hudEl, onStats) {
    this.canvas = canvas;
    this.gizmoCanvas = gizmoCanvas;
    this.gizmoCtx = gizmoCanvas ? gizmoCanvas.getContext('2d') : null;
    this.hudEl = hudEl;
    this.onStats = onStats || (() => {});

    this.gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    this.active = false;
    this.rafId = null;
    this.lastTime = 0;

    // Camera state (Unity-like perspective free-cam + orbit)
    this.yaw = -0.78;
    this.pitch = 0.42;
    this.pivot = [0, 0.8, 0];
    this.distance = 8.5;
    this.camPos = this._computePosFromPivot();
    this.moveSpeed = 6.0;
    this.fov = 52 * (Math.PI / 180);

    // Visual toggles
    this.showGrid = true;
    this.showAxes = true;
    this.shadingMode = 'shaded'; // 'shaded' | 'wire' | 'both'

    // Loaded meshes (GPU buffers)
    this.meshes = []; // { name, path, parts: [{ posBuf, normBuf, wireBuf, count, wireCount, color }], offset, bounds }
    this.selectedMeshPath = null;
    this.totalTriangles = 0;

    // Interaction state
    this.keys = new Set();
    this.dragMode = null; // 'look' | 'orbit' | 'pan'
    this.lastX = 0;
    this.lastY = 0;

    if (this.gl) {
      this._initShaders();
      this._initGrid();
      this._initDefaultCube();
      this._bindEvents();
      this.resize();
      this.renderOnce();
    }
  }

  _computePosFromPivot() {
    const cp = Math.cos(this.pitch);
    return [
      this.pivot[0] + Math.sin(this.yaw) * cp * this.distance,
      this.pivot[1] + Math.sin(this.pitch) * this.distance,
      this.pivot[2] + Math.cos(this.yaw) * cp * this.distance,
    ];
  }

  _getForwardRightUp() {
    // Camera forward vector looking from camPos toward view direction
    const cp = Math.cos(this.pitch);
    const fx = -Math.sin(this.yaw) * cp;
    const fy = -Math.sin(this.pitch);
    const fz = -Math.cos(this.yaw) * cp;
    const fl = Math.hypot(fx, fy, fz) || 1;
    const fwd = [fx / fl, fy / fl, fz / fl];

    // Right = normalize(cross(fwd, worldUp))
    let rx = fwd[1] * 0 - fwd[2] * 1;
    let ry = fwd[2] * 0 - fwd[0] * 0;
    let rz = fwd[0] * 1 - fwd[1] * 0;
    const rl = Math.hypot(rx, ry, rz) || 1;
    const right = [rx / rl, ry / rl, rz / rl];

    // Up = cross(right, fwd)
    const up = [
      right[1] * fwd[2] - right[2] * fwd[1],
      right[2] * fwd[0] - right[0] * fwd[2],
      right[0] * fwd[1] - right[1] * fwd[0],
    ];
    return { fwd, right, up };
  }

  _compileShader(type, src) {
    const gl = this.gl;
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(sh));
    }
    return sh;
  }

  _createProgram(vsSrc, fsSrc) {
    const gl = this.gl;
    const p = gl.createProgram();
    gl.attachShader(p, this._compileShader(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, this._compileShader(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    return p;
  }

  _initShaders() {
    this.lineProg = this._createProgram(
      `attribute vec3 aPos;
       attribute vec3 aCol;
       uniform mat4 uVP;
       varying vec3 vCol;
       void main() {
         vCol = aCol;
         gl_Position = uVP * vec4(aPos, 1.0);
       }`,
      `precision mediump float;
       varying vec3 vCol;
       void main() {
         gl_FragColor = vec4(vCol, 1.0);
       }`,
    );
    this.lineLoc = {
      aPos: this.gl.getAttribLocation(this.lineProg, 'aPos'),
      aCol: this.gl.getAttribLocation(this.lineProg, 'aCol'),
      uVP: this.gl.getUniformLocation(this.lineProg, 'uVP'),
    };

    this.meshProg = this._createProgram(
      `attribute vec3 aPos;
       attribute vec3 aNorm;
       attribute vec2 aUv;
       uniform mat4 uVP;
       uniform mat4 uModel;
       varying vec3 vNorm;
       varying vec2 vUv;
       void main() {
         vNorm = normalize(mat3(uModel) * aNorm);
         vUv = aUv;
         gl_Position = uVP * uModel * vec4(aPos, 1.0);
       }`,
      `precision mediump float;
       varying vec3 vNorm;
       varying vec2 vUv;
       uniform vec3 uColor;
       uniform float uWire;
       uniform float uHasTex;
       uniform sampler2D uTex;
       void main() {
         if (uWire > 0.5) {
           gl_FragColor = vec4(0.18, 0.2, 0.23, 1.0);
           return;
         }
         vec3 base = uColor;
         if (uHasTex > 0.5) {
           base *= texture2D(uTex, vUv).rgb;
         }
         vec3 n = normalize(vNorm);
         vec3 l1 = normalize(vec3(0.55, 0.85, 0.45));
         vec3 l2 = normalize(vec3(-0.6, 0.3, -0.5));
         float diff1 = max(dot(n, l1), 0.0) * 0.72;
         float diff2 = max(dot(n, l2), 0.0) * 0.26;
         float hemi = (n.y * 0.5 + 0.5) * 0.30 + 0.16;
         vec3 col = base * (diff1 + diff2 + hemi);
         gl_FragColor = vec4(col, 1.0);
       }`,
    );
    this.meshLoc = {
      aPos: this.gl.getAttribLocation(this.meshProg, 'aPos'),
      aNorm: this.gl.getAttribLocation(this.meshProg, 'aNorm'),
      aUv: this.gl.getAttribLocation(this.meshProg, 'aUv'),
      uVP: this.gl.getUniformLocation(this.meshProg, 'uVP'),
      uModel: this.gl.getUniformLocation(this.meshProg, 'uModel'),
      uColor: this.gl.getUniformLocation(this.meshProg, 'uColor'),
      uWire: this.gl.getUniformLocation(this.meshProg, 'uWire'),
      uHasTex: this.gl.getUniformLocation(this.meshProg, 'uHasTex'),
      uTex: this.gl.getUniformLocation(this.meshProg, 'uTex'),
    };
    this.fallbackTex = this.gl.createTexture();
    this.gl.bindTexture(this.gl.TEXTURE_2D, this.fallbackTex);
    this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
  }

  _initGrid() {
    const gl = this.gl;
    const verts = [];
    const extent = 40;
    const step = 1;
    for (let i = -extent; i <= extent; i += step) {
      const major = i % 5 === 0;
      const c = major ? 0.30 : 0.21;
      if (i !== 0) {
        verts.push(i, 0, -extent, c, c, c, i, 0, extent, c, c, c);
        verts.push(-extent, 0, i, c, c, c, extent, 0, i, c, c, c);
      } else {
        // Subtle axis gridlines when axes disabled
        verts.push(0, 0, -extent, 0.26, 0.26, 0.26, 0, 0, extent, 0.26, 0.26, 0.26);
        verts.push(-extent, 0, 0, 0.26, 0.26, 0.26, extent, 0, 0, 0.26, 0.26, 0.26);
      }
    }
    this.gridBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    this.gridCount = verts.length / 6;

    // World RGB Axes
    const ax = [
      // X (Red)
      -extent, 0.004, 0, 0.78, 0.22, 0.22, extent, 0.004, 0, 0.78, 0.22, 0.22,
      // Y (Green)
      0, 0, 0, 0.28, 0.78, 0.28, 0, 6, 0, 0.28, 0.78, 0.28,
      // Z (Blue)
      0, 0.004, -extent, 0.25, 0.48, 0.88, 0, 0.004, extent, 0.25, 0.48, 0.88,
    ];
    this.axesBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.axesBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(ax), gl.STATIC_DRAW);
    this.axesCount = ax.length / 6;
  }

  _buildWireIndices(triVertCount) {
    const out = new Uint32Array(triVertCount * 2);
    let p = 0;
    for (let i = 0; i < triVertCount; i += 3) {
      out[p++] = i; out[p++] = i + 1;
      out[p++] = i + 1; out[p++] = i + 2;
      out[p++] = i + 2; out[p++] = i;
    }
    return out;
  }

  _uploadParts(rawParts, name, path, offset = [0, 0, 0]) {
    const gl = this.gl;
    const parts = [];
    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    let tris = 0;

    for (const part of rawParts) {
      const vertCount = part.positions.length / 3;
      if (vertCount === 0) continue;
      tris += Math.floor(vertCount / 3);
      for (let i = 0; i < part.positions.length; i += 3) {
        const x = part.positions[i], y = part.positions[i + 1], z = part.positions[i + 2];
        if (x < min[0]) min[0] = x; if (x > max[0]) max[0] = x;
        if (y < min[1]) min[1] = y; if (y > max[1]) max[1] = y;
        if (z < min[2]) min[2] = z; if (z > max[2]) max[2] = z;
      }

      const posBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, part.positions, gl.STATIC_DRAW);

      const normBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
      gl.bufferData(gl.ARRAY_BUFFER, part.normals, gl.STATIC_DRAW);

      const uvsData = part.uvs && part.uvs.length === vertCount * 2 ? part.uvs : new Float32Array(vertCount * 2);
      const uvBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, uvsData, gl.STATIC_DRAW);

      let tex = null;
      if (part.image) {
        tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, part.image);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      }

      const wirePos = [];
      for (let i = 0; i < part.positions.length; i += 9) {
        const a = [part.positions[i], part.positions[i + 1], part.positions[i + 2]];
        const b = [part.positions[i + 3], part.positions[i + 4], part.positions[i + 5]];
        const c = [part.positions[i + 6], part.positions[i + 7], part.positions[i + 8]];
        wirePos.push(...a, ...b, ...b, ...c, ...c, ...a);
      }
      const wireBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, wireBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(wirePos), gl.STATIC_DRAW);

      parts.push({
        posBuf,
        normBuf,
        uvBuf,
        wireBuf,
        tex,
        count: vertCount,
        wireCount: wirePos.length / 3,
        color: part.color || [0.75, 0.77, 0.8],
      });
    }

    if (!Number.isFinite(min[0])) {
      min = [-0.5, 0, -0.5];
      max = [0.5, 1, 0.5];
    }

    return {
      name,
      path,
      parts,
      nodes: [],
      visible: true,
      offset,
      transform: {
        position: { x: offset[0], y: offset[1], z: offset[2] },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 1, y: 1, z: 1 },
      },
      min,
      max,
      tris,
    };
  }

  _initDefaultCube() {
    // Clean Unity-style reference cube sitting at origin until user loads a project model
    const s = 0.5;
    const h = 1.0;
    const P = [
      // +Z
      -s,0,s, s,0,s, s,h,s, -s,0,s, s,h,s, -s,h,s,
      // -Z
      s,0,-s, -s,0,-s, -s,h,-s, s,0,-s, -s,h,-s, s,h,-s,
      // +X
      s,0,s, s,0,-s, s,h,-s, s,0,s, s,h,-s, s,h,s,
      // -X
      -s,0,-s, -s,0,s, -s,h,s, -s,0,-s, -s,h,s, -s,h,-s,
      // +Y
      -s,h,s, s,h,s, s,h,-s, -s,h,s, s,h,-s, -s,h,-s,
      // -Y
      -s,0,-s, s,0,-s, s,0,s, -s,0,-s, s,0,s, -s,0,s,
    ];
    const positions = new Float32Array(P);
    const normals = computeFlatNormals(positions);
    this.defaultCube = this._uploadParts([{ positions, normals, color: [0.64, 0.67, 0.72] }], 'Reference Cube', '__default__');
  }

  clearModels() {
    const gl = this.gl;
    for (const m of this.meshes) {
      for (const p of m.parts) {
        gl.deleteBuffer(p.posBuf);
        gl.deleteBuffer(p.normBuf);
        if (p.uvBuf) gl.deleteBuffer(p.uvBuf);
        gl.deleteBuffer(p.wireBuf);
        if (p.tex) gl.deleteTexture(p.tex);
      }
    }
    this.meshes = [];
    this.selectedMeshPath = null;
    this.totalTriangles = 0;
    this.onStats({ modelCount: 0, triangles: 0, selected: null });
    this.renderOnce();
  }

  async _fetchRawParts(relPath) {
    const url = `/api/file/raw?path=${encodeURIComponent(relPath)}&t=${Date.now()}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch model: ${relPath}`);
    const ext = relPath.toLowerCase().slice(relPath.lastIndexOf('.'));
    const slashIdx = relPath.lastIndexOf('/');
    const baseDir = slashIdx >= 0 ? relPath.slice(0, slashIdx) : '';
    if (ext === '.glb') {
      const buf = await res.arrayBuffer();
      return parseGLB(buf, baseDir);
    } else if (ext === '.gltf') {
      const json = await res.json();
      return parseGLTF(json, baseDir);
    } else if (ext === '.obj') {
      const txt = await res.text();
      return { parts: parseOBJ(txt), nodes: [] };
    }
    throw new Error(`Unsupported preview format (${ext}). Supports .glb, .gltf, and .obj.`);
  }

  setMeshTransform(relPath, { position, rotation, scale, visible, name } = {}) {
    const m = this.meshes.find((x) => x.path === relPath);
    if (!m) return null;
    if (position) {
      m.transform.position = { x: Number(position.x) || 0, y: Number(position.y) || 0, z: Number(position.z) || 0 };
      m.offset = [m.transform.position.x, m.transform.position.y, m.transform.position.z];
    }
    if (rotation) {
      m.transform.rotation = { x: Number(rotation.x) || 0, y: Number(rotation.y) || 0, z: Number(rotation.z) || 0 };
    }
    if (scale) {
      m.transform.scale = { x: Number(scale.x ?? 1), y: Number(scale.y ?? 1), z: Number(scale.z ?? 1) };
    }
    if (visible !== undefined) m.visible = Boolean(visible);
    if (name !== undefined) m.name = String(name);
    this.renderOnce();
    return m;
  }

  focusModelByPath(relPath) {
    const found = this.meshes.find((m) => m.path === relPath);
    if (!found) return null;
    this.selectedMeshPath = relPath;
    this.frameMesh(found);
    this.onStats({ modelCount: this.meshes.length, triangles: this.totalTriangles, selected: found });
    return found;
  }

  async loadModel(relPath, { append = false, offset = [0, 0, 0], focus = true } = {}) {
    if (!this.gl) throw new Error('WebGL unavailable');
    const fetched = await this._fetchRawParts(relPath);
    if (!append) this.clearModels();
    const name = relPath.split('/').pop();
    const uploaded = this._uploadParts(fetched.parts, name, relPath, offset);
    uploaded.nodes = fetched.nodes || [];
    this.meshes.push(uploaded);
    this.selectedMeshPath = relPath;
    this.totalTriangles = this.meshes.reduce((acc, m) => acc + m.tris, 0);

    if (focus) {
      this.frameMesh(uploaded);
    }
    this.onStats({ modelCount: this.meshes.length, triangles: this.totalTriangles, selected: uploaded });
    this.renderOnce();
    return uploaded;
  }

  async loadAllModels(modelItems, manifest = null) {
    const supported = (modelItems || []).filter((m) => m.ext === '.glb' || m.ext === '.gltf' || m.ext === '.obj');
    this.clearModels();
    if (supported.length === 0) return 0;

    const uploadedList = [];
    for (const item of supported) {
      try {
        const fetched = await this._fetchRawParts(item.path);
        const up = this._uploadParts(fetched.parts, item.name, item.path, [0, 0, 0]);
        up.nodes = fetched.nodes || [];
        uploadedList.push(up);
      } catch (e) {
        console.warn('Skipped model:', item.path, e.message);
      }
    }

    if (uploadedList.length === 0) return 0;

    const cols = Math.ceil(Math.sqrt(uploadedList.length));
    const maxDim = Math.max(
      1.5,
      ...uploadedList.map((m) => Math.max(m.max[0] - m.min[0], m.max[2] - m.min[2])),
    );
    const cell = Math.min(40, Math.max(2.6, maxDim * 1.25 + 1.0));
    const rows = Math.ceil(uploadedList.length / cols);

    for (let i = 0; i < uploadedList.length; i++) {
      const m = uploadedList[i];
      const saved = manifest?.objects?.[m.path];
      if (saved) {
        m.name = saved.name || m.name;
        m.visible = saved.visible !== false;
        m.transform = {
          position: { x: +(saved.position?.x ?? 0), y: +(saved.position?.y ?? 0), z: +(saved.position?.z ?? 0) },
          rotation: { x: +(saved.rotation?.x ?? 0), y: +(saved.rotation?.y ?? 0), z: +(saved.rotation?.z ?? 0) },
          scale: { x: +(saved.scale?.x ?? 1), y: +(saved.scale?.y ?? 1), z: +(saved.scale?.z ?? 1) },
        };
        m.offset = [m.transform.position.x, m.transform.position.y, m.transform.position.z];
      } else {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = (m.min[0] + m.max[0]) * 0.5;
        const cz = (m.min[2] + m.max[2]) * 0.5;
        const ox = +(col - (cols - 1) / 2) * cell - cx;
        const oz = +(row - (rows - 1) / 2) * cell - cz;
        const oy = -m.min[1];
        m.offset = [ox, oy, oz];
        m.transform = {
          position: { x: +ox.toFixed(3), y: +oy.toFixed(3), z: +oz.toFixed(3) },
          rotation: { x: 0, y: 0, z: 0 },
          scale: { x: 1, y: 1, z: 1 },
        };
      }
      this.meshes.push(m);
    }

    this.totalTriangles = this.meshes.reduce((acc, m) => acc + m.tris, 0);
    this.selectedMeshPath = this.meshes[0]?.path || null;
    this.onStats({ modelCount: this.meshes.length, triangles: this.totalTriangles, selected: this.meshes[0] || null });
    this.frameAll();
    return uploadedList.length;
  }

  frameMesh(mesh) {
    if (!mesh) return this.resetCamera();
    const cx = (mesh.min[0] + mesh.max[0]) * 0.5 + mesh.offset[0];
    const cy = (mesh.min[1] + mesh.max[1]) * 0.5 + mesh.offset[1];
    const cz = (mesh.min[2] + mesh.max[2]) * 0.5 + mesh.offset[2];
    const dx = mesh.max[0] - mesh.min[0];
    const dy = mesh.max[1] - mesh.min[1];
    const dz = mesh.max[2] - mesh.min[2];
    const radius = Math.max(0.5, Math.hypot(dx, dy, dz) * 0.5);
    this.pivot = [cx, cy, cz];
    this.distance = Math.max(2.2, radius * 2.5);
    this.camPos = this._computePosFromPivot();
    this.renderOnce();
  }

  frameAll() {
    if (this.meshes.length === 0) return this.resetCamera();
    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    for (const m of this.meshes) {
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k], m.min[k] + m.offset[k]);
        max[k] = Math.max(max[k], m.max[k] + m.offset[k]);
      }
    }
    const cx = (min[0] + max[0]) * 0.5;
    const cy = (min[1] + max[1]) * 0.5;
    const cz = (min[2] + max[2]) * 0.5;
    const radius = Math.max(1.0, Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) * 0.5);
    this.pivot = [cx, cy, cz];
    this.distance = Math.max(3.5, radius * 2.3);
    this.camPos = this._computePosFromPivot();
    this.renderOnce();
  }

  resetCamera() {
    this.yaw = -0.78;
    this.pitch = 0.42;
    this.pivot = [0, 0.8, 0];
    this.distance = 8.5;
    this.camPos = this._computePosFromPivot();
    this.renderOnce();
  }

  setViewAxis(yaw, pitch) {
    this.yaw = yaw;
    this.pitch = pitch;
    this.camPos = this._computePosFromPivot();
    this.renderOnce();
  }

  setActive(isActive) {
    this.active = isActive;
    if (isActive) {
      this.resize();
      this.lastTime = performance.now();
      if (!this.rafId) this._loop();
    } else {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.keys.clear();
      this.dragMode = null;
    }
  }

  resize() {
    if (!this.canvas || !this.gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
  }

  _bindEvents() {
    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());

    c.addEventListener('mousedown', (e) => {
      c.focus();
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      if (e.button === 2) {
        this.dragMode = 'look';
      } else if (e.button === 1) {
        this.dragMode = 'pan';
        e.preventDefault();
      } else if (e.button === 0 && e.altKey) {
        this.dragMode = 'orbit';
      } else if (e.button === 0) {
        // Default left-drag orbits smoothly so trackpad users can also move easily
        this.dragMode = 'orbit';
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.dragMode || !this.active) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;

      if (this.dragMode === 'look') {
        const sens = 0.0045;
        this.yaw -= dx * sens;
        this.pitch = Math.max(-1.52, Math.min(1.52, this.pitch + dy * sens));
        const { fwd } = this._getForwardRightUp();
        this.pivot = [
          this.camPos[0] + fwd[0] * this.distance,
          this.camPos[1] + fwd[1] * this.distance,
          this.camPos[2] + fwd[2] * this.distance,
        ];
      } else if (this.dragMode === 'orbit') {
        const sens = 0.006;
        this.yaw -= dx * sens;
        this.pitch = Math.max(-1.48, Math.min(1.48, this.pitch + dy * sens));
        this.camPos = this._computePosFromPivot();
      } else if (this.dragMode === 'pan') {
        const panScale = this.distance * 0.0018;
        const { right, up } = this._getForwardRightUp();
        this.pivot[0] += (-right[0] * dx + up[0] * dy) * panScale;
        this.pivot[1] += (-right[1] * dx + up[1] * dy) * panScale;
        this.pivot[2] += (-right[2] * dx + up[2] * dy) * panScale;
        this.camPos = this._computePosFromPivot();
      }
    });

    window.addEventListener('mouseup', () => {
      this.dragMode = null;
    });

    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.12 : 0.89;
      this.distance = Math.max(0.4, Math.min(160, this.distance * factor));
      this.camPos = this._computePosFromPivot();
    }, { passive: false });

    c.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      this.keys.add(k);
      if (k === 'f') {
        const sel = this.meshes.find((m) => m.path === this.selectedMeshPath);
        if (sel) this.frameMesh(sel);
        else this.frameAll();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key.toLowerCase());
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.dragMode = null;
    });

    if (this.gizmoCanvas) {
      this.gizmoCanvas.addEventListener('click', (e) => {
        const rect = this.gizmoCanvas.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;
        const axes = [
          { x: 1, y: 0, z: 0, yaw: Math.PI / 2, pitch: 0 },
          { x: -1, y: 0, z: 0, yaw: -Math.PI / 2, pitch: 0 },
          { x: 0, y: 1, z: 0, yaw: 0, pitch: 1.48 },
          { x: 0, y: 0, z: 1, yaw: 0, pitch: 0 },
          { x: 0, y: 0, z: -1, yaw: Math.PI, pitch: 0 },
        ];
        const { fwd, right, up } = this._getForwardRightUp();
        let best = null;
        let bestDist = 14;
        for (const a of axes) {
          const px = (a.x * right[0] + a.y * right[1] + a.z * right[2]) * 28;
          const py = -(a.x * up[0] + a.y * up[1] + a.z * up[2]) * 28;
          const d = Math.hypot(mx - px, my - py);
          if (d < bestDist) {
            bestDist = d;
            best = a;
          }
        }
        if (best) this.setViewAxis(best.yaw, best.pitch);
        else this.resetCamera();
      });
    }
  }

  _updateMovement(dt) {
    if (this.keys.size === 0) return;
    const isInputFocused = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if (isInputFocused) return;

    const { fwd, right } = this._getForwardRightUp();
    const sprint = this.keys.has('shift') ? 2.6 : 1.0;
    const speed = this.moveSpeed * sprint * dt;

    let mx = 0, my = 0, mz = 0;
    if (this.keys.has('w') || this.keys.has('arrowup')) { mx += fwd[0]; my += fwd[1]; mz += fwd[2]; }
    if (this.keys.has('s') || this.keys.has('arrowdown')) { mx -= fwd[0]; my -= fwd[1]; mz -= fwd[2]; }
    if (this.keys.has('d') || this.keys.has('arrowright')) { mx += right[0]; my += right[1]; mz += right[2]; }
    if (this.keys.has('a') || this.keys.has('arrowleft')) { mx -= right[0]; my -= right[1]; mz -= right[2]; }
    if (this.keys.has('e') || this.keys.has(' ')) { my += 1; }
    if (this.keys.has('q')) { my -= 1; }

    const len = Math.hypot(mx, my, mz);
    if (len > 0) {
      this.camPos[0] += (mx / len) * speed;
      this.camPos[1] += (my / len) * speed;
      this.camPos[2] += (mz / len) * speed;
      this.pivot[0] = this.camPos[0] + fwd[0] * this.distance;
      this.pivot[1] = this.camPos[1] + fwd[1] * this.distance;
      this.pivot[2] = this.camPos[2] + fwd[2] * this.distance;
    }
  }

  _loop() {
    if (!this.active) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this._updateMovement(dt);
    this.resize();
    this.renderOnce();
    this.rafId = requestAnimationFrame(() => this._loop());
  }

  renderOnce() {
    const gl = this.gl;
    if (!gl) return;

    // Classic Unity dark scene viewport clear color
    gl.clearColor(0.165, 0.165, 0.165, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);

    const aspect = this.canvas.width / Math.max(1, this.canvas.height);
    const proj = mat4Perspective(this.fov, aspect, 0.1, 2000);
    const { fwd, right, up } = this._getForwardRightUp();
    const target = [this.camPos[0] + fwd[0], this.camPos[1] + fwd[1], this.camPos[2] + fwd[2]];
    const view = mat4LookAt(this.camPos, target, [0, 1, 0]);
    const vp = mat4Multiply(proj, view);

    // Draw grid & axes
    gl.useProgram(this.lineProg);
    gl.uniformMatrix4fv(this.lineLoc.uVP, false, vp);
    gl.enableVertexAttribArray(this.lineLoc.aPos);
    gl.enableVertexAttribArray(this.lineLoc.aCol);

    const drawLines = (buf, count) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(this.lineLoc.aPos, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(this.lineLoc.aCol, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.LINES, 0, count);
    };
    if (this.showGrid) drawLines(this.gridBuf, this.gridCount);
    if (this.showAxes) drawLines(this.axesBuf, this.axesCount);

    // Draw meshes (or default reference cube when empty)
    const list = this.meshes.length > 0 ? this.meshes : [this.defaultCube];
    gl.useProgram(this.meshProg);
    gl.uniformMatrix4fv(this.meshLoc.uVP, false, vp);
    gl.enableVertexAttribArray(this.meshLoc.aPos);
    gl.enableVertexAttribArray(this.meshLoc.aNorm);
    gl.enableVertexAttribArray(this.meshLoc.aUv);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(this.meshLoc.uTex, 0);

    for (const mesh of list) {
      if (mesh.visible === false) continue;
      const model = mesh.transform ? mat4FromTransform(mesh.transform) : mat4Translation(mesh.offset[0], mesh.offset[1], mesh.offset[2]);
      gl.uniformMatrix4fv(this.meshLoc.uModel, false, model);

      for (const p of mesh.parts) {
        if (this.shadingMode === 'shaded' || this.shadingMode === 'both') {
          gl.uniform1f(this.meshLoc.uWire, 0.0);
          gl.uniform3f(this.meshLoc.uColor, p.color[0], p.color[1], p.color[2]);
          gl.uniform1f(this.meshLoc.uHasTex, p.tex ? 1.0 : 0.0);
          gl.bindTexture(gl.TEXTURE_2D, p.tex || this.fallbackTex);
          gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuf);
          gl.vertexAttribPointer(this.meshLoc.aPos, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuf);
          gl.vertexAttribPointer(this.meshLoc.aNorm, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, p.uvBuf);
          gl.vertexAttribPointer(this.meshLoc.aUv, 2, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.TRIANGLES, 0, p.count);
        }

        if (this.shadingMode === 'wire' || this.shadingMode === 'both') {
          gl.uniform1f(this.meshLoc.uWire, 1.0);
          gl.uniform1f(this.meshLoc.uHasTex, 0.0);
          gl.bindBuffer(gl.ARRAY_BUFFER, p.wireBuf);
          gl.vertexAttribPointer(this.meshLoc.aPos, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, p.wireBuf);
          gl.vertexAttribPointer(this.meshLoc.aNorm, 3, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.LINES, 0, p.wireCount);
        }
      }
    }

    // Draw Unity-style selection wireframe box around active model
    const selMesh = this.meshes.find((m) => m.path === this.selectedMeshPath && m.visible !== false);
    if (selMesh) {
      const model = selMesh.transform ? mat4FromTransform(selMesh.transform) : mat4Translation(selMesh.offset[0], selMesh.offset[1], selMesh.offset[2]);
      const [x0, y0, z0] = selMesh.min;
      const [x1, y1, z1] = selMesh.max;
      const c = [0.95, 0.62, 0.18];
      const corners = [
        [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
        [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
      ].map((pt) => transformPoint(model, pt[0], pt[1], pt[2]));
      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7],
      ];
      const lineVerts = [];
      for (const [a, b] of edges) {
        lineVerts.push(corners[a][0], corners[a][1], corners[a][2], c[0], c[1], c[2]);
        lineVerts.push(corners[b][0], corners[b][1], corners[b][2], c[0], c[1], c[2]);
      }
      if (!this.selBoxBuf) this.selBoxBuf = gl.createBuffer();
      gl.useProgram(this.lineProg);
      gl.uniformMatrix4fv(this.lineLoc.uVP, false, vp);
      gl.enableVertexAttribArray(this.lineLoc.aPos);
      gl.enableVertexAttribArray(this.lineLoc.aCol);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.selBoxBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(lineVerts), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(this.lineLoc.aPos, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(this.lineLoc.aCol, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.LINES, 0, edges.length * 2);
    }

    // Draw Unity-style orientation gizmo
    this._drawGizmo(right, up, fwd);

    // Update HUD readout
    if (this.hudEl) {
      const yawDeg = (((-this.yaw * 180) / Math.PI) % 360 + 360) % 360;
      const pitchDeg = (-this.pitch * 180) / Math.PI;
      this.hudEl.textContent =
        `POS  X:${this.camPos[0].toFixed(2)}  Y:${this.camPos[1].toFixed(2)}  Z:${this.camPos[2].toFixed(2)}\n` +
        `ROT  Yaw:${yawDeg.toFixed(0)}°  Pitch:${pitchDeg.toFixed(0)}°  Dist:${this.distance.toFixed(1)}\n` +
        `MESH ${this.meshes.length} loaded  (${this.totalTriangles.toLocaleString()} tris)`;
    }
  }

  _drawGizmo(right, up, fwd) {
    const ctx = this.gizmoCtx;
    if (!ctx) return;
    const w = this.gizmoCanvas.width;
    const h = this.gizmoCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const r = 28;

    const axes = [
      { label: 'X', x: 1, y: 0, z: 0, col: '#e04f4f' },
      { label: 'Y', x: 0, y: 1, z: 0, col: '#5dc95e' },
      { label: 'Z', x: 0, y: 0, z: 1, col: '#4f8ee8' },
      { label: '', x: -1, y: 0, z: 0, col: '#666' },
      { label: '', x: 0, y: -1, z: 0, col: '#666' },
      { label: '', x: 0, y: 0, z: -1, col: '#666' },
    ];

    const proj = axes.map((a) => ({
      ...a,
      sx: cx + (a.x * right[0] + a.y * right[1] + a.z * right[2]) * r,
      sy: cy - (a.x * up[0] + a.y * up[1] + a.z * up[2]) * r,
      depth: -(a.x * fwd[0] + a.y * fwd[1] + a.z * fwd[2]),
    }));

    proj.sort((a, b) => a.depth - b.depth);

    for (const p of proj) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.sx, p.sy);
      ctx.strokeStyle = p.col;
      ctx.lineWidth = p.label ? 2.2 : 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(p.sx, p.sy, p.label ? 7 : 4, 0, Math.PI * 2);
      ctx.fillStyle = p.col;
      ctx.fill();

      if (p.label) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.label, p.sx, p.sy + 0.5);
      }
    }

    // Center cube
    ctx.fillStyle = '#b0b0b0';
    ctx.fillRect(cx - 5, cy - 5, 10, 10);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - 5, cy - 5, 10, 10);
  }
}
