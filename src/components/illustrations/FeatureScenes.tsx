import React from "react";
import { useReducedMotion } from "motion/react";
import type { FeatureSceneId } from "@/src/types/workflow";
import { renderGroupAScene } from "@/src/components/illustrations/feature-scenes/GroupAScenes";
import { renderGroupBScene } from "@/src/components/illustrations/feature-scenes/GroupBScenes";

interface FeatureSceneRendererProps {
  sceneId: FeatureSceneId;
  accent: string;
  isHovered?: boolean;
  className?: string;
}

export const FeatureSceneRenderer: React.FC<FeatureSceneRendererProps> = ({
  sceneId,
  accent,
  isHovered = false,
  className = "w-full h-full",
}) => {
  const prefersReduced = useReducedMotion();
  const animateNow = !prefersReduced;

  const scene =
    renderGroupAScene({ sceneId, accent, animateNow, isHovered }) ??
    renderGroupBScene({ sceneId, accent, animateNow, isHovered });

  return <div className={className}>{scene}</div>;
};
