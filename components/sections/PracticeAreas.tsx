'use client';

import { motion } from 'framer-motion';
import {
  Scale, ShieldCheck, Briefcase, Building2, Landmark, Home,
  ArrowRight, LucideIcon
} from 'lucide-react';
import { PRACTICE_AREAS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { cardVariants } from '@/lib/motion';

const iconMap: Record<string, LucideIcon> = {
  Scale, ShieldCheck, Briefcase, Building2, Landmark, Home,
};

export function PracticeAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="section-py"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Áreas de Atuação"
          title={<>Expertise Jurídica <em className="font-serif italic not-italic" style={{ color: 'var(--color-gold)' }}>Abrangente</em></>}
          subtitle="Atuamos com profundidade e rigor técnico nas principais vertentes do direito, oferecendo soluções jurídicas sob medida para cada caso."
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          role="list"
        >
          {PRACTICE_AREAS.map((area, i) => {
            const Icon = iconMap[area.icon];
            return (
              <motion.div
                key={area.id}
                role="listitem"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={cardVariants}
              >
                <Card
                  as="article"
                  interactive
                  aria-label={area.title}
                  className="group relative flex flex-col h-full overflow-hidden"
                >
                  {/* Background accent on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: 'radial-gradient(ellipse at top left, rgba(201,168,76,0.04), transparent 60%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Icon */}
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-lg mb-6 shrink-0"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                  >
                    {Icon && <Icon className="w-5 h-5" style={{ color: 'var(--color-gold)' }} strokeWidth={1.5} />}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3
                      className="font-serif font-semibold mb-4 text-xl"
                      style={{ color: 'var(--color-text-1)' }}
                    >
                      {area.title}
                    </h3>
                    <p className="prose-body-sm mb-5">
                      {area.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {area.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-1 rounded text-xs"
                          style={{
                            background: 'rgba(201,168,76,0.06)',
                            color: 'var(--color-text-3)',
                            border: '1px solid rgba(201,168,76,0.08)',
                          }}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Link */}
                  <a
                    href="#contato"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 pt-5 mt-auto"
                    style={{
                      color: 'var(--color-gold)',
                      borderTop: '1px solid var(--color-border-2)',
                    }}
                    aria-label={`Solicitar consulta sobre ${area.title}`}
                  >
                    Solicitar consulta
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
