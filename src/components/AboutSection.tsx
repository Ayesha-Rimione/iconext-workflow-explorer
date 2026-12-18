import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { PlayCircle, GitBranch, Layers } from "lucide-react";

export const AboutSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const pillars = [
    {
      index: "01",
      icon: PlayCircle,
      title: "Sequential Visual Storytelling",
      description:
        "Instead of static flowcharts or dense documentation walls, each ICONEXT module animates step by step so stakeholders see how requests, documents, and goods progress.",
    },
    {
      index: "02",
      icon: GitBranch,
      title: "Faithful to Documented Processes",
      description:
        "All eight enterprise products and thirty-eight workflow stages reflect ICONEXT product documentation without invented approval branches or synthetic metrics.",
    },
    {
      index: "03",
      icon: Layers,
      title: "Interactive Inspection & Playback",
      description:
        "Pause at any stage, jump directly to a workflow node, inspect documented actors, or run continuous playback to walk teams through operational handoffs.",
    },
  ];

  return (
    <section
      id="about-iconext"
      className="theme-surface bg-[var(--bg-elevated)] text-[var(--text-primary)] py-16 lg:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF6B00] mb-3">
              ABOUT ICONEXT WORKFLOW EXPLORER
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-4"
              style={{ textWrap: "balance" }}
            >
              Understanding Enterprise Operations Through Motion
            </h2>
            <p className="text-sm leading-[1.7] text-[var(--text-muted)]">
              ICONEXT enterprise software connects document repositories, fleet
              scheduling, approval routing, human resources, warehouse inventory,
              electronic tax compliance, learning delivery, and workforce attendance
              into clear, structured operational flows.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.index}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="theme-surface bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-md p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-[#FF6B00] tabular-nums">
                        {item.index}.
                      </span>
                      <Icon className="w-4 h-4 text-[var(--text-muted)]" />
                    </div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-[1.65] text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
