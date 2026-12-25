"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./GooeyNav.css";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface GooeyNavItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  initialActiveIndex?: number;
  activeIndex?: number;
  onChange?: (index: number, item: GooeyNavItem) => void;
  theme?: "dark" | "light";
  color?: string;
  activeTextColor?: string;
  size?: "sm" | "md" | "lg";
  frame?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const THEMES: Record<"dark" | "light", Record<string, string>> = {
  dark: {
    "--gn-frame": "rgba(38, 35, 46, 0.72)",
    "--gn-frame-edge": "rgba(255, 255, 255, 0.08)",
    "--gn-frame-highlight": "rgba(255, 255, 255, 0.07)",
    "--gn-frame-shadow": "0 12px 28px -18px rgba(0, 0, 0, 0.65)",
    "--gn-ink": "#f4f4f5",
    "--gn-muted": "rgba(244, 244, 245, 0.65)",
  },
  light: {
    "--gn-frame": "rgba(255, 255, 255, 0.85)",
    "--gn-frame-edge": "#E6E1D6",
    "--gn-frame-highlight": "#FFFFFF",
    "--gn-frame-shadow": "0 6px 18px -12px rgba(20, 23, 22, 0.14)",
    "--gn-ink": "#141716",
    "--gn-muted": "#5C635F",
  },
};

const SIZES = {
  sm: "gooey-nav--sm",
  md: "gooey-nav--md",
  lg: "gooey-nav--lg",
};

export default function GooeyNav({
  items,
  initialActiveIndex = 0,
  activeIndex,
  onChange,
  theme = "light",
  color = "#1F4E46",
  activeTextColor = "#FFFFFF",
  size = "sm",
  frame = true,
  className = "",
  style,
}: GooeyNavProps) {
  const [innerIndex, setInnerIndex] = useState(initialActiveIndex);
  const current = Math.min(
    Math.max(0, activeIndex ?? innerIndex),
    Math.max(0, items.length - 1)
  );
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const select = (index: number) => {
    if (index === current) return;
    if (activeIndex === undefined) setInnerIndex(index);
    onChange?.(index, items[index]);
  };

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;

    const update = () => {
      const el = list.children[current] as HTMLElement | undefined;
      if (!el) return;
      pill.style.transform = `translate3d(${el.offsetLeft}px, ${el.offsetTop}px, 0)`;
      pill.style.width = `${el.offsetWidth}px`;
      pill.style.height = `${el.offsetHeight}px`;
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(list);
    return () => ro.disconnect();
  }, [current, items.length]);

  return (
    <nav
      aria-label="Primary navigation"
      className={`gooey-nav ${SIZES[size]}${frame ? " gooey-nav--framed" : ""} ${className}`.trim()}
      style={
        {
          ...THEMES[theme],
          "--gn-pill": color,
          "--gn-active-ink": activeTextColor,
          ...style,
        } as React.CSSProperties
      }
    >
      {frame && <span className="gooey-nav__rim" />}
      <div className="gooey-nav__stage">
        <span
          ref={pillRef}
          className="gooey-nav__pill-indicator"
          aria-hidden="true"
        />
        <ul ref={listRef} className="gooey-nav__list">
          {items.map((item, index) => {
            const isActive = index === current;
            const shared = {
              className: "gooey-nav__link",
              "aria-current": (isActive ? "page" : undefined) as
                | "page"
                | undefined,
              onClick: (e: React.MouseEvent) => {
                if (!item.href || item.href === "#") e.preventDefault();
                select(index);
              },
            };
            return (
              <li
                key={item.label}
                className="gooey-nav__item"
                data-active={isActive ? "" : undefined}
              >
                {item.href ? (
                  <a href={item.href} {...shared}>
                    {item.icon && <span className="gooey-nav__icon">{item.icon}</span>}
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <button type="button" {...shared}>
                    {item.icon && <span className="gooey-nav__icon">{item.icon}</span>}
                    <span>{item.label}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
