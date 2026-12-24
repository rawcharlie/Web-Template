"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface WebglShaderOrbProps {
  color?: string;
  accent?: string;
  speed?: number;
  label?: string;
  className?: string;
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = /^#[0-9a-f]{6}$/i.test(hex) ? hex.slice(1) : "6366f1";
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

export function WebglShaderOrb({
  color = "#6366f1",
  accent = "#22d3ee",
  speed = 1,
  label = "GLSL Fragment Orb",
  className = "",
}: WebglShaderOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<[number, number]>([0.5, 0.5]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const vertSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;
    const fragSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec3 u_c1;
      uniform vec3 u_c2;
      void main() {
        vec2 p = v_uv - 0.5;
        vec2 m = (u_mouse - 0.5) * 0.25;
        float d = length(p - m);
        float wave = sin(d * 18.0 - u_time * 2.2) * 0.5 + 0.5;
        float ring = smoothstep(0.46, 0.14, d);
        vec3 col = mix(vec3(0.04, 0.06, 0.12), mix(u_c1, u_c2, wave), ring);
        float core = smoothstep(0.22, 0.02, length(p + m * 0.6));
        col += vec3(0.95, 0.98, 1.0) * core * 0.45;
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uC1 = gl.getUniformLocation(prog, "u_c1");
    const uC2 = gl.getUniformLocation(prog, "u_c2");
    const c1 = hexToVec3(color);
    const c2 = hexToVec3(accent);

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const elapsed = reduceMotion ? 1.2 : ((now - start) / 1000) * speed;
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, pointerRef.current[0], 1 - pointerRef.current[1]);
      gl.uniform3f(uC1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uC2, c2[0], c2[1], c2[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduceMotion) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [color, accent, speed, reduceMotion]);

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = [
          (e.clientX - rect.left) / rect.width,
          (e.clientY - rect.top) / rect.height,
        ];
      }}
      className={`relative grid min-h-60 w-full place-items-end overflow-hidden rounded-2xl border border-border bg-[#070a14] p-5 text-white ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 flex w-full items-center justify-between gap-2">
        <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] backdrop-blur-xs">
          WebGL Shader
        </span>
        <span className="text-xs font-medium text-white/85">{label}</span>
      </div>
    </div>
  );
}
