'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { INTENTS, SERVICE_NAV_LIST, SITE_INFO } from '@/data/site-shell';
import {
  buildEstimateMailto,
  buildEstimateSummaryText,
  getServiceLabel,
  resolveInitialEstimateState,
  validateEstimateForm,
  validatePhotoAttachment,
  type EstimateValidationErrors,
} from '@/lib/validation';
import type {
  AttachedPhoto,
  EstimateFormValues,
  EstimateIntent,
} from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import {
  IconAlert,
  IconCheck,
  IconCopy,
  IconImage,
  IconMail,
  IconPhone,
  IconX,
} from '@/components/ui/SummitIcons';

interface EstimateFlowProps {
  initialParams?: Record<string, string>;
  syncedParams?: Record<string, string>;
  syncedKey?: string;
  standalone?: boolean;
}

export default function EstimateFlow({
  initialParams = {},
  syncedParams,
  syncedKey,
  standalone = false,
}: EstimateFlowProps) {
  const { showToast, closeModal } = useSite();
  const resolved = resolveInitialEstimateState(initialParams);

  const [step, setStep] = useState<'form' | 'review'>('form');
  const [values, setValues] = useState<EstimateFormValues>({
    name: '',
    email: '',
    phone: '',
    zip: resolved.zip,
    type: resolved.type,
    service: resolved.service,
    intent: resolved.intent,
    area: '',
    msg: '',
  });
  const [errors, setErrors] = useState<EstimateValidationErrors>({});
  const [files, setFiles] = useState<AttachedPhoto[]>([]);
  const [photoError, setPhotoError] = useState('');
  const [copied, setCopied] = useState(false);

  const [prevSyncedKey, setPrevSyncedKey] = useState<string | undefined>(
    syncedKey,
  );
  if (syncedKey !== undefined && syncedKey !== prevSyncedKey) {
    setPrevSyncedKey(syncedKey);
    const nextResolved = resolveInitialEstimateState(syncedParams || {});
    setStep('form');
    setValues((prev) => ({
      ...prev,
      zip: nextResolved.zip,
      type: nextResolved.type,
      service: nextResolved.service,
      intent: nextResolved.intent,
    }));
  }

  const filesRef = useRef<AttachedPhoto[]>([]);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach((f) => {
        if (f.url) URL.revokeObjectURL(f.url);
      });
    };
  }, []);

  const handleFieldChange = (
    field: keyof EstimateFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePhotoAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const chosen = Array.from(e.target.files || []);
    const next = [...files];
    for (const file of chosen) {
      const err = validatePhotoAttachment(file, next.length);
      if (err) {
        setPhotoError(err);
        if (next.length >= 3) break;
        continue;
      }
      next.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
      });
    }
    e.target.value = '';
    setFiles(next);
  };

  const handleRemovePhoto = (index: number) => {
    const target = files[index];
    if (target?.url) URL.revokeObjectURL(target.url);
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPhotoError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEstimateForm(values);
    setErrors(validation);
    const firstBad = (['name', 'email', 'zip', 'service'] as const).find(
      (k) => validation[k],
    );
    if (firstBad) {
      const el = document.getElementById(`ef-${firstBad}`);
      el?.focus();
      return;
    }
    setStep('review');
  };

  const handleCopy = async () => {
    const body = buildEstimateSummaryText(
      values,
      files.map((f) => f.name),
    );
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(body);
      } else {
        const ta = document.createElement('textarea');
        ta.value = body;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      showToast('Enquiry copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast('Copy failed, please select the text manually.');
    }
  };

  if (step === 'review') {
    const fileNames = files.map((f) => f.name);
    const svcLabel = getServiceLabel(values.service);
    const mailto = buildEstimateMailto(values, fileNames);

    return (
      <div className="est-review" role="status" aria-live="polite">
        <span className="rv-badge">
          <IconCheck />
          STAMPED · READY TO SEND
        </span>
        <h2
          id={standalone ? undefined : 'modalTitle'}
          tabIndex={-1}
          data-autofocus
        >
          Review, then send your way.
        </h2>
        <p style={{ color: 'var(--ink-muted)' }}>
          Server submission is still being connected, so nothing has been
          transmitted. Choose one of the working options below.
        </p>
        <dl className="est-summary">
          <div>
            <dt>Request</dt>
            <dd>{INTENTS[values.intent]}</dd>
          </div>
          <div>
            <dt>Name</dt>
            <dd>{values.name}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{values.email}</dd>
          </div>
          {values.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>{values.phone}</dd>
            </div>
          ) : null}
          <div>
            <dt>Property</dt>
            <dd>
              {values.type} · {values.zip}
              {values.area ? ` · ${values.area}` : ''}
            </dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{svcLabel}</dd>
          </div>
          {values.msg ? (
            <div>
              <dt>Details</dt>
              <dd>{values.msg}</dd>
            </div>
          ) : null}
          {files.length > 0 ? (
            <div>
              <dt>Photos</dt>
              <dd>{files.length} to attach manually</dd>
            </div>
          ) : null}
        </dl>

        <div className="rv-actions">
          <ButtonLink
            variant="primary"
            href={mailto}
            icon={<IconMail />}
            onClick={() =>
              showToast('Your email app should open with the prepared draft.')
            }
          >
            Open email draft
          </ButtonLink>
          <div className="rv-secondary">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              icon={copied ? <IconCheck /> : <IconCopy />}
            >
              {copied ? 'Copied' : 'Copy enquiry'}
            </Button>
            <ButtonLink
              variant="phone"
              size="sm"
              href={SITE_INFO.phoneHref}
              icon={<IconPhone />}
            >
              Call instead
            </ButtonLink>
          </div>
        </div>

        <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
          The email draft opens in your own mail app addressed to{' '}
          <strong>{SITE_INFO.placeholderEmail}</strong> (demonstration inbox).
          {files.length > 0
            ? ` Photos cannot travel through a mail link: attach the ${files.length} file${files.length > 1 ? 's' : ''} manually.`
            : ''}
        </p>
        <div>
          <Button variant="ghost" size="sm" onClick={() => setStep('form')}>
            Edit details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="est-head">
        <p className="mono">Enquiry · {INTENTS[values.intent]}</p>
        <h2
          id={standalone ? undefined : 'modalTitle'}
          tabIndex={-1}
          data-autofocus
        >
          Tell us about the property.
        </h2>
        <p style={{ color: 'var(--ink-muted)', marginTop: 6 }}>
          Two minutes now, a written line-item response from an estimator. We
          reply within 4 business hours.
        </p>
        <div className="est-config">
          <IconAlert />
          <span>
            <strong>Direct online submission is being connected.</strong> This
            form validates and prepares your enquiry, then hands it to your
            email app or copies it. Nothing is sent to a server yet.
          </span>
        </div>
      </div>

      <form className="est-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="ef-name">
            Full name <b>*</b>
          </label>
          <input
            id="ef-name"
            autoComplete="name"
            placeholder="Jordan Hale"
            value={values.name}
            className={errors.name ? 'err' : undefined}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'ef-err-name' : undefined}
            onChange={(e) => handleFieldChange('name', e.target.value)}
          />
          <span
            id="ef-err-name"
            className={`f-err${errors.name ? ' show' : ''}`}
          >
            <IconAlert />
            Please enter your name.
          </span>
        </div>

        <div className="field">
          <label htmlFor="ef-email">
            Email <b>*</b>
          </label>
          <input
            id="ef-email"
            type="email"
            autoComplete="email"
            placeholder="homeowner@demo-mail.example"
            value={values.email}
            className={errors.email ? 'err' : undefined}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'ef-err-email' : undefined}
            onChange={(e) => handleFieldChange('email', e.target.value)}
          />
          <span
            id="ef-err-email"
            className={`f-err${errors.email ? ' show' : ''}`}
          >
            <IconAlert />
            Enter a valid email address.
          </span>
        </div>

        <div className="field">
          <label htmlFor="ef-phone">Phone (optional)</label>
          <input
            id="ef-phone"
            type="tel"
            autoComplete="tel"
            placeholder="(303) 555-0101"
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
          />
          <span className="f-hint">Add a number if you prefer a call back.</span>
        </div>

        <div className="field">
          <label htmlFor="ef-zip">
            Property ZIP <b>*</b>
          </label>
          <input
            id="ef-zip"
            inputMode="numeric"
            maxLength={5}
            placeholder="80202"
            value={values.zip}
            className={errors.zip ? 'err' : undefined}
            aria-invalid={errors.zip ? 'true' : undefined}
            aria-describedby={errors.zip ? 'ef-err-zip' : undefined}
            onChange={(e) => handleFieldChange('zip', e.target.value)}
          />
          <span
            id="ef-err-zip"
            className={`f-err${errors.zip ? ' show' : ''}`}
          >
            <IconAlert />
            Enter a 5-digit ZIP code.
          </span>
        </div>

        <div className="field">
          <label htmlFor="ef-type">Property type</label>
          <select
            id="ef-type"
            value={values.type}
            onChange={(e) => handleFieldChange('type', e.target.value)}
          >
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Multi-family / HOA">Multi-family / HOA</option>
            <option value="Not sure">Not sure</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="ef-service">
            Service needed <b>*</b>
          </label>
          <select
            id="ef-service"
            value={values.service}
            className={errors.service ? 'err' : undefined}
            aria-invalid={errors.service ? 'true' : undefined}
            aria-describedby={errors.service ? 'ef-err-service' : undefined}
            onChange={(e) => handleFieldChange('service', e.target.value)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_NAV_LIST.map((svc) => (
              <option key={svc.key} value={svc.key}>
                {svc.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet, advise me</option>
          </select>
          <span
            id="ef-err-service"
            className={`f-err${errors.service ? ' show' : ''}`}
          >
            <IconAlert />
            Please choose a service.
          </span>
        </div>

        <div className="field">
          <label htmlFor="ef-intent">What do you need?</label>
          <select
            id="ef-intent"
            value={values.intent}
            onChange={(e) =>
              handleFieldChange('intent', e.target.value as EstimateIntent)
            }
          >
            {(Object.keys(INTENTS) as EstimateIntent[]).map((k) => (
              <option key={k} value={k}>
                {INTENTS[k]}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="ef-area">Street / area (optional)</label>
          <input
            id="ef-area"
            autoComplete="street-address"
            placeholder="e.g. Wash Park"
            value={values.area}
            onChange={(e) => handleFieldChange('area', e.target.value)}
          />
        </div>

        <div className="field full">
          <label htmlFor="ef-msg">Project details (optional)</label>
          <textarea
            id="ef-msg"
            rows={3}
            placeholder="Roof age, known leaks, timeline, access notes."
            value={values.msg}
            onChange={(e) => handleFieldChange('msg', e.target.value)}
          />
        </div>

        <div className="field full">
          <label>Photos (optional, up to 3, 8MB each)</label>
          <div className="photo-drop">
            <label className="photo-add" htmlFor="ef-photos">
              <IconImage />
              <span>Add photos</span>
            </label>
            <input
              id="ef-photos"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={handlePhotoAdd}
            />
            <div className="photo-list">
              {files.map((f, i) => (
                <div className="photo-item" key={f.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.url} alt={`Attached photo ${i + 1}: ${f.name}`} />
                  <button
                    type="button"
                    aria-label={`Remove photo ${i + 1}`}
                    onClick={() => handleRemovePhoto(i)}
                  >
                    <IconX />
                  </button>
                </div>
              ))}
            </div>
            {photoError ? (
              <span className="f-err show" role="alert">
                <IconAlert />
                {photoError}
              </span>
            ) : null}
          </div>
          <span className="f-hint">
            Photos stay on this device. They are listed in your enquiry so you
            can attach them in your email app.
          </span>
        </div>

        <div className="est-submit">
          <Button variant="primary" block type="submit">
            Request a Free Estimate
          </Button>
        </div>

        <p className="est-alt" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
          Prefer to talk? Call{' '}
          <a
            href={SITE_INFO.phoneHref}
            style={{ textDecoration: 'underline', fontWeight: 600 }}
          >
            {SITE_INFO.phoneDisplay}
          </a>
          , demonstration dispatch line.
          {!standalone ? (
            <>
              {' '}
              Or{' '}
              <Link
                href="/free-estimate"
                onClick={() => closeModal()}
                style={{ textDecoration: 'underline', fontWeight: 600 }}
              >
                open the full estimate page
              </Link>
              .
            </>
          ) : null}
        </p>
      </form>
    </div>
  );
}
