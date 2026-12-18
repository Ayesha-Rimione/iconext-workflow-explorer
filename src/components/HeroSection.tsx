import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Layers } from "lucide-react";
import { RippleGrid } from "@/components/RippleGrid";
import { Button } from "@/src/components/ui/button";
import { ProductIcon } from "@/src/components/illustrations/ProductIllustrations";
import { WORKFLOW_PRODUCTS } from "@/src/data/workflows";
import { useTheme } from "@/src/context/ThemeContext";
import type { ProductSlug } from "@/src/types/workflow";

interface HeroSectionProps {
  onSelectProduct: (slug: ProductSlug) => void;
  onExploreWorkflows: () => void;
  onViewProducts: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectProduct,
  onExploreWorkflows,
  onViewProducts,
}) => {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setActiveNodeIndex((prev) => (prev + 1) % WORKFLOW_PRODUCTS.length);
    }, 2100);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  const highlightedIndex = hoveredIndex !== null ? hoveredIndex : activeNodeIndex;
  const highlightedProduct = WORKFLOW_PRODUCTS[highlightedIndex];

  const isDark = theme === "dark";

  // Orbital coordinates around 500x500 SVG center (250, 250)
  const center = 250;
  const radius = 172;
  const nodePositions = WORKFLOW_PRODUCTS.map((_, index) => {
    const angle = ((index * 360) / WORKFLOW_PRODUCTS.length - 90) * (Math.PI / 180);
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
      angle,
    };
  });

  return (
    <section
      id="overview"
      className="relative overflow-hidden theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)] border-b border-[var(--border-subtle)]"
    >
      {/* Full-width responsive React Bits RippleGrid background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <RippleGrid
          color={isDark ? "#ff8500" : "#ff6b00"}
          variant="lines"
          cellSize={44}
          lineWidth={1.15}
          glow={isDark ? 0.85 : 0.45}
          rippleStrength={1.1}
          rippleSpeed={0.95}
          rippleSize={1.05}
          autoRipple="none"
          tilt={22}
          rotation={0}
          mouseInteraction={true}
          clickRipple={false}
          intro={false}
          fade={0.55}
          opacity={isDark ? 0.88 : 0.78}
          lightMode={!isDark}
          paused={Boolean(prefersReduced)}
          className="pointer-events-none"
        />

        {/* Subtle directional scrim keeping left editorial copy crisp in both themes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? "linear-gradient(90deg, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.48) 46%, rgba(8,8,8,0.12) 100%)"
              : "linear-gradient(90deg, rgba(247,245,239,0.92) 0%, rgba(247,245,239,0.56) 46%, rgba(247,245,239,0.12) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[560px]">
          {/* Left Side: Editorial Copy & CTAs */}
          <motion.div
            className="lg:col-span-5 relative z-10 flex flex-col items-start"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-medium tracking-[0.16em] text-[#FF8500] mb-5">
              ICONEXT / ENTERPRISE SOLUTIONS
            </p>

            <h1
              className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-[var(--text-primary)] mb-6"
              style={{ textWrap: "balance" }}
            >
              Every Process.
              <br />
              Connected.
            </h1>

            <p className="text-sm sm:text-base leading-[1.7] text-[var(--text-muted)] max-w-[52ch] mb-8">
              Explore eight enterprise solutions through interactive visual workflows.
              Understand how information, people, documents and operations move
              through connected business processes.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Button
                variant="primary"
                size="lg"
                onClick={onExploreWorkflows}
                className="text-xs tracking-[0.08em]"
              >
                EXPLORE WORKFLOWS
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onViewProducts}
                className="text-xs tracking-[0.08em]"
              >
                <Layers className="w-4 h-4 text-[#FF8500]" />
                VIEW PRODUCTS
              </Button>
            </div>

            <div className="pt-5 border-t border-[var(--border-subtle)] w-full max-w-md flex items-center gap-5 text-xs text-[var(--text-muted)]">
              <span className="tabular-nums text-[var(--text-primary)] font-medium">
                8 Products
              </span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums text-[var(--text-primary)] font-medium">
                38 Documented Steps
              </span>
              <span aria-hidden="true">/</span>
              <span>Interactive Playback</span>
            </div>
          </motion.div>

          {/* Right Side: Central ICONEXT Hub + 8 Connected Product Nodes */}
          <motion.div
            className="lg:col-span-7 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px] lg:min-h-[540px]"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Orbital Hub & 8 Product Nodes Overlay */}
            <div className="relative z-10 w-full max-w-[500px] aspect-square pointer-events-none">
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full overflow-visible"
                aria-label="Interactive ICONEXT product network"
              >
                {/* Outer orbital guide ring */}
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke="var(--hub-line)"
                  strokeDasharray="4 6"
                />

                {/* Connection paths & moving particles */}
                {WORKFLOW_PRODUCTS.map((product, index) => {
                  const pos = nodePositions[index];
                  const isActive = index === highlightedIndex;
                  const pathD = `M ${center} ${center} L ${pos.x} ${pos.y}`;

                  return (
                    <g key={product.id}>
                      <line
                        x1={center}
                        y1={center}
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isActive ? product.accent : "var(--hub-line)"}
                        strokeWidth={isActive ? 2 : 1.1}
                        strokeDasharray={isActive ? "none" : "4 5"}
                        style={{
                          transition: "stroke 250ms ease, stroke-width 250ms ease",
                        }}
                      />

                      {!prefersReduced && (
                        <circle
                          r={isActive ? 3.5 : 2.3}
                          fill={isActive ? product.accent : "#FF8500"}
                          opacity={isActive ? 1 : 0.65}
                        >
                          <animateMotion
                            dur={isActive ? "1.6s" : "3.2s"}
                            repeatCount="indefinite"
                            begin={`${index * 0.25}s`}
                            path={pathD}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Central ICONEXT Hub */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full theme-surface bg-[var(--bg-secondary)]/95 border border-[#FF8500]/65 flex flex-col items-center justify-center text-center px-2 pointer-events-auto"
                style={{
                  boxShadow: isDark
                    ? "0 0 36px rgba(255, 133, 0, 0.2)"
                    : "0 10px 28px rgba(36, 35, 33, 0.1), 0 0 24px rgba(255, 133, 0, 0.16)",
                }}
              >
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#FF8500]">
                  ICONEXT
                </span>
                <span className="mt-1 text-[10px] leading-tight text-[var(--text-primary)] font-medium truncate max-w-[100px]">
                  {highlightedProduct.name}
                </span>
                <span className="mt-0.5 text-[10px] text-[var(--text-muted)] tabular-nums">
                  {highlightedProduct.workflowSteps.length} steps
                </span>
              </div>

              {/* 8 Clickable Product Nodes */}
              {WORKFLOW_PRODUCTS.map((product, index) => {
                const pos = nodePositions[index];
                const leftPct = (pos.x / 500) * 100;
                const topPct = (pos.y / 500) * 100;
                const isActive = index === highlightedIndex;

                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      boxShadow: isActive
                        ? `0 0 22px ${product.accent}44`
                        : isDark
                        ? "none"
                        : "0 4px 12px rgba(36, 35, 33, 0.08)",
                    }}
                    className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] rounded-md cursor-pointer"
                    aria-label={`Explore ${product.name} workflow (${product.workflowSteps.length} steps)`}
                  >
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-md theme-surface bg-[var(--bg-secondary)] border flex items-center justify-center transition-transform duration-150 group-hover:scale-110"
                      style={{
                        borderColor: isActive ? product.accent : "var(--border-subtle)",
                        backgroundColor: isActive
                          ? "var(--bg-elevated)"
                          : "var(--bg-secondary)",
                      }}
                    >
                      <ProductIcon
                        slug={product.id}
                        className="w-5 h-5 transition-colors"
                        style={{
                          color: isActive ? product.accent : "var(--text-primary)",
                        }}
                      />
                    </div>
                    <span
                      className="mt-1.5 px-1.5 py-0.5 text-[10px] sm:text-[11px] font-medium whitespace-nowrap rounded-[3px] theme-surface bg-[var(--bg-secondary)]/95 border transition-colors"
                      style={{
                        borderColor: isActive
                          ? `${product.accent}88`
                          : "var(--border-subtle)",
                        color: isActive
                          ? "var(--text-primary)"
                          : "var(--text-muted)",
                      }}
                    >
                      {product.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
