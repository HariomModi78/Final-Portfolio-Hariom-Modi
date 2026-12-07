import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Globe, Layers, Server } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';
import ChapterLabel from '../components/ChapterLabel';
import CornerStamps from '../components/CornerStamps';
import ProjectCard from '../components/ProjectCard';
import MangaBanner from '../components/MangaBanner';
import projDeskImg from '../assets/images/projects-desk-illustration.png';
import { animateCards, animateSection } from '../animations/animations';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const containerRef = useRef(null);
  const cardsGridRef = useRef(null);

  useEffect(() => {
    const cleanup = animateSection(containerRef);
    const cleanupCards = animateCards(cardsGridRef);
    return () => {
      if (cleanup) cleanup();
      if (cleanupCards) cleanupCards();
    };
  }, [activeCategory]);

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category.includes(activeCategory));

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'sparkles': return <Sparkles size={16} />;
      case 'globe': return <Globe size={16} />;
      case 'layers': return <Layers size={16} />;
      case 'server': return <Server size={16} />;
      default: return <Sparkles size={16} />;
    }
  };

  return (
    <div className="page-wrapper projects-page" ref={containerRef}>
      <CornerStamps positions={['top-left', 'bottom-right']} />

      <section className="section projects-header-section">
        <div className="container">
          {/* Header Layout */}
          <div className="projects-header-grid">
            <div className="projects-header-info">
              <ChapterLabel chapter="CHAPTER 03" title="SELECTED WORK" />
              <h1 className="section-title">
                THINGS I'VE <span className="text-red">BUILT.</span>
              </h1>
              <p className="projects-lead-desc">
                Production-deployed full-stack web applications engineered with verified architecture, RESTful APIs, and responsive design.
              </p>
            </div>

            {/* Right Manga Laptop & Mug Illustration */}
            <div className="projects-desk-visual">
              <div className="projects-doodle-text">
                <span className="comic-note">Real Projects →</span>
                <span className="hand-drawn-line" style={{ maxWidth: '140px' }}></span>
              </div>
              <div className="projects-desk-panel manga-panel">
                <img 
                  src={projDeskImg} 
                  alt="Manga Laptop and Coffee Mug" 
                  className="projects-desk-img" 
                />
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="projects-filter-bar">
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  className={`btn-filter ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="filter-icon">{getCategoryIcon(cat.icon)}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Outer Showcase Card containing clean Project Cards */}
          <div className="projects-outer-card comic-card" ref={cardsGridRef}>
            <div className="projects-outer-header">
              <div className="projects-outer-title-group">
                <span className="chapter-badge" style={{ transform: 'none', marginBottom: 0 }}>
                  SELECTED WORK
                </span>
                <span className="projects-count-pill">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'PROJECT' : 'PROJECTS'}
                </span>
              </div>
              <span className="comic-note" style={{ fontSize: '1.05rem' }}>
                Click any card for full details →
              </span>
            </div>

            <div className="projects-cards-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Bottom Manga CTA Banner */}
          <MangaBanner />
        </div>
      </section>
    </div>
  );
}
