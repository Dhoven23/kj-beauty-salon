const FALLBACK_TEAM = [
  {
    name: 'Jordan M.',
    title: 'Color Specialist',
    bio: '8 years behind the chair. Obsessed with lived-in color and helping clients find their version of low-maintenance.',
  },
  {
    name: 'Casey R.',
    title: 'Senior Stylist',
    bio: 'Cut-focused with a soft spot for curly hair. If you\'ve been told your hair is "too hard to deal with," come talk to Casey.',
  },
  {
    name: 'Alex T.',
    title: 'Stylist & Extensionist',
    bio: 'Specializes in extensions and blowout-friendly cuts. Committed to making every client feel seen — and stunning.',
  },
];

export default function Team({ config }) {
  const team = config.team?.length ? config.team : FALLBACK_TEAM;

  return (
    <section className="salon-section salon-team" id="team">
      <div className="salon-container">
        <p className="salon-section-label">The people behind the chair</p>
        <h2 className="salon-section-title">Meet Our Stylists</h2>
        <p className="salon-section-subtitle">
          Talented, trained, and genuinely excited to work on your hair.
        </p>

        <div className="salon-team-grid">
          {team.map((member) => (
            <div key={member.name} className="salon-team-card">
              <div className="salon-team-photo">
                {member.photo_url ? (
                  <img src={member.photo_url} alt={member.name} />
                ) : (
                  <div className="salon-team-photo-placeholder" aria-hidden="true">✦</div>
                )}
              </div>
              <p className="salon-team-name">{member.name}</p>
              {member.title && <p className="salon-team-title">{member.title}</p>}
              {member.bio && <p className="salon-team-bio">{member.bio}</p>}
              {member.booking_url && (
                <a href={member.booking_url} className="btn btn-outline" target="_blank" rel="noreferrer">
                  Book with {member.name.split(' ')[0]}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
