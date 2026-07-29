import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      role: 'Associate Full-Stack Developer',
      company: 'ZealousWeb',
      location: 'Ahmedabad, India',
      period: 'Jan 2025 – Present',
      description: [
        'Developed and maintained multiple client-facing and in-house projects using React.js, Next.js, Svelte, Node.js, Express.js, and NestJS.',
        'Designed and implemented RESTful APIs, authentication/authorization workflows, and database-driven features using PostgreSQL and MySQL.',
        'Integrated third-party services including payment gateways, OAuth authentication, webhooks, Google Maps API, and external business APIs.',
        'Participated in code reviews, bug fixing, feature enhancements, and deployment activities across projects using Git and Docker.'
      ],
    },
    {
      role: '.NET Intern',
      company: 'TatvaSoft',
      location: 'Ahmedabad, India',
      period: 'June 2024 – July 2024',
      description: [
        'Built a web application, "Virtual Community Service," using .NET Web API, Angular, and PostgreSQL.',
        'Gained hands-on experience integrating .NET backend services with an Angular frontend framework.'
      ],
    },
  ];

  return (
    <section className="section" id="experience">
      <h2 className="section-title">Work Experience</h2>

      <div className="timeline">
        <div className="timeline-line"></div>
        {experiences.map((exp, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-marker">
              <Briefcase size={18} />
            </div>
            
            <div className="timeline-content glass-card">
              <div className="timeline-header">
                <div>
                  <h3 className="role-title">{exp.role}</h3>
                  <h4 className="company-title">{exp.company}</h4>
                </div>
                <div className="timeline-meta">
                  <div className="meta-item">
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>
              
              <ul className="timeline-bullets">
                {exp.description.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
