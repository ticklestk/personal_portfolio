"use client";

import { useEffect, useRef } from "react";

interface ParticleCanvasProps {
  maxParticles?: number;
  particleSizeMin?: number;
  particleSizeMax?: number;
  speedScale?: number;
}

interface Dims {
  width: number;
  height: number;
  cx: number;
  cy: number;
}

interface WebGLState {
  shaderProgram: WebGLProgram | null;
  attribLocs: { position: number; color: number };
  buffers: { position: WebGLBuffer | null; color: WebGLBuffer | null };
  uniformLocs: { resolution: WebGLUniformLocation | null; tick: WebGLUniformLocation | null };
  data: { triangles: number[]; colors: number[] };
  clear: (() => void) | null;
  draw: (() => void) | null;
}

interface Particle {
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  time: number;
  reset(): void;
  step(): void;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  uniform vec2 u_resolution;
  attribute vec2 a_color;
  varying vec2 v_color;
  void main(){
    gl_Position = vec4( vec2( 1, -1 ) * ( ( a_position / u_resolution ) * 2.0 - 1.0 ), 0, 1 );
    v_color = a_color;
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_color;
  uniform float u_tick;
  float frac = 1.0/6.0;
  void main(){
    float hue = v_color.x + u_tick;
    hue = abs(hue - floor(hue));
    vec4 color = vec4( 0, 0, 0, 1 );
    if( hue < frac ){
      color.r = 1.0; color.g = hue / frac; color.b = 0.0;
    } else if( hue < frac * 2.0 ){
      color.r = 1.0 - ( hue - frac ) / frac; color.g = 1.0; color.b = 0.0;
    } else if( hue < frac * 3.0 ){
      color.r = 0.0; color.g = 1.0; color.b = ( hue - frac * 2.0 ) / frac;
    } else if( hue < frac * 4.0 ){
      color.r = 0.0; color.g = 1.0 - ( hue - frac * 3.0 ) / frac; color.b = 1.0;
    } else if( hue < frac * 5.0 ){
      color.r = ( hue - frac * 4.0 ) / frac; color.g = 0.0; color.b = 1.0;
    } else {
      color.r = 1.0; color.g = 0.0; color.b = 1.0 - ( hue - frac * 5.0 ) / frac;
    }
    color = vec4( color.rgb * v_color.y, 1.0 );
    gl_FragColor = color;
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vs: WebGLShader, fs: WebGLShader): WebGLProgram {
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  return program;
}

function getCircleTriangles(x: number, y: number, r: number): number[] {
  const triangles: number[] = [];
  const inc = (Math.PI * 2) / 6;
  let px = x + r;
  let py = y;
  for (let i = 0; i <= Math.PI * 2 + inc; i += inc) {
    const nx = x + r * Math.cos(i);
    const ny = y + r * Math.sin(i);
    triangles.push(x, y, px, py, nx, ny);
    px = nx;
    py = ny;
  }
  return triangles;
}

function makeParticle(
  dimsRef: { current: Dims },
  stateRef: { current: WebGLState },
  sizeMin: number,
  sizeMax: number,
  speed: number
): Particle {
  const p: Particle = {
    size: 0, x: 0, y: 0, vx: 0, vy: 0, time: 0,
    reset() {
      this.size = sizeMin + (sizeMax - sizeMin) * Math.random();
      this.x = dimsRef.current.cx;
      this.y = dimsRef.current.cy;
      this.vx = (Math.random() - 0.5) * 2 * speed;
      this.vy = -2 - speed * Math.random();
      this.time = 1;
    },
    step() {
      this.x += (this.vx *= 0.995);
      this.y += (this.vy += 0.05);
      this.time *= 0.99;
      const triangles = getCircleTriangles(this.x, this.y, this.size * this.time);
      const hue = this.vy / 10;
      for (let i = 0; i < triangles.length; i += 2) {
        stateRef.current.data.triangles.push(triangles[i], triangles[i + 1]);
        stateRef.current.data.colors.push(hue, this.time);
      }
      if (this.y - this.size > dimsRef.current.height) {
        this.reset();
      }
    },
  };
  p.reset();
  return p;
}

export function ParticleCanvas({
  maxParticles = 1000,
  particleSizeMin = 2,
  particleSizeMax = 5,
  speedScale = 2,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glStateRef = useRef<WebGLState>({
    shaderProgram: null,
    attribLocs: { position: 0, color: 0 },
    buffers: { position: null, color: null },
    uniformLocs: { resolution: null, tick: null },
    data: { triangles: [], colors: [] },
    clear: null,
    draw: null,
  });
  const particlesRef = useRef<Particle[]>([]);
  const tickRef = useRef(0);
  const dimsRef = useRef<Dims>({ width: 0, height: 0, cx: 0, cy: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true });
    if (!gl) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    dimsRef.current = { width: w, height: h, cx: w / 2, cy: h / 2 };

    const program = createProgram(
      gl,
      createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER),
      createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    );
    const state = glStateRef.current;
    state.shaderProgram = program;
    state.attribLocs = {
      position: gl.getAttribLocation(program, "a_position"),
      color: gl.getAttribLocation(program, "a_color"),
    };
    state.buffers = {
      position: gl.createBuffer(),
      color: gl.createBuffer(),
    };
    state.uniformLocs = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      tick: gl.getUniformLocation(program, "u_tick"),
    };

    gl.viewport(0, 0, w, h);
    gl.useProgram(program);
    gl.enableVertexAttribArray(state.attribLocs.position);
    gl.enableVertexAttribArray(state.attribLocs.color);
    gl.bindBuffer(gl.ARRAY_BUFFER, state.buffers.position);
    gl.vertexAttribPointer(state.attribLocs.position, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, state.buffers.color);
    gl.vertexAttribPointer(state.attribLocs.color, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(state.uniformLocs.resolution, w, h);
    gl.clearColor(0, 0, 0, 0);

    state.clear = () => {
      gl.clear(gl.COLOR_BUFFER_BIT);
      state.data.triangles = [];
      state.data.colors = [];
    };
    state.draw = () => {
      gl.bindBuffer(gl.ARRAY_BUFFER, state.buffers.position);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(state.data.triangles), gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.buffers.color);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(state.data.colors), gl.STATIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, state.data.triangles.length / 2);
    };

    const animate = () => {
      state.clear!();
      tickRef.current++;
      if (particlesRef.current.length < maxParticles) {
        particlesRef.current.push(
          makeParticle(dimsRef, glStateRef, particleSizeMin, particleSizeMax, speedScale),
          makeParticle(dimsRef, glStateRef, particleSizeMin, particleSizeMax, speedScale)
        );
      }
      particlesRef.current.sort((a, b) => a.time - b.time);
      particlesRef.current.forEach((p) => p.step());
      gl.uniform1f(state.uniformLocs.tick!, tickRef.current / 100);
      state.draw!();
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    const onMouseMove = (e: MouseEvent) => {
      dimsRef.current.cx = e.clientX;
      dimsRef.current.cy = e.clientY;
    };
    const onResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      canvas.width = nw;
      canvas.height = nh;
      dimsRef.current.width = nw;
      dimsRef.current.height = nh;
      gl.viewport(0, 0, nw, nh);
      gl.uniform2f(state.uniformLocs.resolution!, nw, nh);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [maxParticles, particleSizeMin, particleSizeMax, speedScale]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
