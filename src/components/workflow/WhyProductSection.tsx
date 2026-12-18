import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import type { WorkflowProduct } from "@/src/types/workflow";

interface WhyProductSectionProps {
  product: WorkflowProduct;
  sectionId?: string;
}

export const WhyProductSection: React.FC<WhyProductSectionProps> = ({
  product,
  sectionId = "why-this-product",
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="scroll-mt-24 pt-12 lg:pt-16"
    >
      <div className="theme-surface bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-md p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[var(--border-subtle)]">
          <div className="max-w-3xl">
            <p
              className="text-xs font-bold tracking-[0.16em] mb-2"
              style={{ color: product.accent }}
            >
              WHY THIS PRODUCT
            </p>
            <h2
              id={`${sectionId}-heading`}
              className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-2.5"
            >
              {product.whyProduct.headline}
            </h2>
            <p className="text-sm leading-[1.7] text-[var(--text-muted)]">
              {product.whyProduct.overview}
            </p>
          </div>

          <div className="text-xs text-[var(--text-muted)] shrink-0">
            <span className="block font-semibold text-[var(--text-primary)]">
              {product.category}
            </span>
            <span className="tabular-nums">
              {product.workflowSteps.length} workflow stages · {product.keyFeatures.length} key features
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {product.whyProduct.points.map((point, idx) => (
            <motion.div
              key={point.title}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.28, delay: idx * 0.06 }}
              className="theme-surface bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-[5px] p-5"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <CheckCircle2
                  className="w-4 h-4 shrink-0"
                  style={{ color: product.accent }}
                />
                <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {point.title}
                </h3>
              </div>
              <p className="text-[13px] leading-[1.65] text-[var(--text-muted)]">
                {point.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
