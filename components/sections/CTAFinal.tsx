'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Calendar, Award, Shield, Lock } from 'lucide-react';
import { CONTACT } from '@/lib/constants';
import { EASE_OUT } from '@/lib/motion';

const TRUST_ITEMS = [
  { icon: Award, label: 'OAB Certificado' },
  { icon: Shield, label: 'Ética Profissional' },
  { icon: Lock, label: 'Sigilo Absoluto' },
];

export function CTAFinal() {
  return (
    <section
      aria-label="Chamada para ação"
      className="section-py-compact relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #6B1212 0%, #8B1A1A 40%, #5A0F0F 100%)',
      }}
    >
      {/* Decorative elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(201,168,76,0.12) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)' }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-center max-w-2xl mx-auto"
        >
          <p
            className="eyebrow eyebrow-light mb-5"
            style={{ justifyContent: 'center' }}
          >
            Próximo passo
          </p>

          <h2 className="section-title section-title-light mb-6">
            Pronto para defender seus direitos?
          </h2>

          <p className="section-subtitle section-subtitle-light mx-auto mb-12">
            Agende uma consulta confidencial com nossa equipe. Analisamos seu caso com atenção e apresentamos a melhor estratégia jurídica — sem compromisso.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              id="cta-final-whatsapp"
            >
              <MessageCircle className="w-4 h-4" />
              Falar no WhatsApp
            </a>
            <a href="#contato" className="btn btn-ghost" id="cta-final-consulta">
              <Calendar className="w-4 h-4" />
              Agendar Consulta
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4" style={{ color: 'var(--color-gold-light)' }} strokeWidth={1.5} />
                <span className="text-sm" style={{ color: 'rgba(240,235,227,0.6)' }}>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
