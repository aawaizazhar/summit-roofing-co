import { MATERIALS, PRICING_FACTORS } from '@/data/roofing';

export default function PricingSection() {
  return (
    <section
      className="section"
      id="pricing"
      aria-labelledby="pricingTitle"
    >
      <div className="container pricing-grid">
        <div>
          <span className="sheet-tag" data-reveal="">
            <b>S-08</b> Pricing scope
          </span>
          <h2 id="pricingTitle" data-reveal="" style={{ marginTop: 14 }}>
            What a roof actually costs.
          </h2>
          <p className="lead" data-reveal="" style={{ marginTop: 14 }}>
            Five factors drive the number. We quote from an inspection, not a
            phone guess.
          </p>
          <p
            data-reveal=""
            style={{
              marginTop: 16,
              fontFamily: 'var(--fm)',
              fontSize: '0.8rem',
              color: 'var(--verdigris)',
              fontWeight: 600,
            }}
          >
            Every project receives a written fixed scope before work begins.
          </p>
        </div>

        <div>
          <div className="factors" data-stagger="">
            {PRICING_FACTORS.map((factor) => (
              <div className="factor" data-reveal="" key={factor.num}>
                <span className="f-num">0{factor.num}</span>
                <div>
                  <h3>{factor.title}</h3>
                  <p>{factor.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="price-table-wrap" data-reveal="">
            <h3>Typical installed ranges, per square foot</h3>
            <div className="cmp-wrap">
              <table className="cmp-table">
                <caption className="sr-only">
                  Sample installed price ranges per square foot by material
                  system
                </caption>
                <thead>
                  <tr>
                    <th scope="col">System</th>
                    <th scope="col">Installed range / sq ft</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.key}>
                      <td>
                        <span className="cmp-code">{mat.code}</span>
                        {mat.key === 'shingles'
                          ? 'Asphalt shingle'
                          : mat.title}
                      </td>
                      <td className="mono-num">{mat.priceRange}</td>
                      <td>{mat.priceNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cmp-note">
              Illustrative Denver Front Range cost bands. Every project receives
              a line-item, written fixed scope after on-site inspection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
