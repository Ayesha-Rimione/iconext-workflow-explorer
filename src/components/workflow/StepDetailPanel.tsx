import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, FileText, UserCheck, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { StepSceneRenderer } from "@/src/components/illustrations/StepScenes";
import type { WorkflowProduct, WorkflowStep } from "@/src/types/workflow";

interface StepDetailPanelProps {
  product: WorkflowProduct;
  step: WorkflowStep;
  stepIndex: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  onClose?: () => void;
}

export const StepDetailPanel: React.FC<StepDetailPanelProps> = ({
  product,
  step,
  stepIndex,
  totalSteps,
  onPrev,
  onNext,
  onClose,
}) => {
  const prefersReduced = useReducedMotion();
  const prevStep = stepIndex > 0 ? product.workflowSteps[stepIndex - 1] : null;
  const nextStep =
    stepIndex < totalSteps - 1 ? product.workflowSteps[stepIndex + 1] : null;

  return (
    <aside
      aria-label="Workflow step details"
      className="theme-surface bg-[var(--workflow-canvas-secondary)] border border-[var(--workflow-node-border)] rounded-md p-6 flex flex-col justify-between h-full"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <p
                className="text-[13px] font-bold tracking-[0.12em] tabular-nums"
                style={{ color: product.accent }}
              >
                STEP {String(step.order).padStart(2, "0")} OF{" "}
                {String(totalSteps).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 text-[20px] font-bold text-[var(--workflow-text)] leading-snug">
                {step.title}
              </h3>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close step detail panel"
                className="p-2 rounded-[4px] text-[var(--workflow-muted)] hover:text-[var(--workflow-text)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Enlarged Step Visual Illustration */}
          <div
            className="w-full h-[186px] rounded-[4px] bg-[var(--workflow-canvas-bg)] border overflow-hidden p-3"
            style={{ borderColor: `${product.accent}66` }}
          >
            <StepSceneRenderer
              sceneId={step.illustration}
              accent={product.accent}
              isActive={true}
              isCompleted={false}
            />
          </div>

          {/* Step Description */}
          <div>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[var(--workflow-muted)] mb-2">
              STAGE DESCRIPTION
            </p>
            <p className="text-[15px] leading-[1.65] text-[var(--workflow-text)] opacity-95">
              {step.description}
            </p>
          </div>

          {/* Responsible Actor (strictly from source documentation) */}
          <div
            className="pt-3.5 border-t"
            style={{ borderColor: "var(--workflow-node-border)" }}
          >
            <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-[var(--workflow-muted)] mb-1.5">
              <UserCheck className="w-4 h-4" style={{ color: product.accent }} />
              <span>RESPONSIBLE ACTOR</span>
            </div>
            <p className="text-[14px] font-medium text-[var(--workflow-text)]">
              {step.actor ?? "Not specified in source documentation"}
            </p>
          </div>

          {/* Visual Focus Note */}
          <div
            className="pt-3.5 border-t"
            style={{ borderColor: "var(--workflow-node-border)" }}
          >
            <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-[var(--workflow-muted)] mb-1.5">
              <FileText className="w-4 h-4" style={{ color: product.accent }} />
              <span>VISUAL PROCESS FOCUS</span>
            </div>
            <p className="text-[14px] text-[var(--workflow-muted)] leading-relaxed">
              {step.visualFocus}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Previous & Next Documented Steps */}
      <div
        className="mt-6 pt-4 border-t space-y-3"
        style={{ borderColor: "var(--workflow-node-border)" }}
      >
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            size="md"
            onClick={onPrev}
            disabled={!prevStep}
            className="justify-start text-[13px] px-3"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {prevStep ? `0${prevStep.order}. ${prevStep.shortTitle}` : "First step"}
            </span>
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={onNext}
            disabled={!nextStep}
            className="justify-end text-[13px] px-3"
          >
            <span className="truncate">
              {nextStep ? `0${nextStep.order}. ${nextStep.shortTitle}` : "Final step"}
            </span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </Button>
        </div>

        <p className="text-[12px] text-[var(--workflow-muted)] truncate">
          Source: {product.sourceReference}
        </p>
      </div>
    </aside>
  );
};
