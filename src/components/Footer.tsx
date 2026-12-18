import React from "react";
import { BrandLogo } from "@/src/components/BrandLogo";
import { WORKFLOW_PRODUCTS, TOTAL_DOCUMENTED_STEPS } from "@/src/data/workflows";
import type { ProductSlug } from "@/src/types/workflow";

interface FooterProps {
  onSelectProduct: (slug: ProductSlug) => void;
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectProduct,
  onNavigateHome,
  onNavigateProducts,
}) => {
  return (
    <footer className="theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)] py-14 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              aria-label="ICONEXT Home"
              className="inline-flex items-center mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] rounded-[5px]"
            >
              <BrandLogo variant="footer" />
            </a>
            <p className="text-xs leading-[1.7] text-[var(--text-muted)] max-w-md mb-4">
              ICONEXT Workflow Explorer — interactive visual documentation for eight
              enterprise software solutions and {TOTAL_DOCUMENTED_STEPS} documented
              workflow stages.
            </p>
            <div className="flex items-center gap-4 text-xs text-[var(--text-primary)]">
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Overview
              </button>
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                ·
              </span>
              <button
                type="button"
                onClick={onNavigateProducts}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                All Products
              </button>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#F58220] mb-4">
              DOCUMENTED PRODUCT WORKFLOWS
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {WORKFLOW_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="text-left text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors py-1 cursor-pointer flex items-center gap-2"
                >
                  <span
                    className="w-2 h-2 rounded-xs shrink-0"
                    style={{ backgroundColor: product.accent }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{product.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[var(--text-muted)]">
          <span>ICONEXT Enterprise Software Workflow Explorer</span>
          <span>8 Enterprise Solutions · 38 Documented Stages</span>
        </div>
      </div>
    </footer>
  );
};
