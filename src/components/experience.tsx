"use client";

import { motion } from "framer-motion";
import { Calendar, Building2 } from "lucide-react";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements?: string[];
}

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="py-20 relative">
      <div className="flex flex-col gap-4 mb-16">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-medium tracking-wider uppercase text-sm"
        >
          Career Path
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold tracking-tight"
        >
          Professional Experience
        </motion.h2>
      </div>

      <div className="relative border-l-2 border-border/50 ml-4 md:ml-10 space-y-16">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-background border-4 border-primary shadow-lg shadow-primary/20" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <h3 className="text-2xl font-bold">{exp.position}</h3>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium w-fit">
                <Calendar className="w-4 h-4" />
                {exp.period}
              </span>
            </div>

            <div className="flex items-center gap-2 mb-6 text-lg font-medium text-muted-foreground">
              <Building2 className="w-5 h-5 text-primary" />
              {exp.company}
            </div>

            <div className="p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-colors shadow-sm">
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {exp.description}
              </p>

              {exp.achievements && (
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm md:text-base">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-foreground/80">{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
