import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-content animate-fade-in-up">
        <div className="badge hero-badge">Available for full-time roles & projects</div>
        
        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text">Aarsh Patel</span>
        </h1>
        
        <h2 className="hero-subtitle">
          Full-Stack Developer
        </h2>
        
        <p className="hero-description">
          I build scalable web applications and third-party integrations with 1.5+ years of professional experience using React, Next.js, Svelte, Node.js, and NestJS.
        </p>
        
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View My Projects <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <a href="#about" aria-label="Scroll down">
          <ChevronDown size={28} className="scroll-arrow" />
        </a>
      </div>
    </section>
  );
};
