'use client';

import React, { useState } from 'react';
import { SITE_INFO } from '@/data/roofing';
import {
  buildCtaMailto,
  type CtaValidationErrors,
  validateCtaForm,
} from '@/lib/validation';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import { IconAlert, IconClock, IconPhone } from '@/components/ui/SummitIcons';

const SERVICE_OPTIONS = [
  'Roof replacement',
  'Roof repair',
  'Roof inspection',
  'Commercial roofing',
  'Storm damage',
  'Not sure yet',
];

export default function CtaSection() {
  const { showToast } = useSite();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [zip, setZip] = useState('');
  const [service, setService] = useState('Roof replacement');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<CtaValidationErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const currentValues = { name, phone, email, zip, service, message };
  const draftMailto = buildCtaMailto(currentValues);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCtaForm(currentValues);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmittedMailto(null);
      return;
    }
    setSubmittedMailto(draftMailto);
    showToast('Estimate details validated. Open your email draft to send.');
  };

  return (
    <section
      className="section tar-sheet"
      id="cta"
      aria-labelledby="ctaTitle"
    >
      <div className="container">
        <div className="cta-grid">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-11</b> Inspection request
            </span>
            <h2 id="ctaTitle" data-reveal="" style={{ marginTop: 14 }}>
              Your property deserves better{' '}
              <span className="em-verdigris">protection.</span>
            </h2>
            <p className="lead" data-reveal="" style={{ marginTop: 16 }}>
              From the first walkthrough to the final sign-off, one accountable
              team documents every layer of the work.
            </p>

            <div
              data-reveal=""
              style={{
                marginTop: 24,
                display: 'grid',
                gap: 12,
                fontFamily: 'var(--fm)',
                fontSize: '0.8125rem',
                color: 'var(--chalk-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconClock />
                We reply within 4 business hours.
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <ButtonLink
                  variant="phone"
                  inverse
                  size="sm"
                  href={SITE_INFO.phoneHref}
                  icon={<IconPhone />}
                >
                  24/7 storm line: {SITE_INFO.phoneDisplay}
                </ButtonLink>
              </div>
            </div>
          </div>

          <form
            className="cta-form"
            id="ctaForm"
            noValidate
            data-reveal=""
            onSubmit={handleSubmit}
          >
            <h3>Request a Free Estimate</h3>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="cf-name">
                  Name <b>*</b>
                </label>
                <input
                  id="cf-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Jordan Hale"
                  className={errors.name ? 'err' : undefined}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'cf-err-name' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: false }));
                  }}
                />
                <span
                  className={`f-err${errors.name ? ' show' : ''}`}
                  id="cf-err-name"
                >
                  <IconAlert />
                  Please enter your name.
                </span>
              </div>

              <div className="field">
                <label htmlFor="cf-phone">
                  Phone <b>*</b>
                </label>
                <input
                  id="cf-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(720) 555-0100"
                  className={errors.phone ? 'err' : undefined}
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'cf-err-phone' : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((p) => ({ ...p, phone: false }));
                  }}
                />
                <span
                  className={`f-err${errors.phone ? ' show' : ''}`}
                  id="cf-err-phone"
                >
                  <IconAlert />
                  Enter a valid phone number.
                </span>
              </div>

              <div className="field">
                <label htmlFor="cf-email">
                  Email <b>*</b>
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={errors.email ? 'err' : undefined}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'cf-err-email' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: false }));
                  }}
                />
                <span
                  className={`f-err${errors.email ? ' show' : ''}`}
                  id="cf-err-email"
                >
                  <IconAlert />
                  Enter a valid email address.
                </span>
              </div>

              <div className="field">
                <label htmlFor="cf-zip">
                  ZIP <b>*</b>
                </label>
                <input
                  id="cf-zip"
                  name="zip"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="80202"
                  className={errors.zip ? 'err' : undefined}
                  aria-invalid={errors.zip ? 'true' : undefined}
                  aria-describedby={errors.zip ? 'cf-err-zip' : undefined}
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value);
                    if (errors.zip) setErrors((p) => ({ ...p, zip: false }));
                  }}
                />
                <span
                  className={`f-err${errors.zip ? ' show' : ''}`}
                  id="cf-err-zip"
                >
                  <IconAlert />
                  Enter a 5-digit ZIP code.
                </span>
              </div>

              <div className="field full">
                <label htmlFor="cf-service">Service</label>
                <select
                  id="cf-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label htmlFor="cf-msg">Message</label>
                <textarea
                  id="cf-msg"
                  name="message"
                  rows={3}
                  placeholder="Roof age, known leaks, timeline, access notes."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              <Button variant="primary" block type="submit">
                Request a Free Estimate
              </Button>
            </div>

            <p
              style={{
                marginTop: 12,
                fontFamily: 'var(--fm)',
                fontSize: '0.72rem',
                color: 'var(--chalk-muted)',
              }}
            >
              Interactive demonstration intake. Prefer email?{' '}
              <a
                id="cfMail"
                href={draftMailto}
                style={{ color: 'var(--verdigris-hi)', textDecoration: 'underline' }}
              >
                Open a draft
              </a>
              .
            </p>

            <div
              className={`form-stamp-confirmation${submittedMailto ? ' show' : ''}`}
              id="cfSuccess"
              role="status"
              aria-live="polite"
            >
              {submittedMailto ? (
                <>
                  <span className="stamp-badge">FILED · READY TO SEND</span>
                  <p style={{ color: 'var(--chalk-text)', fontSize: '0.92rem' }}>
                    <strong>Estimate request prepared</strong> for{' '}
                    <strong>{name.trim()}</strong>. In this site preview no
                    server inbox is connected yet:{' '}
                    <a
                      href={submittedMailto}
                      style={{
                        color: 'var(--verdigris-hi)',
                        textDecoration: 'underline',
                        fontWeight: 600,
                      }}
                    >
                      open your email draft
                    </a>{' '}
                    to send these details directly, or call{' '}
                    {SITE_INFO.phoneDisplay}.
                  </p>
                </>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
