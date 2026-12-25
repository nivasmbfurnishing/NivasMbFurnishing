import { landscape, portrait, type Rect, type Room } from "./rooms";

// Project each surface from the reference camera into the moving camera.
// The final division in the fragment shader preserves the reference UVs
// on receding surfaces, particularly the rug and foot of the bed.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
uniform vec2 viewport, origin, axis;
uniform float scale, dolly;
out vec3 projected;
void main() {
  float z = position.z;
  float distance = z - dolly;
  vec2 pixel = (origin + axis * scale) * distance
    + (position.xy - axis) * scale * z * (1. - dolly);
  gl_Position = vec4((2. * pixel / viewport - distance) * vec2(1., -1.), 0., distance);
  projected = vec3(uv * z, z);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D plate;
uniform float glass;
in vec3 projected;
out vec4 color;
void main() {
  vec2 uv = projected.xy / projected.z;
  color = texture(plate, uv);
  // Faint window reflection on the glass attenuates as the rim leaves view.
  float glint = 1. - smoothstep(.0, .21, abs(uv.x + .28 * uv.y - .37 - .1 * glass));
  color.rgb += vec3(1., .91, .79) * glass * (.016 + .036 * glint) * color.a;
}`;

type Surface = { texture: WebGLTexture; buffer: WebGLBuffer; count: number };
type View = { x: number; y: number; scale: number };

function programFor(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    throw new Error("Interior projection unavailable");
  }
  return program;
}

function geometry(room: Room, prop: number) {
  const { width, height, floor, horizon } = room;
  const [bounds, depth] = room.props[prop] ?? [[0, 0, width, height], 1];
  const [left, top, w, h] = bounds;
  const vertices: number[] = [];
  function row(y: number, z: number) {
    const v = (y - top) / h;
    vertices.push(left, y, z, 0, v, left + w, y, z, 1, v);
  }
  row(top, depth);
  if (prop < 0) {
    row(floor, 1);
    row(height, (floor - horizon) / (height - horizon));
  } else {
    row(top + h, depth);
  }
  return new Float32Array(vertices);
}

function openingView(view: View, [x, y, w, h]: Rect, next: Room): View {
  // The child camera is already live in the opening. No texture swap or
  // mirror flip occurs at the point where the frame clears the viewport.
  const fit = Math.max((w + 2) / next.width, (h + 2) / next.height);
  return {
    x: view.x + (x + (w - fit * next.width) / 2) * view.scale,
    y: view.y + (y + (h - fit * next.height) / 2) * view.scale,
    scale: view.scale * fit,
  };
}

// Blend the rates at the room beats. Interpolate focal length in log space
// so that apparent magnification remains even near the edge of each frame.
function movement(t: number, start: number, end: number) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

export function createRenderer(canvas: HTMLCanvasElement, tall: boolean, signal: AbortSignal) {
  const context = canvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: false, powerPreference: "low-power",
  });
  if (!context) throw new Error("No graphics context");
  const gl = context;

  const program = programFor(gl);
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const viewport = uniform("viewport"), origin = uniform("origin"), axis = uniform("axis");
  const magnification = uniform("scale"), travel = uniform("dolly"), sheen = uniform("glass");
  const rooms = tall ? portrait : landscape;
  const surfaces: Surface[][] = rooms.map(() => []);
  const prefix = "/images/infinite-home/" + (tall ? "tall-" : "wide-");

  async function upload(room: Room, index: number, part: number) {
    const url = prefix + room.name + (part < 0 ? "" : "-" + part) + ".webp";
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error("Missing interior plate");
    const bitmap = await createImageBitmap(await response.blob(), { premultiplyAlpha: "premultiply" });
    try {
      if (signal.aborted) return;
      const texture = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.generateMipmap(gl.TEXTURE_2D);
      const buffer = gl.createBuffer()!;
      const data = geometry(room, part);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      surfaces[index][part + 1] = { texture, buffer, count: data.length / 5 };
    } finally {
      bitmap.close();
    }
  }

  // Limit simultaneous image decoding. The nested poster remains in place
  // until every visible surface has its own texture.
  async function load() {
    for (const [index, room] of rooms.entries()) {
      if (signal.aborted) return;
      await Promise.all(Array.from({ length: room.props.length + 1 }, (_, i) => upload(room, index, i - 1)));
    }
    if (!signal.aborted && gl.getError() !== gl.NO_ERROR) throw new Error("Texture upload failed");
  }

  function draw(progress: number) {
    const width = canvas.width, height = canvas.height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(viewport, width, height);
    const first = rooms[0];
    const size = Math.max(width / first.width, height / first.height);
    let view: View = { x: (width - first.width * size) / 2, y: (height - first.height * size) / 2, scale: size };
    const motions = [
      movement(progress, .068, .392),
      movement(progress, .446, .738),
      movement(progress, .797, .897),
    ];
    const views: View[] = [];
    for (const [i, room] of rooms.entries()) {
      const [x, y, w, h] = room.opening;
      const centreX = x + w / 2, centreY = y + h / 2;
      const t = motions[i];
      const clearance = room.radius ? 1.10 : room.name === "living" ? 1.014 : 1;
      const fit = Math.max(width / w, height / h) * clearance;
      const scale = view.scale * Math.pow(fit / view.scale, t);
      // Pan the optical centre along the same ray that passes through the
      // opening. Linear interpolation in scale keeps the frame edges stable.
      const fraction = (scale - view.scale) / (fit - view.scale);
      const endX = width / 2 - centreX * fit;
      // On a tablet the portrait artwork fills the width first. Give
      // the brass arch some headroom instead of cutting off its crown.
      const centered = height / 2 - centreY * fit;
      const endY = tall && i === 0 ? Math.max(centered, -(y + 30) * fit) : centered;
      views.push({
        x: view.x + (endX - view.x) * fraction,
        y: view.y + (endY - view.y) * fraction,
        scale,
      });
      if (i + 1 < rooms.length) view = openingView(views[i], room.opening, rooms[i + 1]);
    }
    // Back-to-front. The parent wall is opaque everywhere except its exact
    // aperture. Skip it once even its rounded corners are outside the gate.
    for (let i = rooms.length - 1; i >= 0; i--) {
      if (i < rooms.length - 1 && motions[i] === 1) break;
      const [x, y, w, h] = rooms[i].opening;
      const camera = views[i];
      gl.uniform2f(origin, camera.x, camera.y);
      gl.uniform2f(axis, x + w / 2, y + h / 2);
      gl.uniform1f(magnification, camera.scale);
      gl.uniform1f(travel, motions[i] * (i === 2 ? .21 : .35));
      gl.uniform1f(sheen, i === 2 ? 1 - motions[1] : 0);
      for (const { texture, buffer, count } of surfaces[i]) {
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, count);
      }
    }
  }

  signal.addEventListener("abort", () => {
    surfaces.flat().forEach(({ texture, buffer }) => {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
    });
    gl.deleteProgram(program);
    gl.useProgram(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    canvas.width = canvas.height = 1;
  }, { once: true });
  return { load, draw };
}
