'use client';

import { useId, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Mail } from 'lucide-react';
import { z } from 'zod';
import { trackLeadError, trackLeadSubmission, type FormPlacement } from '@/lib/analytics';
import { getDictionary, getRoute, type Locale } from '@/lib/i18n';
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT } from '@/lib/site';

interface ContactFormProps {
  locale: Locale;
  showChapterSelect?: boolean;
  rows?: number;
  placement?: FormPlacement;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'project', string>>;

export function ContactForm({
  locale,
  showChapterSelect = true,
  rows = 5,
  placement = 'contact_page',
}: ContactFormProps) {
  const dict = getDictionary(locale);
  const t = dict.contactForm;
  const homeRoute = getRoute(locale, 'home');
  const formId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [chapter, setChapter] = useState<'web' | 'headless' | 'aem' | 'performance'>('web');
  const [project, setProject] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const schema = z.object({
    name: z.string().trim().min(2, t.validation.nameRequired),
    email: z.string().trim().email(t.validation.emailInvalid),
    chapter: z.enum(['web', 'headless', 'aem', 'performance']),
    project: z.string().trim().min(10, t.validation.projectMin),
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Honeypot anti-spam: silently report success if filled by a bot
    if (honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const parsed = schema.safeParse({ name, email, chapter, project });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'name' || key === 'email' || key === 'project') {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus('idle');
      return;
    }

    setFieldErrors({});
    setStatus('submitting');

    try {
      const payload: Record<string, string> = {
        name: parsed.data.name,
        email: parsed.data.email,
        project: parsed.data.project,
        locale,
        _subject: `[Grimm] ${showChapterSelect ? t.chapters[parsed.data.chapter] : 'Project inquiry'} — ${parsed.data.name}`,
      };
      if (showChapterSelect) {
        payload.chapter = t.chapters[parsed.data.chapter];
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        trackLeadError({ locale, placement, reason: 'http_error' });
        setStatus('error');
        return;
      }

      trackLeadSubmission({
        locale,
        placement,
        chapter: showChapterSelect ? parsed.data.chapter : 'general',
      });
      setStatus('success');
      setName('');
      setEmail('');
      setChapter('web');
      setProject('');
    } catch {
      trackLeadError({ locale, placement, reason: 'network_error' });
      setStatus('error');
    }
  }

  const nameErrorId = `${formId}-name-error`;
  const emailErrorId = `${formId}-email-error`;
  const projectErrorId = `${formId}-project-error`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface-soft border border-hairline rounded-md p-6 sm:p-8 flex flex-col gap-6"
    >
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>
          {t.honeypotLabel}
          <input
            id={`${formId}-company`}
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div
        className={
          showChapterSelect ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : 'flex flex-col gap-6'
        }
      >
        {/* Name */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${formId}-name`}
            className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted"
          >
            {t.nameLabel}
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? nameErrorId : undefined}
            placeholder={t.namePlaceholder}
            className={`w-full min-h-[44px] px-4 py-2.5 bg-surface border rounded-sm text-base text-bone placeholder:text-bone-subtle focus:outline-none focus-visible:outline-2 focus-visible:outline-candle focus-visible:outline-offset-2 transition-colors duration-200 ${
              fieldErrors.name
                ? 'border-wax focus:border-wax'
                : 'border-bone/20 focus:border-candle'
            }`}
          />
          {fieldErrors.name && (
            <p
              id={nameErrorId}
              role="alert"
              className="flex items-center gap-1.5 text-sm text-bone border-l-2 border-wax pl-2.5"
            >
              <AlertCircle
                className="w-4 h-4 text-wax shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{fieldErrors.name}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${formId}-email`}
            className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted"
          >
            {t.emailLabel}
          </label>
          <div className="relative flex items-center">
            <Mail
              className="w-[18px] h-[18px] text-bone-subtle absolute left-3.5 pointer-events-none"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? emailErrorId : undefined}
              placeholder={t.emailPlaceholder}
              className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-surface border rounded-sm text-base text-bone placeholder:text-bone-subtle focus:outline-none focus-visible:outline-2 focus-visible:outline-candle focus-visible:outline-offset-2 transition-colors duration-200 ${
                fieldErrors.email
                  ? 'border-wax focus:border-wax'
                  : 'border-bone/20 focus:border-candle'
              }`}
            />
          </div>
          {fieldErrors.email && (
            <p
              id={emailErrorId}
              role="alert"
              className="flex items-center gap-1.5 text-sm text-bone border-l-2 border-wax pl-2.5"
            >
              <AlertCircle
                className="w-4 h-4 text-wax shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{fieldErrors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Chapter of Interest (4 services) */}
      {showChapterSelect && (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${formId}-chapter`}
            className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted"
          >
            {t.chapterLabel}
          </label>
          <select
            id={`${formId}-chapter`}
            name="chapter"
            value={chapter}
            onChange={(e) =>
              setChapter(e.target.value as 'web' | 'headless' | 'aem' | 'performance')
            }
            className="w-full min-h-[44px] px-4 py-2.5 bg-surface border border-bone/20 rounded-sm text-base text-bone focus:border-candle focus:outline-none focus-visible:outline-2 focus-visible:outline-candle focus-visible:outline-offset-2 transition-colors duration-200"
          >
            <option value="web" className="bg-surface text-bone">
              {t.chapters.web}
            </option>
            <option value="headless" className="bg-surface text-bone">
              {t.chapters.headless}
            </option>
            <option value="aem" className="bg-surface text-bone">
              {t.chapters.aem}
            </option>
            <option value="performance" className="bg-surface text-bone">
              {t.chapters.performance}
            </option>
          </select>
        </div>
      )}

      {/* Project Description */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor={`${formId}-project`}
          className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted"
        >
          {t.projectLabel}
        </label>
        <textarea
          id={`${formId}-project`}
          name="project"
          rows={rows}
          required
          value={project}
          onChange={(e) => {
            setProject(e.target.value);
            if (fieldErrors.project) setFieldErrors((prev) => ({ ...prev, project: undefined }));
          }}
          aria-invalid={Boolean(fieldErrors.project)}
          aria-describedby={fieldErrors.project ? projectErrorId : undefined}
          placeholder={showChapterSelect ? t.projectPlaceholder : t.projectPlaceholderCompact}
          className={`w-full px-4 py-3 bg-surface border rounded-sm text-base text-bone placeholder:text-bone-subtle focus:outline-none focus-visible:outline-2 focus-visible:outline-candle focus-visible:outline-offset-2 transition-colors duration-200 ${
            fieldErrors.project
              ? 'border-wax focus:border-wax'
              : 'border-bone/20 focus:border-candle'
          }`}
        />
        {fieldErrors.project && (
          <p
            id={projectErrorId}
            role="alert"
            className="flex items-center gap-1.5 text-sm text-bone border-l-2 border-wax pl-2.5"
          >
            <AlertCircle
              className="w-4 h-4 text-wax shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{fieldErrors.project}</span>
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-candle text-on-candle text-sm font-medium rounded-sm transition-all duration-200 hover:bg-candle-bright disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>{status === 'submitting' ? t.submittingLabel : t.submitLabel}</span>
          <ArrowRight
            className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Feedback States (accessible, color + icon + text + next step) */}
      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-hairline pt-5 flex flex-col gap-3"
        >
          <div className="flex items-start gap-2.5">
            <Check
              className="w-5 h-5 text-candle shrink-0 mt-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-candle">
                {t.successTitle}
              </p>
              <p className="text-sm text-bone leading-relaxed">{t.successNextStep}</p>
            </div>
          </div>
          <div className="pt-1">
            <Link
              href={homeRoute}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-transparent text-bone border border-bone/30 text-sm font-medium rounded-sm transition-colors duration-200 hover:border-candle hover:text-candle"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.backToHomeCta}</span>
            </Link>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 border-t border-wax/60 pt-4 text-sm text-bone leading-relaxed"
        >
          <AlertCircle
            className="w-4 h-4 text-wax shrink-0 mt-1"
            strokeWidth={2}
            aria-hidden="true"
          />
          <p>
            {t.errorPrefix}{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              data-track-location="form_fallback"
              className="font-mono text-candle underline underline-offset-4 hover:text-bone transition-colors duration-200"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
