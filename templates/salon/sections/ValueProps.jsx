const DEFAULT_PROPS = [
  {
    icon: '✦',
    title: 'Honest Consultations',
    body: "We tell you straight up what will and won't work for your hair. No upsells, no jargon — just real talk from people who care.",
  },
  {
    icon: '◈',
    title: 'Expertise You Can Feel',
    body: 'Our stylists bring years of education and practice to every appointment. We stay current so your results stay sharp.',
  },
  {
    icon: '◇',
    title: 'No Judgment, Ever',
    body: 'Bring your inspiration photos, your weird questions, your hair history. This is a safe space to figure out what you actually want.',
  },
];

export default function ValueProps({ config }) {
  const props = config.value_props?.length
    ? config.value_props.map((vp, i) => ({ icon: DEFAULT_PROPS[i]?.icon || '◆', ...vp }))
    : DEFAULT_PROPS;

  return (
    <section className="salon-section salon-values" id="about">
      <div className="salon-container">
        <p className="salon-section-label">Why choose us</p>
        <h2 className="salon-section-title">Hair, done right.</h2>
        <p className="salon-section-subtitle">
          {config.tagline || `${config.business_name} is St. George's neighborhood salon for people who want great hair without the attitude.`}
        </p>

        <div className="salon-values-grid">
          {props.map((vp) => (
            <div key={vp.title} className="salon-value-card">
              <div className="salon-value-icon">{vp.icon}</div>
              <h3>{vp.title}</h3>
              <p>{vp.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
