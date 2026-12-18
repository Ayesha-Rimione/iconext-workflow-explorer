import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Navbar, type NavTarget } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { DollyGallery } from "@/src/components/DollyGallery";
import { ProductDirectory } from "@/src/components/ProductDirectory";
import { WorkflowExplorer } from "@/src/components/workflow/WorkflowExplorer";
import { AboutSection } from "@/src/components/AboutSection";
import { Footer } from "@/src/components/Footer";
import { Button } from "@/src/components/ui/button";
import { WORKFLOW_PRODUCTS, getProductBySlug } from "@/src/data/workflows";
import type { ProductSlug } from "@/src/types/workflow";

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const prefersReduced = useReducedMotion();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [featuredProductSlug, setFeaturedProductSlug] =
    useState<ProductSlug>("ezbooking");

  const navigateToPath = useCallback((path: string, scrollTop = true) => {
    const normalized = normalizePath(path);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, "", normalized);
    }
    setCurrentPath(normalized);
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openProductWorkflow = useCallback(
    (slug: ProductSlug) => {
      navigateToPath(`/workflows/${slug}`, true);
    },
    [navigateToPath]
  );

  const scrollToElement = (id: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const handleNavbarNavigate = (target: NavTarget) => {
    if (target === "overview") {
      navigateToPath("/", true);
      return;
    }
    if (target === "products") {
      navigateToPath("/products", true);
      return;
    }
    if (target === "explorer") {
      if (currentPath === "/") {
        scrollToElement("featured-workflow-explorer");
      } else if (!currentPath.startsWith("/workflows/")) {
        openProductWorkflow("ezbooking");
      }
      return;
    }
    if (target === "about") {
      if (currentPath !== "/") {
        navigateToPath("/", false);
      }
      scrollToElement("about-iconext");
    }
  };

  const workflowMatch = currentPath.match(/^\/workflows\/([a-z0-9-]+)$/);
  const matchedProduct = workflowMatch
    ? getProductBySlug(workflowMatch[1])
    : undefined;
  const isProductsRoute = currentPath === "/products";
  const isWorkflowRoute = Boolean(workflowMatch && matchedProduct);

  const featuredProduct =
    getProductBySlug(featuredProductSlug) ?? WORKFLOW_PRODUCTS[1];

  return (
    <div className="min-h-screen flex flex-col theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavbarNavigate}
        onOpenExplorer={() => {
          if (currentPath === "/") {
            scrollToElement("featured-workflow-explorer");
          } else {
            openProductWorkflow("ezbooking");
          }
        }}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {isWorkflowRoute && matchedProduct ? (
            <motion.div
              key={`workflow-${matchedProduct.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="theme-surface bg-[var(--bg-primary)] py-10 lg:py-14 px-6 md:px-10 lg:px-12"
            >
              <div className="mx-auto max-w-[1440px] mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => navigateToPath("/", true)}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Overview</span>
                  </Button>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => navigateToPath("/products", true)}
                    className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    Products
                  </button>
                  <span aria-hidden="true">/</span>
                  <span style={{ color: matchedProduct.accent }} className="font-semibold">
                    {matchedProduct.name}
                  </span>
                </div>

                <span className="text-xs text-[var(--text-muted)] tabular-nums">
                  {matchedProduct.workflowSteps.length} documented stages
                </span>
              </div>

              <WorkflowExplorer
                product={matchedProduct}
                onChangeProduct={openProductWorkflow}
                showProductSwitcher={true}
                sectionLabel="DEDICATED PRODUCT WORKFLOW"
              />
            </motion.div>
          ) : isProductsRoute ? (
            <motion.div
              key="products-page"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="theme-surface bg-[var(--bg-primary)] border-b border-[var(--border-subtle)] py-10 px-6 md:px-10 lg:px-12">
                <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#FF8500] mb-2">
                      ICONEXT / PRODUCT SUITE
                    </p>
                    <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                      All Eight Enterprise Products
                    </h1>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigateToPath("/", true)}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Overview</span>
                  </Button>
                </div>
              </div>
              <DollyGallery onSelectProduct={openProductWorkflow} />
              <ProductDirectory onSelectProduct={openProductWorkflow} />
            </motion.div>
          ) : (
            <motion.div
              key="home-overview"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* 1. Animated Grid Rise Hero */}
              <HeroSection
                onSelectProduct={openProductWorkflow}
                onExploreWorkflows={() =>
                  scrollToElement("featured-workflow-explorer")
                }
                onViewProducts={() => scrollToElement("products-gallery")}
              />

              {/* 2. Interactive 3D Dolly Gallery */}
              <DollyGallery onSelectProduct={openProductWorkflow} />

              {/* 3. Accessible Product Directory */}
              <ProductDirectory onSelectProduct={openProductWorkflow} />

              {/* 4. Featured Animated EZBooking Workflow */}
              <section
                id="featured-workflow-explorer"
                className="theme-surface bg-[var(--bg-primary)] text-[var(--text-primary)] py-16 lg:py-24 px-6 md:px-10 lg:px-12 border-b border-[var(--border-subtle)]"
              >
                <WorkflowExplorer
                  product={featuredProduct}
                  onChangeProduct={(slug) => setFeaturedProductSlug(slug)}
                  showProductSwitcher={true}
                  sectionLabel="FEATURED ANIMATED WORKFLOW"
                />
              </section>

              {/* 5. Short Visual Exploration & About ICONEXT Section */}
              <AboutSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onSelectProduct={openProductWorkflow}
        onNavigateHome={() => navigateToPath("/", true)}
        onNavigateProducts={() => navigateToPath("/products", true)}
      />
    </div>
  );
}
