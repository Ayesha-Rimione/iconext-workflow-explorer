import React from "react";
import { FeatureCard } from "@/src/components/features/FeatureCard";
import type { WorkflowProduct } from "@/src/types/workflow";

interface FeatureGridProps {
  product: WorkflowProduct;
  sectionId?: string;
}

export const FeatureGrid: React.FC<FeatureGridProps> = ({
  product,
  sectionId = "key-features",
}) => {
  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="scroll-mt-24 pt-12 lg:pt-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[var(--border-subtle)]">
        <div>
          <p
            className="text-xs font-bold tracking-[0.16em] mb-2"
            style={{ color: product.accent }}
          >
            KEY FEATURES
          </p>
          <h2
            id={`${sectionId}-heading`}
            className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            {product.name} — Core Capabilities
          </h2>
        </div>

        <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
          {product.keyFeatures.length} documented features
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {product.keyFeatures.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            accent={product.accent}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};
