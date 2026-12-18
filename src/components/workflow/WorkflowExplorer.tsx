import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  useReactFlow,
  type NodeTypes,
  type EdgeTypes,
} from "@xyflow/react";
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Scan,
  PanelRightOpen,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { ProductIcon } from "@/src/components/illustrations/ProductIllustrations";
import {
  WorkflowNode,
  type WorkflowFlowNode,
} from "@/src/components/workflow/WorkflowNode";
import {
  WorkflowEdge,
  type WorkflowFlowEdge,
} from "@/src/components/workflow/WorkflowEdge";
import { StepDetailPanel } from "@/src/components/workflow/StepDetailPanel";
import { FeatureGrid } from "@/src/components/features/FeatureGrid";
import { WhyProductSection } from "@/src/components/workflow/WhyProductSection";
import { WORKFLOW_PRODUCTS } from "@/src/data/workflows";
import { useTheme } from "@/src/context/ThemeContext";
import type { ProductSlug, WorkflowProduct } from "@/src/types/workflow";

const nodeTypes: NodeTypes = {
  workflowStep: WorkflowNode,
};

const edgeTypes: EdgeTypes = {
  workflowEdge: WorkflowEdge,
};

interface WorkflowCanvasInnerProps {
  product: WorkflowProduct;
  activeStepIndex: number;
  isVertical: boolean;
  isFullscreen: boolean;
  isPanelOpen: boolean;
  onSelectStep: (idx: number) => void;
}

function getDesktopNodePosition(idx: number, total: number): { x: number; y: number } {
  if (total === 4) {
    // 2x2 balanced layout for 4-step workflows
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    return {
      x: col * 450,
      y: row * 475,
    };
  }

  if (total === 5) {
    // 3 + 2 centered horizontal layout for 5-step workflows
    if (idx < 3) {
      return { x: idx * 440, y: 0 };
    }
    return { x: idx === 3 ? 220 : 660, y: 475 };
  }

  const col = idx % 3;
  const row = Math.floor(idx / 3);
  return { x: col * 440, y: row * 475 };
}

const WorkflowCanvasInner: React.FC<WorkflowCanvasInnerProps> = ({
  product,
  activeStepIndex,
  isVertical,
  isFullscreen,
  isPanelOpen,
  onSelectStep,
}) => {
  const { fitView } = useReactFlow();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const nodes: WorkflowFlowNode[] = useMemo(() => {
    const total = product.workflowSteps.length;
    return product.workflowSteps.map((step, idx) => {
      const status =
        idx < activeStepIndex
          ? "completed"
          : idx === activeStepIndex
          ? "active"
          : "upcoming";

      return {
        id: step.id,
        type: "workflowStep",
        position: isVertical
          ? { x: 16, y: idx * 465 }
          : getDesktopNodePosition(idx, total),
        data: {
          step,
          accent: product.accent,
          status,
          isVertical,
          onSelectStep,
        },
        draggable: true,
        selectable: true,
      };
    });
  }, [product, activeStepIndex, isVertical, onSelectStep]);

  const edges: WorkflowFlowEdge[] = useMemo(() => {
    return product.workflowSteps.slice(0, -1).map((step, idx) => {
      const nextStep = product.workflowSteps[idx + 1];
      const state =
        idx + 1 === activeStepIndex
          ? "active"
          : idx + 1 < activeStepIndex
          ? "completed"
          : "upcoming";

      return {
        id: `${step.id}->${nextStep.id}`,
        source: step.id,
        target: nextStep.id,
        type: "workflowEdge",
        data: {
          accent: product.accent,
          state,
        },
      };
    });
  }, [product, activeStepIndex]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fitView({ padding: 0.08, maxZoom: 1.05, duration: 350 });
    }, 70);
    return () => window.clearTimeout(timer);
  }, [product.id, isVertical, isFullscreen, isPanelOpen, fitView]);

  return (
    <div className="relative w-full h-full bg-[var(--workflow-canvas-bg)]">
      <ReactFlow
        className={theme}
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.08, maxZoom: 1.05 }}
        minZoom={0.45}
        maxZoom={1.6}
        nodesConnectable={false}
        elementsSelectable={true}
        panOnDrag={true}
        zoomOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        style={{ backgroundColor: "var(--workflow-canvas-bg)" }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={26}
          size={1.5}
          color={isDark ? "rgba(243, 255, 247, 0.14)" : "rgba(36, 35, 33, 0.18)"}
          bgColor="transparent"
        />
        <Controls showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(n) => {
            const status = (n.data as WorkflowFlowNode["data"] | undefined)?.status;
            if (status === "active") return product.accent;
            if (status === "completed") return `${product.accent}88`;
            return isDark ? "#2b2b2b" : "#d6cfc2";
          }}
          maskColor={isDark ? "rgba(8, 8, 8, 0.72)" : "rgba(247, 245, 239, 0.72)"}
          className="hidden sm:block"
        />
      </ReactFlow>

      {/* Dedicated Fit-to-Screen button in top-right corner of canvas */}
      <button
        type="button"
        onClick={() => fitView({ padding: 0.08, maxZoom: 1.05, duration: 350 })}
        className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium bg-[var(--workflow-canvas-secondary)]/95 text-[var(--workflow-text)] border border-[var(--workflow-node-border)] hover:border-[#FF8500] rounded-[4px] transition-colors cursor-pointer shadow-sm"
        title="Fit workflow to screen"
      >
        <Scan className="w-4 h-4 text-[#FF8500]" />
        <span>Fit View</span>
      </button>
    </div>
  );
};

