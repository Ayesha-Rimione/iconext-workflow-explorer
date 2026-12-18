import React from "react";
import { BaseEdge, getSmoothStepPath, type EdgeProps, type Edge } from "@xyflow/react";

export interface WorkflowEdgeData extends Record<string, unknown> {
  accent: string;
  state: "completed" | "active" | "upcoming";
}

export type WorkflowFlowEdge = Edge<WorkflowEdgeData, "workflowEdge">;

export const WorkflowEdge: React.FC<EdgeProps<WorkflowFlowEdge>> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}) => {
  const accent = data?.accent ?? "#FF8500";
  const state = data?.state ?? "upcoming";

  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 12,
  });

  const isHighlighted = state === "active" || state === "completed";
  const strokeColor = isHighlighted ? accent : "var(--workflow-edge)";
  const markerId = `wf-arrow-${id.replace(/[^a-zA-Z0-9_-]/g, "_")}`;

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 12 12"
          refX="10"
          refY="6"
          markerWidth={state === "active" ? 9 : 8}
          markerHeight={state === "active" ? 9 : 8}
          orient="auto-start-reverse"
          markerUnits="strokeWidth"
        >
          <path d="M 1 1.5 L 11 6 L 1 10.5 z" fill={strokeColor} />
        </marker>
      </defs>

      {state === "active" && (
        <path
          d={edgePath}
          fill="none"
          stroke={accent}
          strokeWidth={9}
          strokeOpacity={0.22}
        />
      )}

      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={`url(#${markerId})`}
        style={{
          stroke: strokeColor,
          strokeWidth: state === "active" ? 3.2 : isHighlighted ? 2.4 : 2,
          strokeDasharray: state === "upcoming" ? "7 6" : undefined,
          transition: "stroke 250ms ease, stroke-width 250ms ease",
        }}
      />

      {state === "active" && (
        <path
          d={edgePath}
          fill="none"
          stroke="var(--workflow-text)"
          strokeOpacity={0.35}
          strokeWidth={2}
          className="workflow-edge-dash"
        />
      )}

      {isHighlighted && (
        <circle r={state === "active" ? 5.5 : 4} fill={accent}>
          <animateMotion
            dur={state === "active" ? "1.35s" : "2.6s"}
            repeatCount="indefinite"
            path={edgePath}
          />
        </circle>
      )}
    </g>
  );
};
