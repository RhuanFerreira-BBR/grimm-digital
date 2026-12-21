import type { Locale } from './i18n';

export type FormPlacement = 'contact_page' | 'home_epilogue';
export type ServiceChapter = 'web' | 'headless' | 'aem' | 'performance' | 'general';
export type ContactChannel = 'email' | 'whatsapp';
export type ProfileNetwork = 'linkedin' | 'github' | 'clutch';
export type ProfileScope = 'company' | 'founder';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    ...payload,
    page_path: window.location.pathname,
  });
}

export function trackLeadSubmission(options: {
  locale: Locale;
  placement: FormPlacement;
  chapter: ServiceChapter;
}) {
  pushDataLayer({
    event: 'generate_lead',
    lead_source: 'contact_form',
    form_placement: options.placement,
    service_chapter: options.chapter,
    locale: options.locale,
  });
}

export function trackLeadError(options: {
  locale: Locale;
  placement: FormPlacement;
  reason: 'http_error' | 'network_error';
}) {
  pushDataLayer({
    event: 'contact_form_error',
    form_placement: options.placement,
    error_reason: options.reason,
    locale: options.locale,
  });
}

export function trackContactClick(options: {
  locale: Locale;
  channel: ContactChannel;
  location: string;
}) {
  pushDataLayer({
    event: 'contact_click',
    contact_channel: options.channel,
    click_location: options.location,
    locale: options.locale,
  });
}

export function trackOutboundProfileClick(options: {
  locale: Locale;
  network: ProfileNetwork;
  scope: ProfileScope;
  location: string;
}) {
  pushDataLayer({
    event: 'outbound_profile_click',
    profile_network: options.network,
    profile_scope: options.scope,
    click_location: options.location,
    locale: options.locale,
  });
}
