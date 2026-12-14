import './Hero.css';

const PHOTO_PATH = `${process.env.PUBLIC_URL || ''}/_MG_61382.jpg`;

function TechIcons() {
  return (
    <ul className="tech-list" aria-label="Technologies I work with">
      <li className="tech-item" title="HTML5">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="HTML5">
          <path fill="#E44D26" d="M5.5 3h21l-1.9 21.5L16 27l-8.6-2.5L5.5 3z" />
          <path fill="#F16529" d="M16 4.8v20.3l7-2 1.6-18.3H16z" />
          <path
            fill="#EBEBEB"
            d="M16 12.6h-3.6l-.2-2.7H16V7.3H9.3l.7 7.9H16v-2.6zm0 6.8l-3-.8-.2-2.1h-2.6l.3 4.1 5.5 1.5v-2.7z"
          />
          <path
            fill="#FFF"
            d="M16 12.6v2.6h3.3l-.3 3.4-3 .8v2.7l5.5-1.5.7-8H16zm0-5.3v2.6h6.4l.2-2.6H16z"
          />
        </svg>
      </li>

      <li className="tech-item" title="CSS3">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="CSS3">
          <path fill="#1572B6" d="M5.5 3h21l-1.9 21.5L16 27l-8.6-2.5L5.5 3z" />
          <path fill="#33A9DC" d="M16 4.8v20.3l7-2 1.6-18.3H16z" />
          <path
            fill="#FFF"
            d="M16 12.6h6.1l.2-2.7H16V7.3H9.3l.2 2.6h6.5v2.7zm0 6.8l-3-.8-.2-2.1h-2.6l.3 4.1 5.5 1.5v-2.7z"
          />
          <path
            fill="#EBEBEB"
            d="M16 12.6v2.6h3.3l-.3 3.4-3 .8v2.7l5.5-1.5.7-8H16z"
          />
        </svg>
      </li>

      <li className="tech-item" title="JavaScript">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="JavaScript">
          <rect width="26" height="26" x="3" y="3" rx="3" fill="#F7DF1E" />
          <path
            fill="#1A1A1A"
            d="M17.2 22.9c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.7.6 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.4 0-3.9-1.1-4.6-2.6l2.1-1.1zm-7.9.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.7-3.7 3.7-2 0-3.1-1-3.7-2.2l2-1.3z"
          />
        </svg>
      </li>

      <li className="tech-item" title="TypeScript">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="TypeScript">
          <rect width="26" height="26" x="3" y="3" rx="3" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M15.4 16.4H12v9.8H9.5v-9.8H6.1v-2.1h9.3v2.1zm10.4 6.6c0 2-1.5 3.4-4.1 3.4-1.5 0-2.9-.4-3.8-1.1v-2.4c1 .7 2.2 1.2 3.5 1.2 1.1 0 1.8-.4 1.8-1.1 0-.7-.5-1-1.9-1.5-1.9-.7-3.1-1.6-3.1-3.4 0-2 1.5-3.3 3.9-3.3 1.3 0 2.5.3 3.3.8l-.8 2.1c-.8-.5-1.7-.7-2.5-.7-1 0-1.5.4-1.5 1 0 .7.5 1 1.8 1.5 2 .7 3.4 1.6 3.4 3.5z"
          />
        </svg>
      </li>

      <li className="tech-item" title="React">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="React">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse
              cx="16"
              cy="16"
              rx="12"
              ry="4.8"
              transform="rotate(60 16 16)"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="12"
              ry="4.8"
              transform="rotate(120 16 16)"
            />
          </g>
        </svg>
      </li>

      <li className="tech-item" title="Angular">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="Angular">
          <path fill="#DD0031" d="M16 3L4.2 7.2l1.8 15.6L16 28.5l10-5.7 1.8-15.6L16 3z" />
          <path fill="#C3002F" d="M16 3v25.5l10-5.7 1.8-15.6L16 3z" />
          <path
            fill="#FFF"
            d="M16 7.1L9.2 22.3h2.5l1.4-3.4h5.8l1.4 3.4h2.5L16 7.1zm2 9.7h-4l2-4.8 2 4.8z"
          />
        </svg>
      </li>

      <li className="tech-item" title="C#">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="C#">
          <path
            fill="#68217A"
            d="M16 2.5L28 9.4v13.2L16 29.5 4 22.6V9.4L16 2.5z"
          />
          <path
            fill="#9B4F96"
            d="M28 9.4v13.2L16 29.5V16l12-6.6z"
            opacity="0.7"
          />
          <path
            fill="#FFF"
            d="M15.8 21.5a5.5 5.5 0 1 1 3.7-9.6l-1.9 1.9a2.8 2.8 0 1 0 0 4.4l1.9 1.9a5.5 5.5 0 0 1-3.7 1.4zm5.2-7.3h1.1v1.4h1.3v-1.4h1.1v1.4h1.1v1h-1.1v1.2h1.1v1h-1.1v1.4h-1.1v-1.4h-1.3v1.4H21v-1.4h-1.1v-1H21v-1.2h-1.1v-1H21v-1.4zm1.1 2.4v1.2h1.3v-1.2h-1.3z"
          />
        </svg>
      </li>

      <li className="tech-item" title="Git">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-label="Git">
          <path
            fill="#F05032"
            d="M28.4 14.8L17.2 3.6a1.7 1.7 0 0 0-2.4 0l-2.3 2.3 3 3a2 2 0 0 1 2.5 2.5l2.9 2.9a2 2 0 1 1-1.2 1.1l-2.7-2.7v7.1a2 2 0 1 1-1.6-.1v-7.2a2 2 0 0 1-1.1-2.6l-2.9-2.9-7.8 7.8a1.7 1.7 0 0 0 0 2.4l11.2 11.2a1.7 1.7 0 0 0 2.4 0l11.2-11.2a1.7 1.7 0 0 0 0-2.4z"
          />
        </svg>
      </li>
    </ul>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-ambient" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-badge">I&apos;M A SOFTWARE DEVELOPER</p>

          <h1 id="hero-heading" className="hero-title">
            Hi, I&rsquo;m <span className="hero-name">Nebiyu</span>
            <br />
            I build things for the web.
          </h1>

          <p className="hero-subtitle">
            I&apos;m a Computer Science graduate and software developer
            passionate about building responsive web applications across the
            stack—from React and Angular interfaces to C# back-end APIs.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-cta-primary">
              <span>View My Work</span>
              <svg
                width="16"
                height="16"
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

          <div className="hero-tech">
            <p className="hero-tech-label">TECHNOLOGIES I WORK WITH</p>
            <TechIcons />
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-dots" aria-hidden="true" />
          <div className="hero-circle-glow" aria-hidden="true" />

          <div className="hero-portrait-ring">
            <img
              src={PHOTO_PATH}
              alt="Nebiyu Daniel portrait"
              className="hero-portrait"
            />
            <div className="hero-portrait-vignette" aria-hidden="true" />
          </div>

          <svg
            className="hero-arrow-doodle"
            viewBox="0 0 90 95"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 84C14 73 11 52 24 44C35 37 44 50 36 59C29 66 19 60 22 46C26 30 43 18 65 11"
              stroke="rgba(226, 232, 240, 0.52)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M55 7L67 10L61 21"
              stroke="rgba(226, 232, 240, 0.52)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="code-card" aria-label="Developer profile snippet">
            <div className="code-card-header">
              <span className="code-card-label">&lt;/&gt; Code</span>
              <span className="code-card-dot" aria-hidden="true" />
            </div>
            <pre className="code-card-body">
              <code>
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">developer</span>{' '}
                <span className="tok-op">=</span> {'{\n'}
                {'  '}
                <span className="tok-prop">name</span>:{' '}
                <span className="tok-str">&quot;Nebiyu&quot;</span>,{'\n'}
                {'  '}
                <span className="tok-prop">skills</span>: [
                <span className="tok-str">&quot;React&quot;</span>,{' '}
                <span className="tok-str">&quot;Angular&quot;</span>,{'\n'}
                {'    '}
                <span className="tok-str">&quot;TypeScript&quot;</span>,{' '}
                <span className="tok-str">&quot;C#&quot;</span>],{'\n'}
                {'  '}
                <span className="tok-prop">passion</span>:{' '}
                <span className="tok-str">&quot;Building things</span>
                {'\n'}
                {'    '}
                <span className="tok-str">for the web&quot;</span>
                {'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
