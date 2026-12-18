import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  ProductIcon,
  ProductIllustration,
} from "@/src/components/illustrations/ProductIllustrations";
import { WORKFLOW_PRODUCTS } from "@/src/data/workflows";
import { useTheme } from "@/src/context/ThemeContext";
import type { ProductSlug } from "@/src/types/workflow";

interface DollyGalleryProps {
  onSelectProduct: (slug: ProductSlug) => void;
}

export const DollyGallery: React.FC<DollyGalleryProps> = ({ onSelectProduct }) => {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeIndex, setActiveIndex] = useState(1);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const total = WORKFLOW_PRODUCTS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragStartX.current = e.clientX;
    dragDeltaX.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (containerRef.current && !prefersReduced) {
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      setPointerTilt({ x: nx * 5, y: -ny * 4 });
    }
    if (dragStartX.current !== null) {
      dragDeltaX.current = e.clientX - dragStartX.current;
    }
  };

  const handlePointerUp = () => {
    if (dragStartX.current !== null) {
      if (dragDeltaX.current < -45) goNext();
      else if (dragDeltaX.current > 45) goPrev();
    }
    dragStartX.current = null;
    dragDeltaX.current = 0;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let wheelLock = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 22) {
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        if (e.deltaX > 0) goNext();
        else goPrev();
        window.setTimeout(() => {
          wheelLock = false;
        }, 260);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goNext, goPrev]);

  const activeProduct = WORKFLOW_PRODUCTS[activeIndex];

  const getCircularOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="products-gallery"
      className="theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)] py-16 lg:py-24 border-b border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#FF8500] mb-3">
              INTERACTIVE 3D PRODUCT SHOWCASE
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]"
              style={{ textWrap: "balance" }}
            >
              Eight Enterprise Modules in Depth
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <MoveHorizontal className="w-4 h-4 text-[#FF8500]" />
            <span>Drag, click cards, or use arrow keys to navigate</span>
          </div>
        </div>

        {/* 3D Dolly Perspective Stage */}
        <div
          ref={containerRef}
          tabIndex={0}
          role="region"
          aria-roledescription="3D product carousel"
          aria-label="ICONEXT enterprise products 3D gallery"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={() => {
            setPointerTilt({ x: 0, y: 0 });
            handlePointerUp();
          }}
          className="relative h-[430px] sm:h-[460px] w-full select-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] rounded-lg"
          style={{ perspective: "1350px" }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{
              transformStyle: "preserve-3d",
              transform: prefersReduced
                ? undefined
                : `rotateX(${pointerTilt.y * 0.45}deg) rotateY(${pointerTilt.x * 0.45}deg)`,
              transition: "transform 220ms ease-out",
            }}
          >
            {WORKFLOW_PRODUCTS.map((product, index) => {
              const offset = getCircularOffset(index);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 3;

              if (!isVisible) return null;

              const translateX = offset * 245;
              const translateZ = -absOffset * 150;
              const rotateY = offset * -18;
              const scale = isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.11);
              const opacity = isCenter ? 1 : Math.max(0.38, 1 - absOffset * 0.25);
              const zIndex = 20 - absOffset;

              return (
                <motion.article
                  key={product.id}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(index);
                  }}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: prefersReduced ? 0 : rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    borderColor: isCenter ? product.accent : "var(--border-subtle)",
                    boxShadow: isCenter
                      ? isDark
                        ? `0 24px 55px -16px rgba(0,0,0,0.85), 0 0 32px ${product.accent}26`
                        : `0 22px 44px -18px rgba(36,35,33,0.18), 0 0 24px ${product.accent}1f`
                      : isDark
                      ? "0 14px 34px rgba(0,0,0,0.6)"
                      : "0 12px 26px rgba(36,35,33,0.08)",
                  }}
                  className={`absolute w-[290px] sm:w-[340px] rounded-md theme-surface bg-[var(--bg-secondary)] border p-5 flex flex-col justify-between ${
                    isCenter ? "cursor-default" : "cursor-pointer hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    {/* Product Header */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-[4px] flex items-center justify-center border"
                          style={{
                            borderColor: `${product.accent}66`,
                            backgroundColor: product.accentSoft,
                          }}
                        >
                          <ProductIcon
                            slug={product.id}
                            className="w-4 h-4"
                            style={{ color: product.accent }}
                          />
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight">
                          {product.name}
                        </h3>
                      </div>

                      <span className="text-xs text-[var(--text-muted)] tabular-nums">
                        {product.workflowSteps.length} steps
                      </span>
                    </div>

                    {/* Custom Animated SVG Product Illustration */}
                    <div className="w-full aspect-[14/9] rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden mb-4">
                      <ProductIllustration
                        slug={product.id}
                        accent={product.accent}
                        active={isCenter && !prefersReduced}
                      />
                    </div>

                    <p className="text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                      {product.description}
                    </p>
                    <p className="text-xs leading-[1.6] text-[var(--text-muted)] line-clamp-2">
                      {product.summary}
                    </p>
                  </div>

                  {/* Interactive Explore Action */}
                  <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      0{index + 1} / 0{total}
                    </span>
                    <Button
                      size="sm"
                      variant={isCenter ? "primary" : "secondary"}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product.id);
                      }}
                      style={
                        isCenter
                          ? { backgroundColor: product.accent, color: "#FFFFFF" }
                          : undefined
                      }
                      className="text-[11px] font-semibold"
                    >
                      Explore Workflow
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Gallery Controls & Active Product Strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={goPrev}
              aria-label="Previous product in 3D gallery"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={goNext}
              aria-label="Next product in 3D gallery"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            <span className="ml-3 text-xs text-[var(--text-primary)]">
              Active:{" "}
              <strong style={{ color: activeProduct.accent }}>{activeProduct.name}</strong>
              <span className="text-[var(--text-muted)]"> · {activeProduct.description}</span>
            </span>
          </div>

          {/* Product Quick Selector */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {WORKFLOW_PRODUCTS.map((p, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Focus ${p.name} in 3D gallery`}
                  className="h-8 px-2.5 text-[11px] rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    borderColor: active ? p.accent : "var(--border-subtle)",
                    backgroundColor: active ? p.accentSoft : "var(--bg-secondary)",
                    color: active ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
