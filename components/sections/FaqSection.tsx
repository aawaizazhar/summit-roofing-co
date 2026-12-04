'use client';

import React, { useRef, useState } from 'react';
import { FAQS } from '@/data/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { Button, ButtonLink } from '@/components/ui/Button';
import { IconDoc, IconPlus } from '@/components/ui/SummitIcons';

export default function FaqSection({
  directLinks = false,
}: {
  directLinks?: boolean;
}) {
  const { openEstimateSheet, openSampleReport } = useSite();
  const [activeId, setActiveId] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = FAQS[activeId] || FAQS[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      next = (idx + 1) % FAQS.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      next = (idx - 1 + FAQS.length) % FAQS.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = FAQS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveId(next);
    tabRefs.current[next]?.focus();
  };

  const renderActionLink = () => {
    if (activeItem.sample) {
      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={openSampleReport}
          icon={<IconDoc />}
        >
          {activeItem.linkText}
        </Button>
      );
    }

    if (activeItem.link.startsWith('#/estimate')) {
      const qs = activeItem.link.split('?')[1] || '';
      const paramsObj = Object.fromEntries(new URLSearchParams(qs).entries());
      return (
        <ButtonLink
          variant="ghost"
          size="sm"
          href={`/free-estimate${qs ? `?${qs}` : ''}`}
          onClick={
            directLinks
              ? undefined
              : (e) => {
                  e.preventDefault();
                  openEstimateSheet(paramsObj);
                }
          }
        >
          {activeItem.linkText}
        </ButtonLink>
      );
    }

    const targetHref =
      directLinks && activeItem.link === '#pricing'
        ? '/materials#pricing'
        : directLinks && activeItem.link === '#process'
          ? '/process'
          : activeItem.link;

    return (
      <ButtonLink variant="ghost" size="sm" href={targetHref}>
        {activeItem.linkText}
      </ButtonLink>
    );
  };

  return (
    <section className="section" id="faq" aria-labelledby="faqTitle">
      <div className="container faq-grid">
        <div>
          <span className="sheet-tag" data-reveal="">
            <b>S-10</b> Field questions
          </span>
          <h2 id="faqTitle" data-reveal="" style={{ marginTop: 14 }}>
            Straight answers.
          </h2>
          <div
            className="faq-list"
            id="faqList"
            role="tablist"
            aria-label="Frequently asked questions"
            data-reveal=""
          >
            {FAQS.map((item, idx) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                className="faq-q"
                role="tab"
                id={`fq-${item.id}`}
                aria-selected={activeId === item.id}
                aria-controls="faqPanel"
                tabIndex={activeId === item.id ? 0 : -1}
                data-faq={item.id}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <em>{item.code}</em>
                <span>{item.q}</span>
                <IconPlus />
              </button>
            ))}
          </div>
        </div>

        <div
          className="faq-panel"
          id="faqPanel"
          role="tabpanel"
          aria-labelledby={`fq-${activeItem.id}`}
          tabIndex={0}
          data-reveal=""
        >
          <span className="q-idx">{activeItem.code}</span>
          <h3>{activeItem.q}</h3>
          <p>{activeItem.a}</p>
          <div>{renderActionLink()}</div>
        </div>
      </div>
    </section>
  );
}
