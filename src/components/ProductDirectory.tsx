import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  ProductIcon,
  ProductIllustration,
} from "@/src/components/illustrations/ProductIllustrations";
import { WORKFLOW_PRODUCTS } from "@/src/data/workflows";
import type { ProductSlug } from "@/src/types/workflow";

interface ProductDirectoryProps {
  onSelectProduct: (slug: ProductSlug) => void;
  title?: string;
  subtitle?: string;
}

export const ProductDirectory: React.FC<ProductDirectoryProps> = ({
  onSelectProduct,
  title = "Complete Product Directory",
  subtitle = "Accessible index of all eight ICONEXT enterprise software systems and their documented operational workflows.",
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="product-directory"
      className="theme-surface bg-[var(--bg-elevated)] text-[var(--text-primary)] py-16 lg:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#FF6B00] mb-3">
            ENTERPRISE SUITE DIRECTORY
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h2>
          <p className="text-sm leading-[1.65] text-[var(--text-muted)]">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_PRODUCTS.map((product, idx) => (
            <motion.button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product.id)}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group text-left theme-surface bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] rounded-md p-5 flex flex-col justify-between transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-[4px] flex items-center justify-center border"
                      style={{
                        backgroundColor: product.accentSoft,
                        borderColor: `${product.accent}66`,
                      }}
                    >
                      <ProductIcon
                        slug={product.id}
                        className="w-4 h-4"
                        style={{ color: product.accent }}
                      />
                    </span>
                    <span className="text-xs text-[var(--text-muted)] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                {/* Theme-adapted SVG product illustration frame */}
                <div className="w-full aspect-[14/9] rounded-[4px] bg-[var(--bg-primary)] border border-[var(--border-subtle)] overflow-hidden mb-4">
                  <ProductIllustration
                    slug={product.id}
                    accent={product.accent}
                    active={false}
                  />
                </div>

                <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight mb-1">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-[var(--text-primary)] opacity-85 mb-2">
                  {product.description}
                </p>
                <p className="text-[15px] leading-[1.6] text-[var(--text-muted)] line-clamp-3">
                  {product.summary}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="tabular-nums">
                  {product.workflowSteps.length} documented steps
                </span>
                <span
                  className="font-semibold group-hover:underline"
                  style={{ color: product.accent }}
                >
                  Open workflow
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
