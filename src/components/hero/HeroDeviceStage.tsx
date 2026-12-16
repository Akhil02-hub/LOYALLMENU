'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LaptopFrame, PhoneFrame } from '@/components/ui/DeviceFrames';
import { DigitalMenuPreview } from '@/components/demos/DigitalMenuPreview';
import { LoyaltyCardPreview } from '@/components/demos/LoyaltyCardPreview';
import { WebsitePreview } from '@/components/demos/WebsitePreview';

type MobileSlide = 'menu' | 'loyalty' | 'website';

export function HeroDeviceStage() {
  const [mobileSlide, setMobileSlide] = React.useState<MobileSlide>('menu');
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  // Controlled desktop pointer parallax (clamped to subtle depth shift)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const laptopX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const laptopY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const leftPhoneX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const leftPhoneY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const rightPhoneX = useTransform(smoothX, [-1, 1], [7, -7]);
  const rightPhoneY = useTransform(smoothY, [-1, 1], [5, -5]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="w-full">
      {/* Desktop & Tablet (md+): Layered 3-device architectural composition */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative hidden md:block"
        aria-label="Preview of loyallmenu restaurant software across laptop and two smartphones"
      >
        {/* Subtle architectural frame plate */}
        <div
          className="relative border border-line bg-ivory-subtle px-5 pb-14 pt-6 lg:px-6 lg:pb-16 lg:pt-7"
        >
          {/* Minimal header label inside frame */}
          <div className="mb-4 flex items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.12em] text-muted">
            <span>Product Interfaces</span>
            <span>Sample Preview</span>
          </div>

          <div className="relative mx-auto min-h-[380px] w-full max-w-[660px] lg:min-h-[415px]">
            {/* 1. Laptop — Professional Restaurant Website */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: laptopX, y: laptopY }}
              className="mx-auto w-[84%] max-w-[520px] pt-0"
            >
              <LaptopFrame
                urlLabel="kaverikitchen.example"
                screenClassName="h-[265px] lg:h-[295px]"
              >
                <WebsitePreview compact priority />
              </LaptopFrame>
            </motion.div>

            {/* 2. Left Smartphone — Digital Menu */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: leftPhoneX, y: leftPhoneY }}
              className="absolute bottom-[-36px] left-0 z-10 w-[196px] lg:w-[186px] xl:w-[214px]"
            >
              <div className="animate-float-slow">
                <PhoneFrame
                  urlLabel="kaverikitchen.example"
                  screenClassName="h-[296px] xl:h-[312px]"
                >
                  <DigitalMenuPreview initialCategory="biryani" compact priority />
                </PhoneFrame>
              </div>
            </motion.div>

            {/* 3. Right Smartphone — Digital Loyalty Card */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: rightPhoneX, y: rightPhoneY }}
              className="absolute bottom-[-28px] right-0 z-10 w-[194px] lg:w-[186px] xl:w-[214px]"
            >
              <div className="animate-float-delayed">
                <PhoneFrame
                  urlLabel="roastandco.example"
                  screenClassName="h-[278px] xl:h-[290px]"
                >
                  <LoyaltyCardPreview initialStamps={4} compact />
                </PhoneFrame>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Crisp index strip underneath */}
        <div className="mt-3 flex items-center justify-between gap-4 px-1 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-forest" aria-hidden="true" />
            Digital Menu
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-amberbrand-dark" aria-hidden="true" />
            Restaurant Website
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-charcoal" aria-hidden="true" />
            Loyalty Card
          </span>
        </div>
      </div>

      {/* Mobile (< md): Independently designed, crisp single-device switcher */}
      <div className="md:hidden">
        <div className="border border-line bg-ivory-subtle p-4">
          <div
            className="mb-4 grid grid-cols-3 border border-line-strong bg-white p-0.5"
            role="tablist"
            aria-label="Preview product screens"
          >
            {(
              [
                { id: 'menu', label: 'Menu' },
                { id: 'loyalty', label: 'Loyalty' },
                { id: 'website', label: 'Website' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mobileSlide === item.id}
                onClick={() => setMobileSlide(item.id)}
                className={cn(
                  'min-h-[38px] rounded-[2px] text-xs font-medium transition-colors',
                  mobileSlide === item.id
                    ? 'bg-forest text-ivory'
                    : 'text-muted hover:text-charcoal'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            {mobileSlide === 'menu' && (
              <PhoneFrame
                urlLabel="kaverikitchen.example/menu"
                className="w-full max-w-[270px]"
                screenClassName="h-[340px]"
              >
                <DigitalMenuPreview initialCategory="biryani" compact priority />
              </PhoneFrame>
            )}
            {mobileSlide === 'loyalty' && (
              <PhoneFrame
                urlLabel="roastandco.example/card"
                className="w-full max-w-[270px]"
                screenClassName="h-[290px]"
              >
                <LoyaltyCardPreview initialStamps={4} compact />
              </PhoneFrame>
            )}
            {mobileSlide === 'website' && (
              <div className="w-full max-w-[340px]">
                <LaptopFrame
                  urlLabel="kaverikitchen.example"
                  screenClassName="h-[245px]"
                  showBase={false}
                >
                  <WebsitePreview compact priority />
                </LaptopFrame>
              </div>
            )}
          </div>

          <p className="mt-3 text-center text-[11px] text-muted">
            Sample product interfaces · No app install required for guests
          </p>
        </div>
      </div>
    </div>
  );
}
