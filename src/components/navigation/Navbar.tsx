'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { PRIMARY_NAV } from '@/config/navigation';
import { BRAND } from '@/config/brand';
import { cn } from '@/lib/utils';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useEnquiry } from '@/components/forms/EnquiryContext';
import { MobileMenu } from './MobileMenu';

const OBSERVED_SECTIONS = ['solutions', 'how-it-works', 'pricing', 'faq'] as const;

export function Navbar() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>('top');

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const handleScrollSpy = () => {
      if (window.scrollY < 260) {
        setActiveSection('top');
        return;
      }
      const offset = 150;
      let current = 'top';
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [pathname]);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = React.useCallback(
    (href: string, sectionId?: string) => {
      if (pathname === '/') {
        if (sectionId && activeSection === sectionId) return true;
        return false;
      }
      if (href === '/') return false;
      if (href.startsWith('/#')) return false;
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname, activeSection]
  );

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-editorial',
          scrolled
            ? 'border-line bg-ivory/95 backdrop-blur-md'
            : 'border-transparent bg-ivory'
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[70px]">
            <Link
              href="/"
              className="shrink-0 py-1 focus-visible:rounded-[2px]"
              aria-label={`${BRAND.name} — Home`}
            >
              <BrandLogo />
            </Link>

            <nav className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2" aria-label="Primary navigation">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.href, item.sectionId);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative px-2.5 py-2 text-[0.84rem] font-medium whitespace-nowrap transition-colors xl:px-3 xl:text-[0.875rem]',
                      active ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        'absolute inset-x-2.5 bottom-0.5 h-[1.5px] bg-amberbrand transition-opacity duration-200 xl:inset-x-3',
                        active ? 'opacity-100' : 'opacity-0'
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
              <ButtonLink href="/solutions" variant="secondary" size="sm">
                Explore Products
              </ButtonLink>
              <Button size="sm" onClick={() => openEnquiry('menu-loyalty-combo')}>
                Get Started
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-line-strong bg-white text-charcoal transition-colors hover:border-forest hover:text-forest lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onGetStarted={() => openEnquiry('menu-loyalty-combo')}
        isActive={isActive}
      />
    </>
  );
}
