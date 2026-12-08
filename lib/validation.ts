import { REGIONS } from '@/data/regions';
import {
  INTENTS,
  SERVED_ZIPS,
  SERVICE_TITLES,
  SITE_INFO,
  VALID_PROJECT_KEYS,
  VALID_SERVICE_KEYS,
} from '@/data/site-shell';
import type {
  CtaFormValues,
  EstimateFormValues,
  EstimateIntent,
  ModalRouteState,
  ServiceSlug,
} from '@/types/roofing';

export function padZero(n: number): string {
  return String(n).padStart(2, '0');
}

export function isValidZip(zip: string): boolean {
  return /^\d{5}$/.test(zip.trim());
}

export function isServedZip(zip: string): boolean {
  return SERVED_ZIPS.includes(zip.trim());
}

export function getNextInspectionDate(baseDate: Date = new Date()): string {
  const d = new Date(baseDate.getTime());
  d.setDate(d.getDate() + 3);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length >= 7;
}

export interface EstimateValidationErrors {
  name?: boolean;
  email?: boolean;
  zip?: boolean;
  service?: boolean;
}

export function validateEstimateForm(
  values: EstimateFormValues,
): EstimateValidationErrors {
  const errors: EstimateValidationErrors = {};
  if (values.name.trim().length < 2) errors.name = true;
  if (!isValidEmail(values.email)) errors.email = true;
  if (!isValidZip(values.zip)) errors.zip = true;
  if (!values.service) errors.service = true;
  return errors;
}

export interface CtaValidationErrors {
  name?: boolean;
  phone?: boolean;
  email?: boolean;
  zip?: boolean;
}

export function validateCtaForm(values: CtaFormValues): CtaValidationErrors {
  const errors: CtaValidationErrors = {};
  if (values.name.trim().length < 2) errors.name = true;
  if (!isValidPhone(values.phone)) errors.phone = true;
  if (!isValidEmail(values.email)) errors.email = true;
  if (!isValidZip(values.zip)) errors.zip = true;
  return errors;
}

export function getServiceLabel(serviceKey: string): string {
  if (serviceKey === 'not-sure') return 'Not sure yet';
  if (VALID_SERVICE_KEYS.has(serviceKey)) {
    return SERVICE_TITLES[serviceKey as ServiceSlug];
  }
  return '-';
}

export function buildEstimateSummaryText(
  values: EstimateFormValues,
  fileNames: string[] = [],
): string {
  const svcLabel = getServiceLabel(values.service);
  const intentLabel = INTENTS[values.intent] || INTENTS.estimate;
  const lines = [
    'SUMMIT ROOFING CO. ENQUIRY',
    `Request: ${intentLabel}`,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : null,
    `Property: ${values.type} · ZIP ${values.zip}${values.area ? ` · ${values.area}` : ''}`,
    `Service: ${svcLabel}`,
    values.msg ? `Details: ${values.msg}` : null,
    fileNames.length
      ? `Photos to attach (${fileNames.length}): ${fileNames.join(', ')}`
      : null,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildEstimateMailto(
  values: EstimateFormValues,
  fileNames: string[] = [],
): string {
  const svcLabel = getServiceLabel(values.service);
  const body = buildEstimateSummaryText(values, fileNames);
  return `mailto:${SITE_INFO.placeholderEmail}?subject=${encodeURIComponent(
    `Roofing enquiry, ${svcLabel}, ZIP ${values.zip}`,
  )}&body=${encodeURIComponent(body)}`;
}

export function buildCtaMailto(values: CtaFormValues): string {
  const body = [
    'SUMMIT ROOFING CO. ESTIMATE REQUEST',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `ZIP: ${values.zip.trim()}`,
    `Service: ${values.service}`,
    `Message: ${values.message.trim()}`,
  ].join('\n');

  return `mailto:${SITE_INFO.placeholderEmail}?subject=${encodeURIComponent(
    `Estimate request, ZIP ${values.zip.trim()}`,
  )}&body=${encodeURIComponent(body)}`;
}

export function parseHashRoute(hash: string): ModalRouteState | null {
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(2);
  const qIdx = raw.indexOf('?');
  const path = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
  const params: Record<string, string> = {};
  if (qIdx >= 0) {
    raw
      .slice(qIdx + 1)
      .split('&')
      .forEach((kv) => {
        const eqIdx = kv.indexOf('=');
        const k = eqIdx >= 0 ? kv.slice(0, eqIdx) : kv;
        const v = eqIdx >= 0 ? kv.slice(eqIdx + 1) : '';
        if (k) {
          params[decodeURIComponent(k)] = decodeURIComponent(v);
        }
      });
  }
  const parts = path.split('/').filter(Boolean);
  const type = parts[0] || '';
  const key = parts[1] || '';

  if (type === 'service' && VALID_SERVICE_KEYS.has(key)) {
    return { type: 'service', key, params };
  }
  if (type === 'project' && VALID_PROJECT_KEYS.has(key)) {
    return { type: 'project', key, params };
  }
  if (type === 'estimate') {
    return { type: 'estimate', params };
  }
  return null;
}

export function resolveInitialEstimateState(params: Record<string, string>): {
  intent: EstimateIntent;
  service: string;
  type: string;
  zip: string;
} {
  const intentParam = params.intent as EstimateIntent | undefined;
  const intent: EstimateIntent =
    intentParam && intentParam in INTENTS
      ? intentParam
      : params.service === 'storm'
        ? 'storm'
        : 'estimate';

  const service =
    params.service &&
    (VALID_SERVICE_KEYS.has(params.service) || params.service === 'not-sure')
      ? params.service
      : '';

  const type = params.type === 'commercial' ? 'Commercial' : 'Residential';
  const zip = params.zip && isValidZip(params.zip) ? params.zip : '';

  return { intent, service, type, zip };
}

export function validatePhotoAttachment(
  file: { name: string; type: string; size: number },
  currentCount: number,
): string | null {
  if (currentCount >= 3) {
    return 'Maximum 3 photos. Remove one to add another.';
  }
  if (!/^image\//.test(file.type)) {
    return `"${file.name}" is not an image file.`;
  }
  if (file.size > 8 * 1024 * 1024) {
    return `"${file.name}" is larger than 8MB.`;
  }
  return null;
}

export function findRegionBySlug(slug: string) {
  return REGIONS.find((r) => r.slug === slug) ?? null;
}
