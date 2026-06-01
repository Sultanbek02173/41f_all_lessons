import React from 'react';
import './work.css';
import work1 from '../../img/story1.png';
import work2 from '../../img/story2.png';
import work3 from '../../img/story3.png';

const PORTFOLIO_PROJECTS = [
  {
    title: 'Metropolitan Commercial Center',
    category: 'Commercial Development',
    img: work1,
    year: '2024'
  },
  {
    title: 'The Grand Residence',
    category: 'Luxury Residential',
    img: work2,
    year: '2025'
  },
  {
    title: 'Industrial Logistics Hub',
    category: 'Infrastructure & Logistics',
    img: work3,
    year: '2023'
  }
];

export default function Work() {
  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-header">
          <div className="header-subtitle">PORTFOLIO</div>
          <h2>OUR RECENT WORKS</h2>
          <div className="header-bar"></div>
        </div>
        
        <div className="portfolio-grid">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <div className="portfolio-card" key={idx}>
              <div className="portfolio-image-wrapper">
                <img src={project.img} alt={project.title} className="portfolio-image" />
                <div className="portfolio-overlay">
                  <div className="project-details">
                    <span className="project-year">{project.year}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-category">{project.category}</p>
                    <button className="view-project-btn">VIEW DETAILS</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
