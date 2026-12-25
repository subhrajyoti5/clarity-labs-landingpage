"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Fingerprint,
  FlaskConical,
  KeyRound,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import "./MagicBento.css";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export type BuiltInVisual =
  | "analytics"
  | "dashboard"
  | "collaboration"
  | "automation"
  | "integration"
  | "security";

export interface MagicBentoItem {
  id?: string | number;
  title?: string;
  description?: string;
  visual?: BuiltInVisual | React.ReactNode;
  content?: React.ReactNode;
  colSpan?: number;
  rowSpan?: number;
}

export interface MagicBentoProps {
  items?: MagicBentoItem[];
  columns?: number;
  rowHeight?: number;
  gap?: number;
  radius?: number;
  theme?: "dark" | "light";
  glowColor?: string;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  spotlightRadius?: number;
  clickEffect?: boolean;
  textAutoHide?: boolean;
  intro?: boolean;
  disableAnimations?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const THEMES: Record<"dark" | "light", Record<string, string | number>> = {
  dark: {
    "--mb-surface": "linear-gradient(180deg, #1a1820 0%, #121116 100%)",
    "--mb-edge": "rgba(255, 255, 255, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 0.06)",
    "--mb-shadow": "none",
    "--mb-tile": "linear-gradient(180deg, #3a3644 0%, #27242f 100%)",
    "--mb-tile-edge": "rgba(255, 255, 255, 0.07)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 0.12)",
    "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
    "--mb-well": "rgba(255, 255, 255, 0.03)",
    "--mb-well-edge": "rgba(255, 255, 255, 0.06)",
    "--mb-ink": "#f4f4f5",
    "--mb-muted": "rgba(244, 244, 245, 0.6)",
    "--mb-line": "rgba(244, 244, 245, 0.12)",
    "--mb-cursor-stroke": "rgba(18, 16, 22, 0.9)",
    "--mb-ring": "rgba(18, 16, 22, 0.85)",
    "--mb-focus": "rgba(244, 244, 245, 0.5)",
    "--mb-glow-alpha": 0.85,
    "--mb-spot-alpha": 0.07,
  },
  light: {
    "--mb-surface": "#FFFFFF",
    "--mb-edge": "#DCE2EC",
    "--mb-highlight": "#FFFFFF",
    "--mb-shadow": "none",
    "--mb-tile": "#FFFFFF",
    "--mb-tile-edge": "#DCE2EC",
    "--mb-tile-highlight": "#FFFFFF",
    "--mb-tile-shadow": "0 2px 6px -2px rgba(14, 19, 32, 0.06)",
    "--mb-well": "#F4F6FA",
    "--mb-well-edge": "#DCE2EC",
    "--mb-ink": "#0E1320",
    "--mb-muted": "#526074",
    "--mb-line": "#DCE2EC",
    "--mb-cursor-stroke": "#FFFFFF",
    "--mb-ring": "#FFFFFF",
    "--mb-focus": "rgba(20, 54, 125, 0.45)",
    "--mb-glow-alpha": 0.6,
    "--mb-spot-alpha": 0.045,
  },
};

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const parseRgb = (value?: string): [number, number, number] => {
  if (!value) return [31, 78, 70];
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (hex) {
    const full =
      hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
    return [
      parseInt(full.slice(0, 2), 16),
      parseInt(full.slice(2, 4), 16),
      parseInt(full.slice(4, 6), 16),
    ];
  }
  return [31, 78, 70];
};

const CHART = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4];

