'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  buildEnquirySummaryText,
  buildWhatsAppUrl,
  CONTACT_CONFIG,
} from '@/config/contact';
import { ENQUIRY_SERVICE_OPTIONS, PACKAGE_MAP, type PackageId } from '@/config/pricing';
import { cn, formatInr } from '@/lib/utils';
import { enquirySchema, type EnquiryFieldErrors } from '@/lib/validation';
import { Button } from '@/components/ui/Button';

interface EnquiryFormProps {
  initialPackage?: string;
  compact?: boolean;
  onSuccess?: (referenceId: string) => void;
  idPrefix?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  deliverySummary: string;
  summaryText: string;
  businessName: string;
  serviceLabel: string;
}

const VALID_OPTIONS = new Set(ENQUIRY_SERVICE_OPTIONS.map((o) => o.value));

export function EnquiryForm({
  initialPackage = 'menu-loyalty-combo',
  compact = false,
  onSuccess,
  idPrefix = 'enquiry',
}: EnquiryFormProps) {
  const resolvedInitial = VALID_OPTIONS.has(initialPackage)
    ? initialPackage
    : 'menu-loyalty-combo';

  const [fullName, setFullName] = React.useState('');
  const [businessName, setBusinessName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [city, setCity] = React.useState('');
  const [interestedService, setInterestedService] = React.useState(resolvedInitial);
  const [message, setMessage] = React.useState('');
  const [consent, setConsent] = React.useState(false);
  const [companyWebsite, setCompanyWebsite] = React.useState(''); // honeypot
  const startedAtRef = React.useRef<number>(Date.now());

  const [fieldErrors, setFieldErrors] = React.useState<EnquiryFieldErrors>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState<SubmissionSuccess | null>(null);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (VALID_OPTIONS.has(initialPackage)) {
      setInterestedService(initialPackage);
    }
  }, [initialPackage]);

  const selectedPkgDetails =
    interestedService in PACKAGE_MAP ? PACKAGE_MAP[interestedService as PackageId] : null;

  const clearFieldError = (field: keyof EnquiryFieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const payload = {
      fullName,
      businessName,
      phone,
      city,
      interestedService,
      message,
      consent: consent as true,
      companyWebsite,
      startedAt: startedAtRef.current,
    };

    const clientCheck = enquirySchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: EnquiryFieldErrors = {};
      for (const issue of clientCheck.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && !(key in nextErrors)) {
          nextErrors[key as keyof EnquiryFieldErrors] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError('Please review the highlighted fields below.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: EnquiryFieldErrors;
        referenceId?: string;
        deliverySummary?: string;
        summaryText?: string;
      };

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setFormError(result.message || 'Unable to submit your enquiry. Please try again.');
        return;
      }

      const serviceLabel =
        ENQUIRY_SERVICE_OPTIONS.find((o) => o.value === interestedService)?.label ??
        interestedService;

      const summaryText =
        result.summaryText ||
        buildEnquirySummaryText({
          referenceId: result.referenceId,
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          phone: phone.trim(),
          city: city.trim(),
          serviceLabel,
          message: message.trim() || undefined,
        });

      const refId = result.referenceId || 'SUBMITTED';
      setSuccess({
        referenceId: refId,
        deliverySummary:
          result.deliverySummary || 'Your enquiry has been recorded.',
        summaryText,
        businessName: businessName.trim(),
        serviceLabel,
      });
      onSuccess?.(refId);
    } catch {
      setFormError(
        'A network error occurred while sending your enquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!success) return;
    try {
      await navigator.clipboard.writeText(success.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setBusinessName('');
    setPhone('');
    setCity('');
    setMessage('');
    setConsent(false);
    setCompanyWebsite('');
    setFieldErrors({});
    setFormError(null);
    setSuccess(null);
    setCopied(false);
    startedAtRef.current = Date.now();
  };

  if (success) {
    const whatsappHref = buildWhatsAppUrl(success.summaryText);
    return (
      <div
        className="border border-forest/25 bg-forest-tint p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest">
              Enquiry Received
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-charcoal">
              Thank you — we have your details for {success.businessName}.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {success.deliverySummary}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 border-y border-forest/15 py-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.08em] text-muted">Reference ID</dt>
            <dd className="mt-0.5 font-display font-semibold tabular-nums text-charcoal">
              {success.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.08em] text-muted">Selected Package</dt>
            <dd className="mt-0.5 font-medium text-charcoal">{success.serviceLabel}</dd>
          </div>
        </dl>

        <div className="mt-6 space-y-3">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-forest px-5 text-sm font-medium text-ivory transition-colors hover:bg-forest-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Continue on WhatsApp
              <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          ) : (
            <div className="border border-line-strong bg-white p-4 text-xs leading-relaxed text-muted">
              <p className="font-semibold text-charcoal">
                WhatsApp follow-up link not yet configured
              </p>
              <p className="mt-1">
                Direct WhatsApp handoff activates automatically once{' '}
                <code className="rounded bg-ivory px-1 py-0.5 text-[11px] text-charcoal">
                  NEXT_PUBLIC_WHATSAPP_NUMBER
                </code>{' '}
                is set. Meanwhile, you can copy your formatted enquiry summary below.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopySummary}
              className="flex-1 bg-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  Summary copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy enquiry summary
                </>
              )}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Submit another enquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 block w-full rounded-[3px] border bg-white px-3.5 text-[0.9375rem] text-charcoal placeholder:text-muted-subtle transition-colors focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest';

  return (
    <form onSubmit={handleSubmit} noValidate className={cn(compact ? 'space-y-4' : 'space-y-5')}>
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-company-website`}>Leave this field blank</label>
        <input
          id={`${idPrefix}-company-website`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-diet-nonveg/35 bg-diet-nonveg/5 px-4 py-3 text-sm text-diet-nonveg"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-fullName`} className="block text-[0.8125rem] font-medium text-charcoal">
            Owner / Contact Person Name <span className="text-diet-nonveg" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError('fullName');
            }}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? `${idPrefix}-fullName-err` : undefined}
            className={cn(inputBase, 'h-11', fieldErrors.fullName ? 'border-diet-nonveg' : 'border-line-strong')}
          />
          {fieldErrors.fullName && (
            <p id={`${idPrefix}-fullName-err`} className="mt-1 text-xs text-diet-nonveg">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-businessName`} className="block text-[0.8125rem] font-medium text-charcoal">
            Restaurant / Business Name <span className="text-diet-nonveg" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-businessName`}
            name="businessName"
            type="text"
            autoComplete="organization"
            required
            placeholder="e.g. Your restaurant or café name"
            value={businessName}
            onChange={(e) => {
              setBusinessName(e.target.value);
              clearFieldError('businessName');
            }}
            aria-invalid={Boolean(fieldErrors.businessName)}
            aria-describedby={fieldErrors.businessName ? `${idPrefix}-businessName-err` : undefined}
            className={cn(inputBase, 'h-11', fieldErrors.businessName ? 'border-diet-nonveg' : 'border-line-strong')}
          />
          {fieldErrors.businessName && (
            <p id={`${idPrefix}-businessName-err`} className="mt-1 text-xs text-diet-nonveg">
              {fieldErrors.businessName}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-[0.8125rem] font-medium text-charcoal">
            Mobile Number <span className="text-diet-nonveg" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? `${idPrefix}-phone-err` : undefined}
            className={cn(inputBase, 'h-11', fieldErrors.phone ? 'border-diet-nonveg' : 'border-line-strong')}
          />
          {fieldErrors.phone && (
            <p id={`${idPrefix}-phone-err`} className="mt-1 text-xs text-diet-nonveg">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-city`} className="block text-[0.8125rem] font-medium text-charcoal">
            City / Town <span className="text-diet-nonveg" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-city`}
            name="city"
            type="text"
            autoComplete="address-level2"
            required
            placeholder="e.g. Kodad, Suryapet, Khammam"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              clearFieldError('city');
            }}
            aria-invalid={Boolean(fieldErrors.city)}
            aria-describedby={fieldErrors.city ? `${idPrefix}-city-err` : undefined}
            className={cn(inputBase, 'h-11', fieldErrors.city ? 'border-diet-nonveg' : 'border-line-strong')}
          />
          {fieldErrors.city && (
            <p id={`${idPrefix}-city-err`} className="mt-1 text-xs text-diet-nonveg">
              {fieldErrors.city}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-service`} className="block text-[0.8125rem] font-medium text-charcoal">
          Interested Service / Package <span className="text-diet-nonveg" aria-hidden="true">*</span>
        </label>
        <select
          id={`${idPrefix}-service`}
          name="interestedService"
          value={interestedService}
          onChange={(e) => {
            setInterestedService(e.target.value);
            clearFieldError('interestedService');
          }}
          aria-invalid={Boolean(fieldErrors.interestedService)}
          className={cn(inputBase, 'h-11 pr-9', fieldErrors.interestedService ? 'border-diet-nonveg' : 'border-line-strong')}
        >
          {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {selectedPkgDetails && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border border-line bg-ivory px-3.5 py-2 text-xs text-muted">
            <span className="font-medium text-charcoal">
              {selectedPkgDetails.name}
              {selectedPkgDetails.badge ? (
                <span className="ml-2 inline-block bg-forest px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ivory">
                  {selectedPkgDetails.badge}
                </span>
              ) : null}
            </span>
            <span className="tabular-nums text-charcoal">
              <strong>{formatInr(selectedPkgDetails.setupFeeInr)}</strong> one-time setup +{' '}
              <strong>{formatInr(selectedPkgDetails.monthlyFeeInr)}</strong>/month
            </span>
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className="block text-[0.8125rem] font-medium text-charcoal">
          Message <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={compact ? 3 : 4}
          maxLength={1000}
          placeholder="Tell us briefly about your outlet, approximate number of menu items, or any questions."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError('message');
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          className={cn(inputBase, 'py-2.5 resize-y', fieldErrors.message ? 'border-diet-nonveg' : 'border-line-strong')}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-diet-nonveg">{fieldErrors.message}</p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted">
          <input
            id={`${idPrefix}-consent`}
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              clearFieldError('consent');
            }}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? `${idPrefix}-consent-err` : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-line-strong accent-forest"
          />
          <span>
            I agree to share these details so Omni.sitee can contact me regarding my enquiry, as
            described in the{' '}
            <Link href="/privacy" className="font-medium text-forest underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p id={`${idPrefix}-consent-err`} className="mt-1 text-xs text-diet-nonveg">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      <div className="pt-1">
        <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending enquiry…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Enquiry
            </>
          )}
        </Button>
        <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted">
          Submitting sends an enquiry only—no payment is charged on this website.
          {CONTACT_CONFIG.whatsappNumber
            ? ' A WhatsApp follow-up link is shown after submission.'
            : ''}
        </p>
      </div>
    </form>
  );
}
