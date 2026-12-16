'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { HeroDeviceStage } from './HeroDeviceStage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-line bg-ivory pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-14"
      aria-labelledby="hero-heading"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left column — Core message */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6 xl:col-span-5"
          >
            <p className="inline-flex items-center gap-2 border border-line-strong bg-white px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-amberbrand" aria-hidden="true" />
              {BRAND.category}
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-display-xl font-semibold text-charcoal"
            >
              {BRAND.heroHeading}
            </h1>

            <p className="mt-5 max-w-[34rem] text-[1rem] leading-[1.68] text-muted sm:text-[1.0625rem]">
              {BRAND.heroSupporting}
            </p>

            <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/#solutions" size="lg">
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/#demo-centre" variant="secondary" size="lg">
                View Live Demo
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-8 border-t border-line pt-5">
              <p className="text-[0.875rem] font-medium text-charcoal">
                {BRAND.heroFootnote}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Digital Menu · Loyalty Card · Menu + Loyalty Combo · Full Website — browser-based,
                transparent INR pricing.
              </p>
            </div>
          </motion.div>

          {/* Right column — Three-device interactive interface composition */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <HeroDeviceStage />
          </div>
        </div>
      </Container>
    </section>
  );
}
