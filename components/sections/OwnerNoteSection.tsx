import { SITE_INFO } from '@/data/roofing';

export default function OwnerNoteSection() {
  return (
    <section className="section owner-note" aria-labelledby="ownerTitle">
      <div className="container">
        <h2 id="ownerTitle" className="sr-only">
          A note from the owner
        </h2>
        <span className="sheet-tag" data-reveal="">
          <b>S-12</b> Owner sign-off
        </span>
        <p className="owner-quote" data-reveal="">
          I started Summit because I was tired of watching good homeowners get
          vague quotes and disappearing crews. When we write a scope, I expect
          my team to build exactly what is on the page, and to leave your
          property cleaner than we found it. If something is not right, call me.
          I will make it right.
        </p>
        <p className="owner-sig" data-reveal="">
          {SITE_INFO.founderName}, Founder · {SITE_INFO.name}
        </p>
      </div>
    </section>
  );
}
