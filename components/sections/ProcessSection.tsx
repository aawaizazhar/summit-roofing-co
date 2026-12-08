import { PROCESS_PHASES } from '@/data/roofing';
import ChalkTimeline from '@/components/ui/ChalkTimeline';
import SampleReportTriggerButton from '@/components/ui/SampleReportTriggerButton';
import { IconClock } from '@/components/ui/SummitIcons';

export default function ProcessSection() {
  return (
    <section className="section" id="process" aria-labelledby="procTitle">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="sheet-tag" data-reveal="">
              <b>S-06</b> Process · Chalk line
            </span>
            <h2 id="procTitle" data-reveal="">
              Five phases. Five documents.
            </h2>
          </div>
          <p className="lead" data-reveal="">
            Every phase snaps cleanly into a document you keep. That is how a
            roof stops being a leap of faith.
          </p>
        </div>

        <ChalkTimeline>
          <svg
            className="chalk-track"
            viewBox="0 0 1200 14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 0 7 H 1200" />
          </svg>

          {PROCESS_PHASES.map((phase) => (
            <div className="phase-node" key={phase.num}>
              <span className="phase-num">{phase.num}</span>
              <h3>{phase.title}</h3>
              <span className="phase-dur">{phase.duration}</span>
              <p>{phase.description}</p>
              <div className="phase-deliverable">
                <em>You receive</em>
                <strong>{phase.deliverable}</strong>
                {phase.hasSampleReport ? (
                  <div style={{ marginTop: 8 }}>
                    <SampleReportTriggerButton
                      label="See a sample report"
                      variant="ghost"
                      size="sm"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </ChalkTimeline>

        <p className="process-note" data-reveal="">
          <IconClock />
          <span>
            Typical single-family replacement: days on site once scheduled. Your
            proposal carries the written timeline.
          </span>
        </p>
      </div>
    </section>
  );
}
