import React from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from '@mui/material';

const WorkSection = ({ data }) => {
  const detailPath = data.caseStudy && data.slug ? `/projects/${data.slug}` : null;

  return (
    <div className='proj-card-new'>
      <div className="proj-image-container-new">
        {detailPath ? (
          <Link to={detailPath} className="proj-image-wrapper-new proj-image-link-new">
            {data.img ? (
              <img src={data.img} alt={data.title} className="proj-img-new" />
            ) : (
              <div className="proj-placeholder-new">
                <span>{data.title.charAt(0)}</span>
              </div>
            )}
          </Link>
        ) : (
          <div className="proj-image-wrapper-new">
            {data.img ? (
              <img src={data.img} alt={data.title} className="proj-img-new" />
            ) : (
              <div className="proj-placeholder-new">
                <span>{data.title.charAt(0)}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="proj-content-new">
        <div className="proj-header-new">
          {detailPath ? (
            <Link to={detailPath} className="proj-title-link-new">
              <h3 className="proj-title-new">{data.title}</h3>
            </Link>
          ) : (
            <h3 className="proj-title-new">{data.title}</h3>
          )}
          
          <div className="proj-links-new">
            {detailPath && (
              <Tooltip title="Case Study" arrow placement="top">
                <Link
                  to={detailPath}
                  className="proj-icon-btn-new proj-pill-accent-new"
                  aria-label={`View ${data.title} case study`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </Link>
              </Tooltip>
            )}
            {data.link && (
              <Tooltip title="Live Site" arrow placement="top">
                <a
                  href={data.link}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-icon-btn-new"
                  aria-label={`Open ${data.title} live site`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </Tooltip>
            )}
            {data.github && (
              <Tooltip title="Source Code" arrow placement="top">
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-icon-btn-new"
                  aria-label={`View ${data.title} source code`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </Tooltip>
            )}
          </div>
        </div>

        <Tooltip title={data.desc} arrow placement="bottom-start" enterTouchDelay={0}>
          <p className="proj-description-new">{data.desc}</p>
        </Tooltip>

        {data.tech && (
          <div className="proj-tech-tags-new">
            {data.tech.map((techItem, index) => (
              <span key={index} className="proj-tech-tag-new">
                {techItem}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkSection;
