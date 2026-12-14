import { useEffect, useId, useRef, useState } from 'react';
import './Projects.css';

const PUBLIC_PREFIX = process.env.PUBLIC_URL || '';

const PROJECTS = [
  {
    id: 'foy-tech',
    number: '01',
    title: 'Foy-Tech Company Website',
    summary:
      'Public website for an Addis Ababa IT, media and broadcasting solutions provider.',
    image: `${PUBLIC_PREFIX}/projects/foy-tech.jpg`,
    imagePosition: 'center top',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    linkLabel: 'Visit foy-tech.com',
    linkUrl: 'https://foy-tech.com',
    highlights: [
      'Designed and developed the public corporate website for Foy-Tech in Addis Ababa.',
      'Organized about, IT solutions, media and broadcasting services, partners, and contact sections into one clear, navigable experience.',
    ],
  },
  {
    id: 'tms',
    number: '02',
    title: 'Training Management System',
    summary:
      'Multi-module platform with C# core logic, REST API, and TypeScript client layer.',
    theme: 'light-ui',
    stack: ['C#', 'REST API', 'TypeScript', 'HTML'],
    linkLabel: 'View on GitHub',
    linkUrl: 'https://github.com/Nebiyu-D',
    highlights: [
      'Built a multi-part system for managing training programs: a C# core module, a C# API, a TypeScript client data layer, and an HTML frontend.',
      'Separated the system into core, API, and client repositories to keep business logic, data access, and UI independent.',
    ],
  },
  {
    id: 'skillbridge',
    number: '03',
    title: 'SkillBridge Hiring Platform',
    summary:
      'Skills-first employer platform with live job studio, ranked pipeline, and SignalR.',
    image: `${PUBLIC_PREFIX}/projects/skillbridge.jpg`,
    imagePosition: 'center top',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'SignalR'],
    linkLabel: 'View on GitHub',
    linkUrl: 'https://github.com/Nebiyu-D',
    highlights: [
      'Built the employer side of a hackathon team hiring platform that matches candidates to jobs by verified skills.',
      'Developed a job posting studio with live preview and an applicant pipeline ranked by match score, with an in-page CV viewer.',
      'Added real-time application and status notifications powered by SignalR.',
    ],
  },
];

function ProjectThumbnail({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="project-thumb-img"
        style={{ objectPosition: project.imagePosition || 'center center' }}
      />
    );
  }

  return (
    <div className="thumb-canvas thumb-light" aria-hidden="true">
      <div className="mock-app-bar">
        <span className="mock-app-title">TMS Workspace</span>
        <span className="mock-app-btn" />
      </div>
      <div className="mock-app-grid">
        <div className="mock-app-panel">
          <span className="mock-bar-title" />
          <div className="mock-list-row" />
          <div className="mock-list-row short" />
          <div className="mock-list-row" />
        </div>
        <div className="mock-app-panel highlight">
          <span className="mock-bar-title" />
          <div className="mock-stat-row">
            <span className="mock-stat-chip" />
            <span className="mock-stat-chip accent" />
          </div>
          <div className="mock-list-row" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const modalTitleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (!selectedProject && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedProject(null);
    };

    dialog.addEventListener('close', handleClose);

    let cleanupLightDismiss;
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupLightDismiss) cleanupLightDismiss();
    };
  }, []);

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="projects-container">
        <header className="projects-header">
          <p className="projects-kicker">FEATURED PROJECTS</p>
          <h2 id="projects-heading" className="projects-title">
            Some of My Recent Work
          </h2>
          <span className="projects-underline" aria-hidden="true" />
        </header>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => {
            const isHighlighted = index === activeIndex;
            return (
              <article
                key={project.id}
                className={`project-card${isHighlighted ? ' is-highlighted' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className="project-thumb">
                  <span className="project-number">{project.number}</span>
                  <ProjectThumbnail project={project} />
                </div>

                <div className="project-body">
                  <h3 className="project-name">{project.title}</h3>
                  <p className="project-desc">{project.summary}</p>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="project-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>View Project</span>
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
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-dots" role="tablist" aria-label="Featured projects">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Highlight ${project.title}`}
              className={`projects-dot${index === activeIndex ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={modalTitleId}
        closedby="any"
      >
        {selectedProject && (
          <div className="project-dialog-card">
            <div className="project-dialog-top">
              <div>
                <span className="project-dialog-num">
                  PROJECT {selectedProject.number}
                </span>
                <h1 id={modalTitleId} className="project-dialog-title">
                  {selectedProject.title}
                </h1>
              </div>
              <button
                type="button"
                className="project-dialog-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                autoFocus
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <p className="project-dialog-summary">{selectedProject.summary}</p>

            <ul className="project-dialog-highlights">
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <ul className="project-dialog-stack" aria-label="Technologies used">
              {selectedProject.stack.map((tech) => (
                <li key={tech} className="project-stack-pill">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="project-dialog-actions">
              <a
                href={selectedProject.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-dialog-ext"
              >
                <span>{selectedProject.linkLabel}</span>
                <svg
                  width="15"
                  height="15"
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
        )}
      </dialog>
    </section>
  );
}
