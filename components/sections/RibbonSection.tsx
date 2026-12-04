import { SITE_INFO } from '@/data/roofing';
import { NotchMark } from '@/components/ui/SummitIcons';

export default function RibbonSection() {
  return (
    <div className="ribbon" aria-label="How Summit works">
      <div className="container">
        <span className="ribbon-item">
          <NotchMark />
          <span>
            <b>Written</b> fixed scopes
          </span>
        </span>
        <span className="ribbon-item">
          <NotchMark />
          <span>
            <b>Photo-documented</b> layers
          </span>
        </span>
        <span className="ribbon-item">
          <NotchMark />
          <span>
            <b>Manufacturer</b> system warranties
          </span>
        </span>
        <span className="ribbon-item">
          <NotchMark />
          <span>
            24/7 dispatch <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
          </span>
        </span>
      </div>
    </div>
  );
}