function buildCurve(values: number[], width: number, height: number) {
  const top = 6;
  const bottom = 2;
  const low = Math.min(...values) * 0.7;
  const high = Math.max(...values);
  const pts = values.map((v, i) => [
    (i / (values.length - 1)) * width,
    top + (1 - (v - low) / (high - low)) * (height - top - bottom),
  ]);
  let line = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    line += ` C${cx.toFixed(1)},${y0.toFixed(1)} ${cx.toFixed(1)},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  const area = `${line} L${width.toFixed(1)},${height.toFixed(1)} L0,${height.toFixed(1)} Z`;
  return { line, area, pts };
}

function AnalyticsVisual() {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const scrubRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const targetValRef = useRef<number>(CHART[CHART.length - 1]);
  const displayValRef = useRef<number>(CHART[CHART.length - 1]);
  const valueRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const diff = targetValRef.current - displayValRef.current;
      if (Math.abs(diff) > 0.01) {
        displayValRef.current += diff * 0.16;
        if (valueRef.current) {
          valueRef.current.textContent = `${displayValRef.current.toFixed(1)}k`;
        }
        raf = requestAnimationFrame(tick);
      } else {
        displayValRef.current = targetValRef.current;
        if (valueRef.current) {
          valueRef.current.textContent = `${targetValRef.current.toFixed(1)}k`;
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const shape = useMemo(
    () => (size && size.w > 4 && size.h > 4 ? buildCurve(CHART, size.w, size.h) : null),
    [size]
  );

  const animateValue = (nextVal: number) => {
    targetValRef.current = nextVal;
    const step = () => {
      const diff = targetValRef.current - displayValRef.current;
      if (Math.abs(diff) > 0.01) {
        displayValRef.current += diff * 0.18;
        if (valueRef.current) {
          valueRef.current.textContent = `${displayValRef.current.toFixed(1)}k`;
        }
        requestAnimationFrame(step);
      } else {
        displayValRef.current = targetValRef.current;
        if (valueRef.current) {
          valueRef.current.textContent = `${targetValRef.current.toFixed(1)}k`;
        }
      }
    };
    requestAnimationFrame(step);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!shape || !plotRef.current || !chartRef.current || !scrubRef.current || !dotRef.current) return;
    const rect = plotRef.current.getBoundingClientRect();
    const x = clamp(e.clientX - rect.left, 0, rect.width);
    const idx = clamp(Math.round((x / Math.max(1, rect.width)) * (CHART.length - 1)), 0, CHART.length - 1);
    const pt = shape.pts[idx];
    chartRef.current.dataset.scrub = "";
    scrubRef.current.style.transform = `translateX(${pt[0].toFixed(1)}px)`;
    dotRef.current.style.transform = `translateY(${pt[1].toFixed(1)}px)`;
    animateValue(CHART[idx]);
  };

  const onLeave = () => {
    if (chartRef.current) delete chartRef.current.dataset.scrub;
    animateValue(CHART[CHART.length - 1]);
  };

  return (
    <div ref={chartRef} className="magic-bento__chart" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="magic-bento__figure">
        <span ref={valueRef} className="magic-bento__figure-value">
          {CHART[CHART.length - 1].toFixed(1)}k
        </span>
        <span className="magic-bento__figure-note">Reports</span>
      </div>
      <div ref={plotRef} className="magic-bento__plot">
        {shape && size && (
          <svg viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
            <path className="magic-bento__chart-area" d={shape.area} />
            <path className="magic-bento__chart-line" d={shape.line} />
          </svg>
        )}
        <span ref={scrubRef} className="magic-bento__scrub">
          <span ref={dotRef} className="magic-bento__scrub-dot" />
        </span>
      </div>
    </div>
  );
}

const BATCH_SLOTS = [
  { h: 42, time: "06:30", label: "Early batch · Mon" },
  { h: 58, time: "07:00", label: "Morning batch · Tue" },
  { h: 49, time: "08:15", label: "Morning batch · Wed" },
  { h: 71, time: "10:00", label: "Mid-day batch · Thu" },
  { h: 63, time: "11:30", label: "Mid-day batch · Fri" },
  { h: 88, time: "07:30", label: "Peak batch · Sat" },
  { h: 76, time: "09:00", label: "Morning batch · Sun" },
];

function DashboardVisual() {
  const [active, setActive] = useState(5);
  const current = BATCH_SLOTS[active];

  return (
    <div className="magic-bento__bars" onPointerLeave={() => setActive(5)}>
      <div className="magic-bento__figure">
        <span className="magic-bento__figure-value transition-opacity duration-200">
          {current.time}
        </span>
        <span className="magic-bento__figure-note transition-opacity duration-200">
          {current.label}
        </span>
      </div>
      <div className="magic-bento__bars-plot">
        {BATCH_SLOTS.map((slot, i) => (
          <span
            key={slot.time + slot.label}
            className="magic-bento__bar"
            data-selected={i === active ? "" : undefined}
            onPointerEnter={() => setActive(i)}
            style={{ "--h": slot.h / 100 } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

const ARROW = (
  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
    <path
      d="M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

function CollaborationVisual() {
  return (
    <div className="magic-bento__collab magic-bento__well">
      <span className="magic-bento__doc-title">Sector A · Pickup Manifest</span>
      <div className="magic-bento__lines">
        <span className="magic-bento__line" style={{ "--w": "92%" } as React.CSSProperties} />
        <span className="magic-bento__line" style={{ "--w": "78%" } as React.CSSProperties} />
        <span className="magic-bento__line" style={{ "--w": "86%" } as React.CSSProperties} />
        <span className="magic-bento__line" style={{ "--w": "44%" } as React.CSSProperties} />
        <span className="magic-bento__line magic-bento__line--gap" style={{ "--w": "88%" } as React.CSSProperties} />
        <span className="magic-bento__line" style={{ "--w": "70%" } as React.CSSProperties}>
          <span className="magic-bento__selection" style={{ "--from": "18%", "--span": "58%" } as React.CSSProperties}>
            <span className="magic-bento__caret" />
          </span>
        </span>
        <span className="magic-bento__line" style={{ "--w": "82%" } as React.CSSProperties} />
      </div>
      <span
        className="magic-bento__cursor magic-bento__cursor--primary"
        style={{ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" } as React.CSSProperties}
      >
        {ARROW}
        <span className="magic-bento__cursor-name">Lab Desk</span>
      </span>
      <span
        className="magic-bento__cursor magic-bento__cursor--secondary"
        style={{ "--x": "28%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" } as React.CSSProperties}
      >
        {ARROW}
        <span className="magic-bento__cursor-name">Field Tech</span>
      </span>
    </div>
  );
}

const FLOW_STEPS = [
  { label: "Prep & Screening", time: "08:00", activeNote: "Checking…" },
  { label: "Positioning", time: "08:08", activeNote: "Aligning…" },
  { label: "Sequence Scan", time: "08:26", activeNote: "Scanning…" },
  { label: "Radiologist Review", time: "08:45", activeNote: "Reviewing…" },
];

function AutomationVisual() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStage((prev) => (prev >= FLOW_STEPS.length + 1 ? 0 : prev + 1));
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  const progress = clamp(stage / Math.max(1, FLOW_STEPS.length - 1), 0, 1);

  return (
    <div className="magic-bento__flow">
      <div className="magic-bento__flow-trigger magic-bento__tile">
        <span className="magic-bento__flow-glyph">
          <PackageCheck className="h-3.5 w-3.5 text-teal" strokeWidth={1.75} />
        </span>
        <span className="magic-bento__flow-copy">
          <span className="magic-bento__flow-name">MRI Diagnostic</span>
          <span className="magic-bento__flow-meta">MRI-2048-T2</span>
        </span>
      </div>
      <ol className="magic-bento__steps magic-bento__well">
        <span className="magic-bento__rail" aria-hidden="true">
          <span
            className="magic-bento__rail-fill"
            style={{ transform: `scaleY(${progress})` }}
          />
        </span>
        {FLOW_STEPS.map((s, i) => {
          const isDone = i < stage;
          const isRunning = i === stage;
          return (
            <li
              key={s.label}
              className="magic-bento__step transition-all duration-300"
              style={{ opacity: isDone || isRunning ? 1 : 0.42 }}
            >
              <span className="magic-bento__status">
                {isDone ? (
                  <span className="magic-bento__done magic-bento__done--pop">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.75} />
                  </span>
                ) : isRunning ? (
                  <span className="magic-bento__spinner" />
                ) : (
                  <span className="magic-bento__step-dot" />
                )}
              </span>
              <span className={isRunning ? "font-medium text-teal" : ""}>
                {s.label}
              </span>
              <span className="magic-bento__step-time">
                {isDone ? s.time : isRunning ? s.activeNote : "--"}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const NODES = [
  { icon: FlaskConical, x: "17%", y: "24%" },
  { icon: MapPin, x: "83%", y: "24%" },
  { icon: Truck, x: "17%", y: "78%" },
  { icon: ShieldCheck, x: "83%", y: "78%" },
];

function IntegrationVisual() {
  return (
    <div className="magic-bento__hub">
      <svg className="magic-bento__hub-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {NODES.map((n) => (
          <line key={n.x + n.y} x1={parseFloat(n.x)} y1={parseFloat(n.y)} x2="50" y2="51" />
        ))}
      </svg>
      {NODES.map((n, i) => (
        <span
          key={`p-${i}`}
          className="magic-bento__packet"
          style={{ "--x": n.x, "--y": n.y, "--i": i } as React.CSSProperties}
        />
      ))}
      {NODES.map((n) => {
        const Icon = n.icon;
        return (
          <span
            key={n.x + n.y}
            className="magic-bento__hub-node magic-bento__tile"
            style={{ "--x": n.x, "--y": n.y, "--s": "26px" } as React.CSSProperties}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>
        );
      })}
      <span
        className="magic-bento__hub-node magic-bento__tile"
        style={{ "--x": "50%", "--y": "51%", "--s": "36px" } as React.CSSProperties}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" stroke="#1F4E46" strokeWidth="1.25" />
          <circle cx="12" cy="12" r="4.5" stroke="#B8925A" strokeWidth="1.25" />
          <circle cx="12" cy="12" r="1.75" fill="#1F4E46" />
        </svg>
      </span>
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="magic-bento__shield">
      <div className="magic-bento__setting magic-bento__tile">
        <KeyRound className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>Private PDF</span>
        <span className="magic-bento__switch" />
      </div>
      <div className="magic-bento__setting magic-bento__tile">
        <Fingerprint className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>Signed Link</span>
        <span className="magic-bento__switch" />
      </div>
    </div>
  );
}

const VISUALS: Record<BuiltInVisual, React.ComponentType> = {
  analytics: AnalyticsVisual,
  dashboard: DashboardVisual,
  collaboration: CollaborationVisual,
  automation: AutomationVisual,
  integration: IntegrationVisual,
  security: SecurityVisual,
};

const DEFAULT_ITEMS: MagicBentoItem[] = [
  { title: "Verified Labs", description: "Accredited local labs near you", visual: "analytics" },
  { title: "Morning Slots", description: "Cluster-routed pickup windows", visual: "dashboard" },
  {
    title: "Cluster Routing",
    description: "Group nearby home collections into one calm neighborhood loop",
    visual: "collaboration",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    title: "Sample Handoff",
    description: "One-tap status updates from collection to verified lab receipt",
    visual: "automation",
    colSpan: 2,
    rowSpan: 2,
  },
  { title: "Local Network", description: "Labs, techs, and patients in sync", visual: "integration" },
  { title: "Private Reports", description: "Authenticated PDF delivery only", visual: "security" },
];

export default function MagicBento({
  items = DEFAULT_ITEMS,
  columns = 4,
  rowHeight = 200,
  gap = 12,
  radius = 20,
  theme = "light",
  glowColor = "#1F4E46",
  enableBorderGlow = true,
  enableSpotlight = true,
  spotlightRadius = 300,
  clickEffect = true,
  textAutoHide = true,
  intro = true,
  disableAnimations = false,
  className = "",
  style,
}: MagicBentoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cols, setCols] = useState(columns);
  const glow = parseRgb(glowColor);

  const settingsRef = useRef({
    columns,
    gap,
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius,
    clickEffect,
    intro,
    disableAnimations,
  });
  settingsRef.current = {
    columns,
    gap,
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius,
    clickEffect,
    intro,
    disableAnimations,
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = !settingsRef.current.disableAnimations && !reduced;
    const playIntro = motion && settingsRef.current.intro;
    if (motion) root.dataset.motion = "";
    else delete root.dataset.motion;
    if (playIntro) root.dataset.intro = "";
    else delete root.dataset.intro;

    const pointer = { x: -1e5, y: -1e5, inside: false };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const wave = { x: 0, y: 0, t: -1, duration: 1.0, reach: 900 };
    const hot: number[] = [];
    let rects: (DOMRect | null)[] = [];
    let bounds: DOMRect | null = null;
    let dirty = true;
    let raf = 0;
    let last = 0;

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cellRefs.current.map((c) => (c ? c.getBoundingClientRect() : null));
    };

    const startWave = (x: number, y: number) => {
      if (!motion || !bounds) return;
      wave.x = x;
      wave.y = y;
      wave.t = 0;
      wave.reach = Math.max(bounds.width, bounds.height) + 160;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();
      const s = settingsRef.current;
      let busy = false;

      const margin = s.spotlightRadius * 0.5;
      const near =
        pointer.inside &&
        bounds &&
        pointer.x > bounds.left - margin &&
        pointer.x < bounds.right + margin &&
        pointer.y > bounds.top - margin &&
        pointer.y < bounds.bottom + margin
          ? 1
          : 0;

      if (!light.ready && near) {
        light.x = pointer.x;
        light.y = pointer.y;
        light.ready = true;
      }

      const follow = 1 - Math.exp(-dt / 0.05);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;
      light.near += (near - light.near) * (1 - Math.exp(-dt / (near > light.near ? 0.12 : 0.35)));
      if (Math.abs(near - light.near) < 0.002) light.near = near;
      else busy = true;
      if (Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.4) busy = true;

      let wr = 0;
      let wa = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const p = Math.min(1, wave.t / wave.duration);
        wr = wave.reach * (1 - Math.pow(1 - p, 2.2));
        wa = Math.pow(1 - p, 1.3);
        if (p >= 1) {
          wave.t = -1;
          wa = 0;
        } else busy = true;
      }

      cardRefs.current.forEach((card, i) => {
        const rect = rects[i];
        if (!card || !rect) return;
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;
        if (inside) card.dataset.active = "";
        else delete card.dataset.active;

        const target = inside && s.enableSpotlight ? 1 : 0;
        const prev = hot[i] ?? 0;
        hot[i] = prev + (target - prev) * (1 - Math.exp(-dt / 0.18));
        if (Math.abs(target - hot[i]) < 0.002) hot[i] = target;
        else busy = true;

        card.style.setProperty("--mb-x", `${lx.toFixed(1)}px`);
        card.style.setProperty("--mb-y", `${ly.toFixed(1)}px`);
        card.style.setProperty("--mb-near", (s.enableBorderGlow ? light.near : 0).toFixed(3));
        card.style.setProperty("--mb-hot", hot[i].toFixed(3));
        card.style.setProperty("--mb-wx", `${(wave.x - rect.left).toFixed(1)}px`);
        card.style.setProperty("--mb-wy", `${(wave.y - rect.top).toFixed(1)}px`);
        card.style.setProperty("--mb-wr", `${wr.toFixed(1)}px`);
        card.style.setProperty("--mb-wa", wa.toFixed(3));
      });

      if (busy) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      const w = root.clientWidth;
      const s = settingsRef.current;
      const cell = (c: number) => (w - s.gap * (c - 1)) / c;
      setCols(cell(s.columns) >= 150 ? s.columns : cell(2) >= 200 ? 2 : 1);
      dirty = true;
      wake();
    });
    ro.observe(root);

    const reveal = () => {
      cellRefs.current.forEach((cell, i) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", `${i * 75}ms`);
        cell.dataset.state = "in";
      });
    };

    let io: IntersectionObserver | null = null;
    if (playIntro && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries, obs) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          obs.disconnect();
          reveal();
        },
        { threshold: 0.1 }
      );
      io.observe(root);
    } else {
      reveal();
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      wake();
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      pointer.inside = false;
      wake();
    };
    const onClick = (e: MouseEvent) => {
      if (!settingsRef.current.clickEffect) return;
      if (dirty) measure();
      startWave(e.clientX, e.clientY);
      wake();
    };
    const onScroll = () => {
      dirty = true;
      wake();
    };

    measure();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    root.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll, { capture: true });
      root.removeEventListener("click", onClick);
    };
  }, []);

  const cssVars = {
    ...THEMES[theme],
    "--mb-glow-rgb": glow.join(", "),
    "--mb-accent-rgb": glow.join(", "),
    "--mb-accent-ink": "#ffffff",
    "--mb-radius": `${radius}px`,
    "--mb-inner-radius": `${Math.round(clamp(radius * 0.5, 6, 12))}px`,
    "--mb-pad": `${Math.round(clamp(radius * 0.85, 14, 20))}px`,
    "--mb-spot-size": `${Math.max(40, spotlightRadius)}px`,
    "--mb-border-size": `${Math.round(Math.max(40, spotlightRadius) * 0.75)}px`,
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`magic-bento ${className}`.trim()}
      data-autohide={textAutoHide ? "" : undefined}
      style={{
        ...cssVars,
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridAutoRows: cols === 1 ? `minmax(${rowHeight}px, auto)` : `${rowHeight}px`,
        gap: `${gap}px`,
        ...style,
      }}
    >
      {items.map((item, i) => {
        const Visual =
          typeof item.visual === "string" && item.visual in VISUALS
            ? VISUALS[item.visual as BuiltInVisual]
            : null;
        return (
          <div
            key={item.id ?? i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="magic-bento__cell"
            style={{
              gridColumn: `span ${Math.min(cols, item.colSpan ?? 1)}`,
              gridRow: cols === 1 ? "span 1" : `span ${item.rowSpan ?? 1}`,
            }}
          >
            <div
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="magic-bento__card"
            >
              {enableSpotlight && <span className="magic-bento__light" />}
              <div className="magic-bento__content">
                {item.content ?? (
                  <>
                    {(Visual || item.visual) && (
                      <div className="magic-bento__visual" aria-hidden="true">
                        {Visual ? <Visual /> : item.visual}
                      </div>
                    )}
                    {(item.title || item.description) && (
                      <div className="magic-bento__text">
                        {item.title && (
                          <h3 className="magic-bento__title">{item.title}</h3>
                        )}
                        {item.description && (
                          <p className="magic-bento__description">
                            {item.description}
                          </p>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
              <span className="magic-bento__rim" />
              <span className="magic-bento__border" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