interface WorkflowExplorerProps {
  product: WorkflowProduct;
  onChangeProduct?: (slug: ProductSlug) => void;
  showProductSwitcher?: boolean;
  sectionLabel?: string;
  sectionTitle?: string;
}

export const WorkflowExplorer: React.FC<WorkflowExplorerProps> = ({
  product,
  onChangeProduct,
  showProductSwitcher = true,
  sectionLabel = "INTERACTIVE WORKFLOW EXPLORER",
  sectionTitle,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isVertical, setIsVertical] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const totalSteps = product.workflowSteps.length;
  const activeStep = product.workflowSteps[activeStepIndex] ?? product.workflowSteps[0];

  // Reset workflow state whenever product changes (not on theme change!)
  useEffect(() => {
    setActiveStepIndex(0);
    setIsPlaying(false);
    setIsPanelOpen(true);
  }, [product.id]);

  useEffect(() => {
    const updateOrientation = () => {
      setIsVertical(window.innerWidth < 768);
    };
    updateOrientation();
    window.addEventListener("resize", updateOrientation);
    return () => window.removeEventListener("resize", updateOrientation);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [isPlaying, activeStepIndex, totalSteps]);

  const handleManualSelectStep = useCallback((idx: number) => {
    setIsPlaying(false);
    setActiveStepIndex(idx);
    setIsPanelOpen(true);
  }, []);

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStepIndex >= totalSteps - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handleReplay = () => {
    setActiveStepIndex(0);
    setIsPlaying(true);
    setIsPanelOpen(true);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const toggleFullscreen = async () => {
    const nextState = !isFullscreen;
    setIsFullscreen(nextState);
    try {
      if (nextState && wrapperRef.current?.requestFullscreen) {
        await wrapperRef.current.requestFullscreen();
      } else if (!nextState && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // CSS fullscreen overlay fallback handles iframe environments
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-y-auto p-4 sm:p-6"
          : "w-full"
      }
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 1. Product Overview + Section Navigation + Product Switcher */}
        <div
          id="product-overview"
          className="scroll-mt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#FF8500] mb-2">
              {sectionLabel}
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className="w-9 h-9 rounded-[4px] flex items-center justify-center border shrink-0"
                style={{
                  borderColor: `${product.accent}88`,
                  backgroundColor: product.accentSoft,
                }}
              >
                <ProductIcon
                  slug={product.id}
                  className="w-4 h-4"
                  style={{ color: product.accent }}
                />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {sectionTitle ?? `${product.name} — ${product.description}`}
              </h2>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
              {product.summary}
            </p>

            {/* Quick Section Navigation */}
            <nav
              aria-label="Product experience sections"
              className="mt-4 flex flex-wrap items-center gap-2 text-xs"
            >
              {[
                { id: "product-overview", label: "01. Overview" },
                { id: "animated-workflow", label: "02. Animated Workflow" },
                {
                  id: "key-features",
                  label: `03. Key Features (${product.keyFeatures.length})`,
                },
                { id: "why-this-product", label: `04. Why ${product.name}` },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="px-2.5 py-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[#FF8500] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {showProductSwitcher && onChangeProduct && (
            <div className="flex flex-wrap gap-1.5">
              {WORKFLOW_PRODUCTS.map((p) => {
                const active = p.id === product.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangeProduct(p.id)}
                    className="h-9 px-3 text-xs rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap"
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
          )}
        </div>

        {/* 2. Animated Workflow */}
        <div id="animated-workflow" className="scroll-mt-24">
        {/* Playback Controls Bar */}
        <div className="theme-surface bg-[var(--workflow-canvas-secondary)] border border-[var(--workflow-node-border)] rounded-t-md px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Button
              size="md"
              variant="primary"
              onClick={handlePlayPause}
              className="text-sm px-4"
              style={{ backgroundColor: product.accent, color: "#FFFFFF" }}
              aria-label={isPlaying ? "Pause workflow playback" : "Play workflow playback"}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Play</span>
                </>
              )}
            </Button>

            <Button
              size="md"
              variant="secondary"
              onClick={handleReplay}
              className="text-sm px-4"
              aria-label="Replay workflow from step 1"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay</span>
            </Button>

            <div className="h-6 w-px bg-[var(--workflow-node-border)] mx-1 hidden sm:block" />

            <Button
              size="md"
              variant="secondary"
              onClick={handlePrev}
              disabled={activeStepIndex === 0}
              className="text-sm px-3.5"
              aria-label="Previous step"
            >
              <SkipBack className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </Button>

            <Button
              size="md"
              variant="secondary"
              onClick={handleNext}
              disabled={activeStepIndex >= totalSteps - 1}
              className="text-sm px-3.5"
              aria-label="Next step"
            >
              <span className="hidden sm:inline">Next</span>
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>

          {/* Synchronized Step Progress Indicator */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {product.workflowSteps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              const isDone = idx < activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleManualSelectStep(idx)}
                  aria-label={`Jump to step ${step.order}: ${step.shortTitle}`}
                  className="h-10 min-w-[44px] px-3.5 text-sm font-semibold rounded-[4px] border transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                  style={{
                    borderColor: isActive
                      ? product.accent
                      : isDone
                      ? `${product.accent}88`
                      : "var(--workflow-node-border)",
                    backgroundColor: isActive
                      ? product.accent
                      : isDone
                      ? product.accentSoft
                      : "var(--workflow-canvas-bg)",
                    color: isActive
                      ? "#FFFFFF"
                      : isDone
                      ? "var(--workflow-text)"
                      : "var(--workflow-muted)",
                  }}
                >
                  {String(step.order).padStart(2, "0")}
                </button>
              );
            })}

            <div className="h-6 w-px bg-[var(--workflow-node-border)] mx-1 hidden sm:block" />

            {!isPanelOpen && (
              <Button
                size="md"
                variant="secondary"
                onClick={() => setIsPanelOpen(true)}
                className="text-sm px-4"
                aria-label="Open step detail panel"
              >
                <PanelRightOpen className="w-4 h-4" />
                <span>Details</span>
              </Button>
            )}

            <Button
              size="md"
              variant="secondary"
              onClick={toggleFullscreen}
              className="text-sm px-4"
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
              <span className="hidden md:inline">
                {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              </span>
            </Button>
          </div>
        </div>

        {/* Main Canvas + Synchronized Step Information Side Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-b border-[var(--workflow-node-border)] rounded-b-md overflow-hidden bg-[var(--workflow-canvas-bg)]">
          <div
            className={`${
              isPanelOpen ? "lg:col-span-8" : "lg:col-span-12"
            } ${
              isFullscreen ? "h-[70vh] lg:h-[78vh]" : "h-[580px] sm:h-[640px] lg:h-[690px]"
            } workflow-grid-bg relative`}
          >
            <ReactFlowProvider>
              <WorkflowCanvasInner
                product={product}
                activeStepIndex={activeStepIndex}
                isVertical={isVertical}
                isFullscreen={isFullscreen}
                isPanelOpen={isPanelOpen}
                onSelectStep={handleManualSelectStep}
              />
            </ReactFlowProvider>
          </div>

          {isPanelOpen && (
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[var(--workflow-node-border)] bg-[var(--bg-elevated)] p-4">
              <StepDetailPanel
                product={product}
                step={activeStep}
                stepIndex={activeStepIndex}
                totalSteps={totalSteps}
                onPrev={handlePrev}
                onNext={handleNext}
                onClose={() => setIsPanelOpen(false)}
              />
            </div>
          )}
        </div>
        </div>

        {/* 3. Key Features */}
        <FeatureGrid product={product} sectionId="key-features" />

        {/* 4. Why This Product */}
        <WhyProductSection product={product} sectionId="why-this-product" />
      </div>
    </div>
  );
};
