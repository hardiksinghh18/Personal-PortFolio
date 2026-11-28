import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from '@mui/material';
import { allProjects } from './components/AllProjects';
import WorkSection from './components/WorkSection';
import Navbar from './Navbar';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/Footer';

const AllProjectsPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const flagshipProjects = allProjects.filter((project) => Boolean(project.caseStudy));
    const archiveProjects = allProjects.filter((project) => !project.caseStudy);

    return (
        <div className="all-projects-page">
            <ThemeToggle />
            <Navbar />

            <main className="projects-gallery-section projects-gallery-v2">
                <div className="gallery-header-v2">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <i className='bx bx-left-arrow-alt'></i>
                        Back to Home
                    </button>

                    <div className="gallery-title-block">
                        <h1 className="gallery-main-title">All Projects.</h1>
                        <p className="gallery-main-subtitle">
                            Selected full-stack builds with detailed case studies, alongside earlier web projects.
                        </p>
                    </div>
                </div>

                {/* Tier 1: Featured Projects (2x2 Showcase Grid) */}
                <section className="gallery-tier-section">
                    <div className="gallery-tier-header">
                        <h2 className="section-heading-minimal gallery-tier-heading">Featured Projects.</h2>
                        <span className="gallery-count-pill">
                            {String(flagshipProjects.length).padStart(2, '0')} Projects
                        </span>
                    </div>

                    <div className="projects-grid-new">
                        <div className="grid-divider-v"></div>
                        {flagshipProjects.length > 2 && <div className="grid-divider-h"></div>}
                        {flagshipProjects.map((element) => (
                            <WorkSection key={element.id} data={element} />
                        ))}
                    </div>
                </section>

                {/* Tier 2: Other Projects (Compact 3-Column Grid with Thumbnails) */}
                <section className="gallery-tier-section gallery-archive-tier">
                    <div className="gallery-tier-header">
                        <h2 className="section-heading-minimal gallery-tier-heading">Other Projects.</h2>
                        <span className="gallery-count-pill">
                            {String(archiveProjects.length).padStart(2, '0')} Projects
                        </span>
                    </div>

                    <div className="archive-grid-new">
                        {archiveProjects.map((project, idx) => (
                            <article key={`${project.id}-${idx}`} className="archive-card-new">
                                <div className="archive-card-thumb">
                                    {project.img ? (
                                        <img src={project.img} alt={project.title} className="archive-card-img" />
                                    ) : (
                                        <div className="proj-placeholder-new archive-placeholder">
                                            <span>{project.title.charAt(0)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="archive-card-top">
                                    <h3 className="archive-card-title">{project.title}</h3>
                                    <div className="proj-links-new">
                                        {project.link && (
                                            <Tooltip title="Live Site" arrow placement="top">
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="proj-icon-btn-new archive-icon-btn"
                                                    aria-label={`Open ${project.title} live site`}
                                                >
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                        <polyline points="15 3 21 3 21 9" />
                                                        <line x1="10" y1="14" x2="21" y2="3" />
                                                    </svg>
                                                </a>
                                            </Tooltip>
                                        )}
                                        {project.github && (
                                            <Tooltip title="Source Code" arrow placement="top">
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="proj-icon-btn-new archive-icon-btn"
                                                    aria-label={`View ${project.title} source code`}
                                                >
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                                    </svg>
                                                </a>
                                            </Tooltip>
                                        )}
                                    </div>
                                </div>

                                <Tooltip title={project.desc} arrow placement="bottom-start" enterTouchDelay={0}>
                                    <p className="archive-card-desc">{project.desc}</p>
                                </Tooltip>

                                {project.tech && (
                                    <div className="archive-card-tags">
                                        {project.tech.slice(0, 4).map((techItem, tIdx) => (
                                            <span key={tIdx} className="proj-tech-tag-new archive-tech-tag">
                                                {techItem}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default AllProjectsPage;
