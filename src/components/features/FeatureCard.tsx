import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FeatureSceneRenderer } from "@/src/components/illustrations/FeatureScenes";
import type { ProductFeature } from "@/src/types/workflow";

interface FeatureCardProps {
  feature: ProductFeature;
  accent: string;
  index: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  feature,
  accent,
  index,
}) => {
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      style={{
        borderColor: isHovered ? accent : "var(--border-subtle)",
        boxShadow: isHovered
          ? `0 14px 30px -14px ${accent}45`
          : "0 4px 16px -8px rgba(0, 0, 0, 0.08)",
      }}
      className="group theme-surface h-full flex flex-col justify-between bg-[var(--bg-secondary)] border rounded-md p-5 transition-all duration-250 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span
            className="text-xs font-bold tracking-[0.12em] tabular-nums"
            style={{ color: accent }}
          >
            FEATURE {String(feature.order).padStart(2, "0")}
          </span>
          <span
            className="w-2 h-2 rounded-full transition-transform duration-250 group-hover:scale-125"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          />
        </div>

        {/* Feature Animated SVG Scene */}
        <div
          className="w-full h-[142px] rounded-[4px] bg-[var(--bg-canvas)] border overflow-hidden p-2.5 mb-4 transition-colors duration-250"
          style={{
            borderColor: isHovered ? `${accent}88` : "var(--border-subtle)",
          }}
        >
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
            <FeatureSceneRenderer
              sceneId={feature.sceneId}
              accent={accent}
              isHovered={isHovered}
            />
          </div>
        </div>

        <h3 className="text-[15px] sm:text-base font-bold text-[var(--text-primary)] leading-snug mb-2">
          {feature.title}
        </h3>

        <p className="text-[13px] leading-[1.65] text-[var(--text-muted)]">
          {feature.description}
        </p>
      </div>
    </motion.article>
  );
};
