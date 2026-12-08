import AnatomyInteractive from '@/components/sections/AnatomyInteractive';

export default function AnatomySection() {
  return (
    <section
      className="section tar-sheet"
      id="anatomy"
      aria-labelledby="anatomyTitle"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-03</b> Anatomy of a roof
            </span>
            <h2 id="anatomyTitle" data-reveal="">
              What you can&apos;t see is what we protect.
            </h2>
          </div>
          <p className="lead" data-reveal="">
            Select a layer. Every one is specified in your proposal and
            photographed before the next covers it.
          </p>
        </div>

        <AnatomyInteractive />
      </div>
    </section>
  );
}
