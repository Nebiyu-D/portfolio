import './Certificates.css';

const PUBLIC_PREFIX = process.env.PUBLIC_URL || '';

const CERTIFICATES = [
  {
    id: 'qiyas-bootcamp',
    tag: 'Full-Stack Bootcamp',
    title: 'Advanced Digital Skills in Full-Stack Software Development',
    issuer: 'EASE-QIYAS · Addis Ababa University & EDI',
    date: 'May – Oct 2026',
    description:
      'Completed theoretical and practical training in full-stack web and mobile software development.',
    imageUrl: encodeURI(`${PUBLIC_PREFIX}/Qiyas Certificate.jpg`),
    previewType: 'bootcamp',
  },
  {
    id: 'hackathon',
    tag: 'Hackathon',
    title: 'Advanced Digital Skills Hackathon',
    issuer: 'Addis Ababa University Qiyas Project · MoLS & World Bank',
    date: 'Oct 5, 2026',
    description:
      'Awarded for creativity, problem-solving, and collaborative engineering during the digital skills hackathon.',
    imageUrl: encodeURI(
      `${PUBLIC_PREFIX}/Nebiyu D Hackathon participation certificate.png`
    ),
    previewType: 'hackathon',
  },
  {
    id: 'udacity-data',
    tag: 'Nanodegree',
    title: 'Data Analysis Fundamentals',
    issuer: 'Udacity (Part of Accenture)',
    date: 'Sep 24, 2024',
    description:
      'Verified Nanodegree program completion covering foundational data analysis concepts and workflows.',
    imageUrl: encodeURI(`${PUBLIC_PREFIX}/Nebiyu D Udacity Certificate.png`),
    verifyUrl: 'https://confirm.udacity.com/XXNKQFUG',
    previewType: 'udacity',
  },
];

function CertificatePreview({ previewType }) {
  if (previewType === 'bootcamp') {
    return (
      <div className="cert-mock cert-mock-bootcamp" aria-hidden="true">
        <div className="cert-mock-banner">
          <span className="cert-mock-kicker">EASE-QIYAS · AAU &amp; EDI</span>
          <span className="cert-mock-heading-sky">
            FULL-STACK SOFTWARE DEVELOPMENT
          </span>
          <span className="cert-mock-ribbon-sky">
            CERTIFICATE OF COMPLETION
          </span>
        </div>
        <div className="cert-mock-recipient">Nebiyu Daniel Tamiru</div>
      </div>
    );
  }

  if (previewType === 'hackathon') {
    return (
      <div className="cert-mock cert-mock-hackathon" aria-hidden="true">
        <div className="cert-mock-banner">
          <span className="cert-mock-kicker">AAU QIYAS · WORLD BANK</span>
          <span className="cert-mock-heading">
            ADVANCED DIGITAL SKILLS HACKATHON
          </span>
          <span className="cert-mock-ribbon">PARTICIPATION CERTIFICATE</span>
        </div>
        <div className="cert-mock-recipient">Nebiyu Daniel Tamiru</div>
      </div>
    );
  }

  return (
    <div className="cert-mock cert-mock-udacity" aria-hidden="true">
      <div className="cert-mock-frame">
        <span className="cert-mock-u-mark">U</span>
        <span className="cert-mock-sub">VERIFIED NANODEGREE COMPLETION</span>
        <span className="cert-mock-heading-dark">
          Data Analysis Fundamentals
        </span>
        <span className="cert-mock-footer">UDACITY · Sep 24, 2024</span>
      </div>
    </div>
  );
}

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="certificates-section"
      aria-labelledby="certificates-heading"
    >
      <div className="certificates-container">
        <header className="certificates-header">
          <p className="certificates-kicker">CREDENTIALS &amp; ACHIEVEMENTS</p>
          <h2 id="certificates-heading" className="certificates-title">
            Certificates &amp; Recognition
          </h2>
          <span className="certificates-underline" aria-hidden="true" />
        </header>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-thumb">
                <span className="cert-tag">{cert.tag}</span>
                <CertificatePreview previewType={cert.previewType} />
              </div>

              <div className="cert-body">
                <div className="cert-meta">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>

                <div className="cert-footer">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-link"
                    >
                      Verify Credential
                    </a>
                  )}
                  <a
                    href={cert.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-view-link"
                  >
                    <span>View Certificate</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
