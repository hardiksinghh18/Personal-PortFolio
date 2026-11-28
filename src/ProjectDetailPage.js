import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { allProjects } from './components/AllProjects';
import Navbar from './Navbar';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/Footer';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveChallengeIdx(0);
  }, [slug]);

  const project = allProjects.find((p) => p.slug === slug && p.caseStudy);

  if (!project) {
    return (
      <div className="proj-detail-page">
        <ThemeToggle />
        <Navbar />
        <main className="proj-detail-v2-container proj-detail-not-found">
          <h1 className="proj-detail-v2-title">Project Not Found</h1>
          <p className="proj-detail-v2-tagline">
            This project case study is not available yet.
          </p>
          <button
            className="view-all-btn-modern-new"
            onClick={() => navigate('/projects')}
          >
            Back to All Projects
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  const { caseStudy } = project;
  const challenges = caseStudy.challenges || [];
  const activeChallenge = challenges[activeChallengeIdx] || challenges[0];

  return (
    <div className="proj-detail-page">
      <ThemeToggle />
      <Navbar />

      <main className="proj-detail-v2-container">
        {/* Top Bar */}
        <div className="proj-detail-topbar">
          <button
            type="button"
            className="proj-detail-back-btn"
            onClick={() => navigate(-1)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <div className="proj-detail-breadcrumb">
            <Link to="/projects">Projects</Link>
            <span>/</span>
            <span>{project.title}</span>
          </div>
        </div>

        {/* Split Hero: Editorial Info Left + Framed Showcase Right */}
        <header className="proj-detail-v2-hero">
          <div className="proj-detail-v2-hero-left">
            <div className="proj-detail-meta-row">
              <span className="proj-detail-category">{caseStudy.category}</span>
              <span className="proj-detail-status-pill">
                <span className="proj-detail-live-dot" />
                {caseStudy.status}
              </span>
            </div>

            <h1 className="proj-detail-v2-title">{project.title}</h1>
            <p className="proj-detail-v2-tagline">{caseStudy.tagline}</p>

            <div className="proj-detail-actions">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-detail-cta-primary"
                >
                  {caseStudy.liveLabel || 'Try It'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-detail-cta-secondary"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  Source Code
                </a>
              )}
            </div>
          </div>

          {project.img && (
            <div className="proj-detail-v2-hero-media">
              <div className="proj-detail-v2-frame">
                <img
                  src={project.img}
                  alt={`${project.title} preview`}
                  className="proj-detail-v2-img"
                />
              </div>
            </div>
          )}
        </header>

        {/* 2-Column Editorial Layout: Sticky Spec Sidebar + Main Case Study */}
        <div className="proj-detail-v2-layout">
          {/* Left Sticky Spec Sheet */}
          <aside className="proj-detail-v2-sidebar">
            {caseStudy.statusDelivery && (
              <div className="proj-detail-v2-spec-card">
                <span className="proj-detail-v2-sidebar-label">Status &amp; Delivery</span>
                <div className="proj-detail-v2-spec-list">
                  {caseStudy.statusDelivery.map((item, idx) => (
                    <div key={idx} className="proj-detail-v2-spec-row">
                      <span className="proj-detail-v2-spec-key">{item.label}</span>
                      <span className="proj-detail-v2-spec-val">{item.value}</span>
                      <span className="proj-detail-v2-spec-sub">{item.subtext}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {caseStudy.techStack && (
              <div className="proj-detail-v2-spec-card">
                <span className="proj-detail-v2-sidebar-label">Tech Stack</span>
                <div className="proj-detail-v2-stack-wrap">
                  {caseStudy.techStack.map((tech, idx) => (
                    <span key={idx} className="proj-tech-tag-new proj-detail-v2-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Main Content */}
          <div className="proj-detail-v2-main">
            {/* Key Highlights - Bento Grid */}
            {caseStudy.highlights && (
              <section className="proj-detail-v2-section">
                <h2 className="section-heading-minimal">Key Highlights.</h2>
                <div className="proj-detail-v2-bento">
                  {caseStudy.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className={`proj-detail-v2-bento-card ${
                        idx === 0 ? 'proj-detail-v2-bento-wide' : ''
                      }`}
                    >
                      <span className="proj-detail-v2-card-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="proj-detail-v2-card-text">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Contributions - Vertical Timeline */}
            {caseStudy.contributions && (
              <section className="proj-detail-v2-section">
                <h2 className="section-heading-minimal">Contributions.</h2>
                <div className="proj-detail-v2-timeline">
                  {caseStudy.contributions.map((item, idx) => (
                    <div key={idx} className="proj-detail-v2-timeline-item">
                      <div className="proj-detail-v2-timeline-marker">
                        <span>{idx + 1}</span>
                      </div>
                      <div className="proj-detail-v2-timeline-body">
                        <h3 className="proj-detail-item-title">{item.title}</h3>
                        <p className="proj-detail-item-desc">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Engineering Challenges - Interactive Inspector */}
            {challenges.length > 0 && (
              <section className="proj-detail-v2-section">
                <h2 className="section-heading-minimal">Engineering Challenges.</h2>
                <div className="proj-detail-v2-inspector">
                  <div className="proj-detail-v2-tabs" role="tablist">
                    {challenges.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={activeChallengeIdx === idx}
                        className={`proj-detail-v2-tab ${
                          activeChallengeIdx === idx ? 'is-active' : ''
                        }`}
                        onClick={() => setActiveChallengeIdx(idx)}
                      >
                        <span className="proj-detail-v2-tab-idx">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="proj-detail-v2-tab-title">{item.title}</span>
                      </button>
                    ))}
                  </div>

                  {activeChallenge && (
                    <div className="proj-detail-v2-inspector-pane" role="tabpanel">
                      <span className="proj-detail-v2-pane-kicker">
                        Challenge {String(activeChallengeIdx + 1).padStart(2, '0')} · Resolution
                      </span>
                      <h3 className="proj-detail-v2-pane-title">
                        {activeChallenge.title}
                      </h3>
                      <p className="proj-detail-v2-pane-desc">
                        {activeChallenge.detail}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Roadmap - Horizontal Cards */}
            {caseStudy.roadmap && (
              <section className="proj-detail-v2-section">
                <h2 className="section-heading-minimal">Roadmap &amp; What&apos;s Next.</h2>
                <div className="proj-detail-v2-roadmap-grid">
                  {caseStudy.roadmap.map((item, idx) => (
                    <div key={idx} className="proj-detail-v2-roadmap-card">
                      <span className="proj-detail-v2-roadmap-badge">Planned</span>
                      <p className="proj-detail-v2-roadmap-text">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="proj-detail-bottom-nav">
          <Link to="/projects" className="proj-detail-cta-secondary">
            ← All Projects
          </Link>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="proj-detail-cta-primary"
            >
              Visit {project.title}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
