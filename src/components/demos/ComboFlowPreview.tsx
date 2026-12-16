'use client';

import * as React from 'react';
import { CheckCircle2, Loader2, RotateCcw, ShieldCheck } from 'lucide-react';
import { PhoneFrame } from '@/components/ui/DeviceFrames';
import { QrCodeGraphic } from '@/components/ui/QrCodeGraphic';
import { Button } from '@/components/ui/Button';
import { DigitalMenuPreview } from './DigitalMenuPreview';

export function ComboFlowPreview() {
  const [stamps, setStamps] = React.useState(4);
  const [redeemed, setRedeemed] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'menu' | 'loyalty'>('menu');
  const [verifying, setVerifying] = React.useState(false);
  const [lastEvent, setLastEvent] = React.useState(
    'Guest scanned the single table QR once. Menu and loyalty share one browser session.'
  );

  const triggerStaffVerify = () => {
    if (verifying || redeemed || stamps >= 6) return;
    setVerifying(true);
    setLastEvent('Staff dashboard confirming completed purchase (demo)…');

    setTimeout(() => {
      const next = Math.min(6, stamps + 1);
      setStamps(next);
      setActiveTab('loyalty');
      setVerifying(false);
      setLastEvent(
        next >= 6
          ? 'Verified (demo). Backend credited stamp 6/6 — reward unlocked without a second QR scan.'
          : `Verified (demo). Duplicate check passed. Backend credited stamp ${next}/6 automatically.`
      );
    }, 360);
  };

  const triggerRedeem = () => {
    if (verifying || stamps < 6 || redeemed) return;
    setRedeemed(true);
    setActiveTab('loyalty');
    setLastEvent('Reward verified and marked redeemed by staff (demo).');
  };

  const handleReset = () => {
    setStamps(4);
    setRedeemed(false);
    setActiveTab('menu');
    setLastEvent('Demo reset. Switch between Menu and Loyalty inside the same phone browser.');
  };

  return (
    <div className="grid items-center gap-6 md:grid-cols-12">
      {/* Connected Phone Mockup */}
      <div className="flex justify-center md:col-span-6">
        <PhoneFrame
          urlLabel="kaverikitchen.example/qr"
          darkSurface
          className="w-full max-w-[300px]"
          screenClassName="h-[495px]"
        >
          <DigitalMenuPreview
            initialCategory="beverages"
            connectedLoyalty={{
              stamps,
              redeemed,
              activeTab,
              onTabChange: setActiveTab,
            }}
          />
        </PhoneFrame>
      </div>

      {/* Single QR + Staff Verification Demo Panel */}
      <div className="space-y-4 md:col-span-6">
        <div className="border border-ivory/15 bg-forest-deep p-5">
          <div className="flex items-center gap-4">
            <div className="shrink-0 bg-ivory p-2.5 text-forest">
              <QrCodeGraphic className="h-14 w-14" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
                One Table QR · Sample
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ivory">
                Scan once for menu &amp; loyalty
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                No second loyalty QR code on the counter. The phone opens both in one browser tab.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-ivory/15 bg-forest-deep p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Staff Verification Simulator · Demo
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[11px] text-ivory/70 transition-colors hover:text-ivory"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ivory/80">
            Test how an authorised staff confirmation updates the guest&apos;s card automatically
            without manually issuing a stamp.
          </p>

          <div className="mt-4">
            {stamps < 6 && !redeemed ? (
              <Button
                variant="amber"
                size="md"
                fullWidth
                onClick={triggerStaffVerify}
                disabled={verifying}
              >
                {verifying ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Verifying purchase…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Confirm coffee purchase (Demo)
                  </>
                )}
              </Button>
            ) : !redeemed ? (
              <Button variant="light" size="md" fullWidth onClick={triggerRedeem}>
                Mark free reward redeemed (Demo)
              </Button>
            ) : (
              <Button variant="lightOutline" size="md" fullWidth onClick={handleReset}>
                Restart combo simulation
              </Button>
            )}
          </div>

          <p
            className="mt-3 border-t border-ivory/10 pt-3 text-[11px] leading-relaxed text-ivory/85"
            role="status"
            aria-live="polite"
          >
            {lastEvent}
          </p>
        </div>
      </div>
    </div>
  );
}
