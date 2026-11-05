import React, { useEffect, useRef, useState, useCallback } from 'react';

type ModelMode = 'terrain' | 'object' | 'structures';

interface Point3D {
  x: number;
  y: number;
  z: number;
  isFound: boolean;
}

/**
 * Vantage Interactive LiDAR Reality Capture
 * Provides direct 3D orbit manipulation, wheel zooming, click-to-ping laser telemetry,
 * real-time hover coordinate leader callouts, and multi-model topology switching.
 */
export function NeuralGraph({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<ModelMode>('terrain');
  const [sweepActive, setSweepActive] = useState<boolean>(true);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const [hoveredCoords, setHoveredCoords] = useState<{ x: number; y: number; z: number } | null>(null);

  // References to keep interaction state in sync with animation loop without re-triggering effects
  const stateRef = useRef({
    mode: 'terrain' as ModelMode,
    sweepActive: true,
    yaw: 0,
    pitch: 0.35,
    cameraDist: 340,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    tiltYaw: 0,
    tiltPitch: 0,
    mouseCanvasX: -1000,
    mouseCanvasY: -1000,
    pingWaves: [] as { x: number; y: number; radius: number; maxRadius: number; speed: number; opacity: number }[]
  });

  // Update ref when states change
  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    stateRef.current.sweepActive = sweepActive;
  }, [sweepActive]);

  // Point generation based on active model mode
  const generatePoints = useCallback((targetMode: ModelMode): Point3D[] => {
    const pts: Point3D[] = [];

    if (targetMode === 'terrain') {
      const GRID_SIZE = 44;
      const count = GRID_SIZE * GRID_SIZE;
      for (let i = 0; i < count; i++) {
        const gx = ((i % GRID_SIZE) - GRID_SIZE / 2) * 11;
        const gz = (Math.floor(i / GRID_SIZE) - GRID_SIZE / 2) * 11;
        const dist = Math.sqrt(gx * gx + gz * gz);

        const elevation =
          Math.sin(gx * 0.045) * Math.cos(gz * 0.045) * 32 +
          Math.sin(gx * 0.1 + gz * 0.07) * 16 -
          Math.exp(-dist * 0.015) * 22;

        const isFound = (i === 420 || i === 890 || i === 1340);
        pts.push({ x: gx, y: elevation - 10, z: gz, isFound });
      }
    } else if (targetMode === 'object') {
      // 3D Autonomous Robotic Sensor Chassis
      const COUNT = 1600;
      for (let i = 0; i < COUNT; i++) {
        const theta = Math.random() * Math.PI * 2;

        if (i < 600) {
          // Central sphere / core payload
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 45 + Math.random() * 4;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta);
          const z = r * Math.cos(phi);
          pts.push({ x, y, z, isFound: i % 150 === 0 });
        } else if (i < 1200) {
          // Outer gimbal sensor rings
          const ringRadius = 85 + (i % 3) * 15;
          const angle = (i / 200) * Math.PI * 2;
          const x = Math.cos(angle) * ringRadius;
          const z = Math.sin(angle) * ringRadius;
          const y = ((i % 4) - 2) * 6;
          pts.push({ x, y, z, isFound: i % 120 === 0 });
        } else {
          // Vertical mast and LiDAR head
          const y = -80 + (i - 1200) * 0.25;
          const r = 12 + Math.sin(y * 0.2) * 6;
          const x = Math.cos(theta) * r;
          const z = Math.sin(theta) * r;
          pts.push({ x, y, z, isFound: i === 1450 });
        }
      }
    } else {
      // Architectural structures / buildings scan
      const COUNT = 1800;
      for (let i = 0; i < COUNT; i++) {
        const blockIdx = i % 5;
        const bx = ((blockIdx % 3) - 1) * 90;
        const bz = (Math.floor(blockIdx / 3) - 0.5) * 110;
        const heightMax = 40 + (blockIdx * 24);

        const x = bx + (Math.random() - 0.5) * 55;
        const z = bz + (Math.random() - 0.5) * 55;
        const y = Math.random() * heightMax - 30;

        const isFound = i % 220 === 0;
        pts.push({ x, y: -y, z, isFound });
      }
    }

    return pts;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let points = generatePoints(stateRef.current.mode);

    // Watch mode changes in loop
    let currentLoadedMode = stateRef.current.mode;

    let sweepPhase = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    // Wheel zoom handler with preventDefault
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      stateRef.current.cameraDist = Math.max(160, Math.min(620, stateRef.current.cameraDist + e.deltaY * 0.35));
    };

    canvas.addEventListener('wheel', onWheel, { passive: false });

    const render = (now: number) => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const state = stateRef.current;

      // Handle mode switch inside render
      if (currentLoadedMode !== state.mode) {
        currentLoadedMode = state.mode;
        points = generatePoints(state.mode);
      }

      // Idle auto-rotation when not dragging
      if (!prefersReducedMotion && !state.isDragging) {
        state.yaw += dt * 0.12;
      }

      if (!prefersReducedMotion && state.sweepActive) {
        sweepPhase = (sweepPhase + dt * 0.3) % (Math.PI * 2);
      }

      // Update ping shockwaves
      for (let pIdx = state.pingWaves.length - 1; pIdx >= 0; pIdx--) {
        const ping = state.pingWaves[pIdx];
        ping.radius += ping.speed * dt * 60;
        ping.opacity = Math.max(0, 1 - ping.radius / ping.maxRadius);
        if (ping.radius >= ping.maxRadius) {
          state.pingWaves.splice(pIdx, 1);
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 + 15;
      const fov = 350;

      // Combined angles (drag rotation + hover parallax tilt)
      const currentYaw = state.yaw + state.tiltYaw;
      const currentPitch = Math.max(-1.1, Math.min(1.1, state.pitch + state.tiltPitch));

      const cosYaw = Math.cos(currentYaw);
      const sinYaw = Math.sin(currentYaw);
      const cosPitch = Math.cos(currentPitch);
      const sinPitch = Math.sin(currentPitch);

      const sweepX = Math.sin(sweepPhase) * 190;

      let closestDist = Infinity;
      let closestPoint: { sx: number; sy: number; world: Point3D } | null = null;

      // Project points
      const projected = points.map((p) => {
        // Rotate around Y
        const rx = p.x * cosYaw - p.z * sinYaw;
        const rz = p.x * sinYaw + p.z * cosYaw + state.cameraDist;

        // Pitch rotation
        const ry = p.y * cosPitch - rz * sinPitch;
        const depth = p.y * sinPitch + rz * cosPitch;

        const scale = fov / Math.max(depth, 1);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;

        const sweepDist = Math.abs(rx - sweepX);
        const inSweep = state.sweepActive && sweepDist < 18;

        // Check distance to active ping waves
        let inPing = false;
        for (const ping of state.pingWaves) {
          const dPing = Math.hypot(sx - ping.x, sy - ping.y);
          if (Math.abs(dPing - ping.radius) < 22) {
            inPing = true;
            break;
          }
        }

        // Check hover proximity to mouse
        const mouseDist = Math.hypot(sx - state.mouseCanvasX, sy - state.mouseCanvasY);
        if (mouseDist < 32 && mouseDist < closestDist) {
          closestDist = mouseDist;
          closestPoint = { sx, sy, world: p };
        }

        return {
          sx,
          sy,
          depth,
          y: p.y,
          isFound: p.isFound,
          inSweep,
          inPing,
          visible: depth > 10
        };
      });

      projected.sort((a, b) => b.depth - a.depth);

      for (const pt of projected) {
        if (!pt.visible) continue;
        if (pt.sx < -10 || pt.sx > w + 10 || pt.sy < -10 || pt.sy > h + 10) continue;

        const elev = Math.max(0, Math.min(1, (pt.y + 45) / 90));
        const radius = Math.max(0.8, Math.min(2.4, 450 / pt.depth));

        if (pt.isFound || pt.inPing) {
          ctx.fillStyle = '#bdfa3c'; // Vantage lime accent
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius * 1.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.inSweep) {
          ctx.fillStyle = '#f3f6ff'; // Swept illumination
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius * 1.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const alpha = Math.max(0.18, Math.min(0.85, 340 / pt.depth));
          const r = Math.round(75 + elev * 125);
          const g = Math.round(95 + elev * 135);
          const b = Math.round(135 + elev * 115);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw interactive callout leader if a point is hovered
      if (closestPoint) {
        const cp = closestPoint as { sx: number; sy: number; world: Point3D };
        const targetX = Math.min(w - 70, Math.max(60, cp.sx + 40));
        const targetY = Math.min(h - 30, Math.max(30, cp.sy - 30));

        ctx.strokeStyle = '#bdfa3c';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cp.sx, cp.sy, 3, 0, Math.PI * 2);
        ctx.moveTo(cp.sx, cp.sy);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();

        ctx.fillStyle = '#101025';
        ctx.strokeStyle = '#2b2d52';
        ctx.strokeRect(targetX - 2, targetY - 14, 88, 20);
        ctx.fillRect(targetX - 2, targetY - 14, 88, 20);

        ctx.fillStyle = '#eceeff';
        ctx.font = '10px "Geologica", sans-serif';
        ctx.fillText(
          `Z: ${(cp.world.y * 0.1).toFixed(1)}m`,
          targetX + 4,
          targetY
        );
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('wheel', onWheel);
      observer.disconnect();
    };
  }, [generatePoints]);

  // Pointer event handlers for orbit drag and parallax
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);

    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    setIsInteracting(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    stateRef.current.mouseCanvasX = mouseX;
    stateRef.current.mouseCanvasY = mouseY;

    if (stateRef.current.isDragging) {
      const dx = e.clientX - stateRef.current.lastX;
      const dy = e.clientY - stateRef.current.lastY;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;

      stateRef.current.yaw += dx * 0.008;
      stateRef.current.pitch = Math.max(-1.1, Math.min(1.1, stateRef.current.pitch + dy * 0.008));
    } else {
      // Gentle parallax tilt
      stateRef.current.tiltYaw = ((mouseX / rect.width) - 0.5) * 0.25;
      stateRef.current.tiltPitch = ((mouseY / rect.height) - 0.5) * 0.2;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    stateRef.current.isDragging = false;
    setIsInteracting(false);
  };

  // Click to trigger laser ping wave
  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    stateRef.current.pingWaves.push({
      x,
      y,
      radius: 4,
      maxRadius: 180,
      speed: 4.5,
      opacity: 1
    });

    setHoveredCoords({
      x: Math.round((x - rect.width / 2) * 0.5),
      y: Math.round((y - rect.height / 2) * 0.5),
      z: Math.round(stateRef.current.cameraDist * 0.1)
    });
  };

  return (
    <div
      ref={containerRef}
      className={`relative ticks bg-paper-2 border border-rule ${className}`}
    >
      {/* Top Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-rule bg-paper-3/40">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
          <span className="text-xs text-ink font-normal">LiDAR Reality Capture</span>
        </div>

        {/* Working Model Mode Selectors */}
        <div className="flex items-center gap-1.5 bg-paper p-1 border border-rule rounded-pill">
          {(['terrain', 'object', 'structures'] as ModelMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1 text-xs rounded-pill transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus ${
                mode === m
                  ? 'bg-accent text-accent-ink font-medium'
                  : 'text-muted hover:text-ink hover:bg-paper-2'
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Canvas */}
      <div className="relative overflow-hidden cursor-grab active:cursor-grabbing">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            stateRef.current.mouseCanvasX = -1000;
            stateRef.current.mouseCanvasY = -1000;
            stateRef.current.tiltYaw = 0;
            stateRef.current.tiltPitch = 0;
            stateRef.current.isDragging = false;
            setIsInteracting(false);
          }}
          onClick={handleClick}
          aria-label="Interactive 3D LiDAR point cloud. Drag to orbit, scroll to zoom, click to send laser ping"
          className="w-full h-[320px] sm:h-[380px] block touch-none"
        />

        {/* Floating Interaction Pill Guide */}
        <div className="absolute top-3 left-3 pointer-events-none text-[11px] text-muted bg-paper px-2.5 py-1 rounded-pill border border-rule">
          <span>{isInteracting ? 'Orbiting camera' : 'Drag to rotate · Scroll to zoom · Click to ping'}</span>
        </div>

        {/* Click Telemetry Stamp */}
        {hoveredCoords && (
          <div className="absolute bottom-3 left-3 pointer-events-none text-[11px] text-ink-2 bg-paper px-2.5 py-1 border border-accent/40 rounded-pill num">
            <span className="text-accent mr-1.5">●</span>
            Target ping: X {hoveredCoords.x}m / Y {hoveredCoords.y}m / Range {hoveredCoords.z}m
          </div>
        )}
      </div>

      {/* Bottom Telemetry Footer & Sweep Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 border-t border-rule bg-paper-3/30 text-xs text-muted">
        <div className="flex items-center gap-4">
          <span className="num">1,800 <span className="u">pts</span></span>
          <span className="num">Spatial UTM-43N</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSweepActive(!sweepActive)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-pill border border-rule hover:border-rule-2 hover:bg-paper-2 text-ink-2 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${sweepActive ? 'bg-accent' : 'bg-rule-2'}`} aria-hidden="true" />
            <span>Sweep: {sweepActive ? 'Active' : 'Paused'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
