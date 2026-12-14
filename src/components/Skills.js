import './Skills.css';

const SKILL_GROUPS = [
  {
    id: 'programming',
    title: 'Programming',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    items: ['C#', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="20" x2="9" y2="9" />
      </svg>
    ),
    items: ['HTML', 'CSS', 'React', 'Angular', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="7" rx="2" />
        <rect x="2" y="14" width="20" height="7" rx="2" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    ),
    items: ['C#', 'REST APIs', 'SignalR'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
      </svg>
    ),
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    id: 'it-support',
    title: 'IT Support',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    items: [
      'Hardware & Software Troubleshooting',
      'Computer Maintenance',
      'OS Installation',
      'Peripheral Configuration',
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="19" r="2.5" />
        <circle cx="19" cy="19" r="2.5" />
        <line x1="12" y1="7.5" x2="12" y2="12" />
        <line x1="12" y1="12" x2="6.5" y2="17" />
        <line x1="12" y1="12" x2="17.5" y2="17" />
      </svg>
    ),
    items: [
      'TCP/IP',
      'IP Addressing',
      'DHCP',
      'DNS',
      'Basic Network Configuration',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">
        <header className="skills-header">
          <p className="skills-kicker">TECHNICAL EXPERTISE</p>
          <h2 id="skills-heading" className="skills-title">
            Skills &amp; Capabilities
          </h2>
          <span className="skills-underline" aria-hidden="true" />
        </header>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-card">
              <div className="skill-card-head">
                <span className="skill-icon-wrap">{group.icon}</span>
                <h3 className="skill-card-title">{group.title}</h3>
              </div>

              <ul className="skill-tags" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
