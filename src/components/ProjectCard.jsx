import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div 
      className="project-comic-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/projects/${project.id}`);
        }
      }}
    >
      {/* Project Image */}
      <div className="project-thumbnail-wrapper">
        <img 
          src={project.image} 
          alt={project.brandName || project.title} 
          className="project-thumbnail"
          loading="lazy"
        />
      </div>

      {/* Project Name & Tech Stack */}
      <div className="project-info">
        <h3 className="project-title">{project.brandName || project.title}</h3>

        <div className="project-tags">
          {project.tags.slice(0, 5).map((tag, idx) => (
            <span key={idx} className="project-tag-pill">
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="project-tag-pill">+{project.tags.length - 5}</span>
          )}
        </div>
      </div>
    </div>
  );
}
