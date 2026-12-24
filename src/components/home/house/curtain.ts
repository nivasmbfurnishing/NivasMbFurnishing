import { gsap } from "gsap";

// Each side has its own rail. u runs from the wall to the leading hem,
// v from the rail to the floor. The texture supplies the weave and backlight.
const vertex = `
attribute vec2 uv;
uniform float side, rail, hem, time, aspect;
varying vec2 fabric;
varying float crease, facing, openness;
void main() {
  float u = uv.x, v = uv.y;
  float right = step(0.,side);
  float fall = v * v * (2. - v);
  float travel = mix(rail, hem, fall);
  float t = smoothstep(0., 1., travel - travel*(1.-travel)*(.46*fall + .10*right));
  float load = t * (1.-t);
  float breath = sin(time*1.14 + side*1.7 + v*2.3 + u*3.);
  float wind = fall*(breath + .38*sin(time*1.91 - v*4.1 + u*6.));
  float n = clamp(aspect*6.8, 5., 13.);
  float fold = u*n*6.283 + side*2.2 + .85*sin(u*16. + side) + .48*sin(u*31. + v*2.) + .4*wind;
  float fine = 2.13*fold + v*3. + .4*sin(5.*v + u*23.);
  float depth = sin(fold) + .23*sin(fine) + .065*sin(4.3*fold + v*7.);
  float gather = t*(1. - .15*fall);
  float width = mix(.504, .061 + .006*right + .024*fall, t);
  // Compress the leading pleats before the heavier trailing folds.
  float span = width * (u + .70*load*u*(1.-u));
  span += width * (.34*gather + .10) * depth/(n*6.283);
  span += (wind*.005 + .004*sin(8.*v + side + time*.7))*u*v*(.3 + t + 4.*load);
  span += .038*load*u*sin(3.8*v + side*.32)*v;
  float z = depth*(.008 + .013*gather) + .012*wind;
  float drop = v*(1.008 + fall*(.004*depth - .025*load + .002*wind));
  float x = side*(1.-2.*span);
  gl_Position = vec4(x, 1.-2.*drop, -z, 1.);
  fabric = vec2(.5 + side*.5*(1.-u)*clamp(aspect/1.54,.47,1.),v);
  crease = depth;
  facing = cos(fold) + .32*cos(fine);
  openness = t;
}`;

const fragment = `
precision mediump float;
uniform sampler2D silk;
varying vec2 fabric;
varying float crease, facing, openness;
void main() {
  vec3 linen = texture2D(silk, fabric).rgb;
  float light = dot(linen,vec3(.30,.58,.12));
  float trough = max(0.,-crease);
  float diffuse = .985 + .024*facing + openness*(.052*facing - .11*trough);
  vec3 pearl = mix(linen,vec3(light),.32)*diffuse + vec3(.044,.04,.043);
  float density = clamp(.87 + (1.-light)*.24 + .10*openness + .03*trough,0.,1.);
  gl_FragColor = vec4(pearl, density);
}`;

function createMesh(gl: WebGLRenderingContext, image: HTMLImageElement, small: boolean) {
  const program = gl.createProgram()!;
  const positions = gl.createBuffer();
  const indices = gl.createBuffer();
  const texture = gl.createTexture();
  function dispose() {
    gl.deleteBuffer(positions);
    gl.deleteBuffer(indices);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  }
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return;
  }
  gl.useProgram(program);
  const cols = small ? 96 : 192;
  const rows = small ? 32 : 56;
  const grid = [], triangles = [];
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      grid.push(x / cols, y / rows);
      if (x && y) {
        const i = y * (cols + 1) + x;
        triangles.push(i-cols-2, i-1, i, i-cols-2, i, i-cols-1);
      }
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  if (gl.getError() !== gl.NO_ERROR) {
    dispose();
    return;
  }
  const [side, top, bottom, clock, aspect] = ["side","rail","hem","time","aspect"].map(key => gl.getUniformLocation(program, key));
  return {
    dispose,
    draw(rail: number, hem: number, time: number) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(top, rail);
      gl.uniform1f(bottom, hem);
      gl.uniform1f(clock, time);
      gl.uniform1f(aspect, gl.drawingBufferWidth / gl.drawingBufferHeight);
      for (const sign of [-1, 1]) {
        gl.uniform1f(side, sign);
        gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
      }
    },
  };
}

export function curtain(element: HTMLElement) {
  const canvas = element.querySelector("canvas")!;
  const image = new Image();
  let mesh: ReturnType<typeof createMesh>;
  let rail = 0, hem = 0, velocity = 0, time = 0;
  let near = false, visible = true, ticking = false;
  let width = 0, height = 0;
  const modest = navigator.hardwareConcurrency <= 4;
  const resize = new ResizeObserver(([entry]) => {
    const { width: w, height: h } = entry.contentRect;
    const ratio = Math.min(devicePixelRatio, modest ? 1 : w < 760 ? 1.5 : 1.25, Math.sqrt(2250000 / (w*h)));
    width = Math.round(w * ratio);
    height = Math.round(h * ratio);
  });
  resize.observe(element);

  function render(_: number, ms: number) {
    if (!mesh || !width || !height) return;
    if (width !== canvas.width || height !== canvas.height) {
      canvas.width = width;
      canvas.height = height;
    }
    const dt = Math.min(ms * .001, .06);
    // Closed-form critically damped response keeps the hem stable on reversals.
    const rate = 20, decay = Math.exp(-rate*dt);
    const displacement = hem - rail;
    const impulse = velocity + rate*displacement;
    hem = rail + (displacement + impulse*dt)*decay;
    velocity = (velocity - rate*impulse*dt)*decay;
    time += dt;
    mesh.draw(rail, hem, time);
    if (!element.dataset.ready) element.dataset.ready = "true";
  }
  function sync() {
    const run = Boolean(near && visible && mesh && !document.hidden);
    if (ticking === run) return;
    ticking = run;
    if (run) {
      hem = rail;
      velocity = 0;
      gsap.ticker.add(render);
    } else gsap.ticker.remove(render);
  }
  function init() {
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl || gl.isContextLost()) return;
    mesh = createMesh(gl, image, modest || element.clientWidth < 760);
    sync();
  }
  function lost(event: Event) {
    event.preventDefault();
    mesh = undefined;
    delete element.dataset.ready;
    sync();
  }
  const observer = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (near && !image.src) image.src = "/images/house/sheer.webp";
    sync();
  });
  image.onload = init;
  observer.observe(element);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", init);
  document.addEventListener("visibilitychange", sync);
  return {
    update(progress: number, inShot: boolean) {
      rail = progress;
      visible = inShot;
      // The photo panels remain available on devices without WebGL.
      element.style.setProperty("--pull", String(progress*progress*(3-2*progress)));
      sync();
    },
    destroy() {
      image.onload = null;
      observer.disconnect();
      resize.disconnect();
      gsap.ticker.remove(render);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", init);
      mesh?.dispose();
      delete element.dataset.ready;
      element.style.removeProperty("--pull");
    },
  };
}
