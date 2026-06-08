'use client';

import { motion } from 'framer-motion';
import { sectionHeaderFadeUp } from '@/lib/motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  titleId?: string;
  spacing?: 'default' | 'compact';
  /** @deprecated Use `align` instead */
  centered?: boolean;
  align?: 'center' | 'left';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  titleId,
  spacing = 'default',
  centered,
  align,
  light = false,
  className = '',
}: SectionHeaderProps) {
  const resolvedAlign = align ?? (centered === false ? 'left' : 'center');
  const isCentered = resolvedAlign === 'center';
  const isCompact = spacing === 'compact';

  return (
    <div
      className={`${isCentered ? 'text-center' : 'text-left'} ${isCompact ? 'section-header-compact' : ''} ${className}`}
      style={isCompact ? undefined : { marginBottom: 'var(--header-mb)' }}
    >
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        custom={0}
        variants={sectionHeaderFadeUp}
        className={`eyebrow mb-4${light ? ' eyebrow-light' : ''}`}
        style={{ justifyContent: isCentered ? 'center' : 'flex-start' }}
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        id={titleId}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        custom={1}
        variants={sectionHeaderFadeUp}
        className={`section-title ${subtitle ? 'mb-6' : 'mb-5'}${light ? ' section-title-light' : ''}`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          custom={2}
          variants={sectionHeaderFadeUp}
          className={`section-subtitle${light ? ' section-subtitle-light' : ''}`}
          style={{ margin: isCentered ? '0 auto' : undefined }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
