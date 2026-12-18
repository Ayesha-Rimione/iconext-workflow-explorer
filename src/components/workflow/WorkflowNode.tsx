import React, { memo } from "react";
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import { Check, CircleDot, Clock, User } from "lucide-react";
import { StepSceneRenderer } from "@/src/components/illustrations/StepScenes";
import type { WorkflowStep } from "@/src/types/workflow";

export type StepSequenceStatus = "completed" | "active" | "upcoming";

export interface WorkflowNodeData extends Record<string, unknown> {
  step: WorkflowStep;
  accent: string;
  status: StepSequenceStatus;
  isVertical: boolean;
  onSelectStep: (orderIndex: number) => void;
}

export type WorkflowFlowNode = Node<WorkflowNodeData, "workflowStep">;

export const WorkflowNode: React.FC<NodeProps<WorkflowFlowNode>> = memo(
  ({ data }) => {
    const { step, accent, status, isVertical, onSelectStep } = data;
    const isActive = status === "active";
    const isCompleted = status === "completed";

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelectStep(step.order - 1)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectStep(step.order - 1);
          }
        }}
        aria-label={`Step ${step.order}: ${step.title} (${status})`}
        style={{
          backgroundColor: isActive
            ? `color-mix(in srgb, ${accent} 10%, var(--workflow-node-bg))`
            : isCompleted
            ? `color-mix(in srgb, ${accent} 5%, var(--workflow-node-bg))`
            : "var(--workflow-node-bg)",
          borderColor: isActive
            ? accent
            : isCompleted
            ? `${accent}88`
            : "var(--workflow-node-border)",
          borderWidth: isActive ? "2px" : "1px",
          boxShadow: isActive
            ? `0 0 0 2px ${accent}40, 0 20px 38px -14px ${accent}48`
            : "0 8px 20px -6px rgba(0, 0, 0, 0.12)",
        }}
        className={`w-[356px] min-w-[356px] min-h-[376px] flex flex-col justify-between rounded-md theme-surface transition-all duration-300 p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] ${
          status === "upcoming" ? "opacity-95 hover:opacity-100" : "opacity-100"
        }`}
      >
        <Handle
          type="target"
          position={isVertical ? Position.Top : Position.Left}
          className="!w-3.5 !h-3.5 !border-2"
          style={{
            background: isActive || isCompleted ? accent : "var(--workflow-muted)",
            borderColor: "var(--workflow-node-bg)",
          }}
        />

        <div>
          {/* Top Row: Step Number + Demonstration Status */}
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span
              className="text-[14px] font-bold tabular-nums tracking-wider"
              style={{
                color: isActive || isCompleted ? accent : "var(--workflow-muted)",
              }}
            >
              STEP {String(step.order).padStart(2, "0")}
            </span>

            <span
              className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap"
              style={{
                color: isActive
                  ? accent
                  : isCompleted
                  ? "var(--workflow-text)"
                  : "var(--workflow-muted)",
              }}
            >
              {isCompleted && <Check className="w-4 h-4" style={{ color: accent }} />}
              {isActive && <CircleDot className="w-4 h-4" style={{ color: accent }} />}
              {status === "upcoming" && (
                <Clock className="w-4 h-4 text-[var(--workflow-muted)]" />
              )}
              <span>
                {isActive ? "Active" : isCompleted ? "Completed" : "Upcoming"}
              </span>
            </span>
          </div>

          {/* Animated Business Process Illustration */}
          <div
            className="w-full h-[150px] rounded-[4px] bg-[var(--workflow-canvas-bg)] border overflow-hidden mb-4 p-2"
            style={{
              borderColor: isActive ? `${accent}77` : "var(--workflow-node-border)",
            }}
          >
            <StepSceneRenderer
              sceneId={step.illustration}
              accent={accent}
              isActive={isActive}
              isCompleted={isCompleted}
            />
          </div>

          {/* Step Title */}
          <h4 className="text-[18px] font-bold text-[var(--workflow-text)] leading-snug mb-2">
            {step.shortTitle}
          </h4>

          {/* Step Description */}
          <p className="text-[15px] leading-[1.55] text-[var(--workflow-muted)]">
            {step.description}
          </p>
        </div>

        {/* Responsible Actor ONLY when documented */}
        {step.actor && (
          <div
            className="mt-3.5 pt-3 border-t flex items-center gap-2 text-[13px] text-[var(--workflow-muted)]"
            style={{ borderColor: "var(--workflow-node-border)" }}
          >
            <User className="w-4 h-4 shrink-0" style={{ color: accent }} />
            <span className="truncate font-medium text-[var(--workflow-text)] opacity-85">
              {step.actor}
            </span>
          </div>
        )}

        <Handle
          type="source"
          position={isVertical ? Position.Bottom : Position.Right}
          className="!w-3.5 !h-3.5 !border-2"
          style={{
            background: isCompleted ? accent : "var(--workflow-muted)",
            borderColor: "var(--workflow-node-bg)",
          }}
        />
      </div>
    );
  }
);

WorkflowNode.displayName = "WorkflowNode";
