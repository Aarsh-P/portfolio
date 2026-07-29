import React from 'react';
import { User, Code2, Award, BookOpen } from 'lucide-react';
import './About.css';

export const About: React.FC = () => {
  const stats = [
    {
      icon: <Award className="stat-icon" />,
      value: '1.5+ Years',
      label: 'Professional Experience',
    },
    {
      icon: <Code2 className="stat-icon" />,
      value: '3+ Major',
      label: 'Production grade SaaS / Web Projects Built',
    },
    {
      icon: <BookOpen className="stat-icon" />,
      value: 'B.E.',
      label: 'Computer Engineering Graduate',
    },
  ];

  return (
    <section className="section" id="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-grid">
        <div className="about-text glass-card">
          <div className="about-header">
            <User className="header-icon" />
            <h3>My Journey</h3>
          </div>
          <p>
            I am a passionate Full-Stack Developer dedicated to engineering clean, efficient, and scalable web platforms. With a solid foundation in computer engineering and hands-on professional expertise, I specialize in the modern JavaScript ecosystem.
          </p>
          <p>
            Throughout my career, I've designed and shipped client-facing products, built complex RESTful API architectures, implemented secure OAuth/JWT authentication flows, integrated subscription billing pipelines, and optimized cloud and database performance. I enjoy working on challenges that bridge beautiful UI experiences with high-performance backends.
          </p>
        </div>

        <div className="about-stats">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card glass-card">
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
