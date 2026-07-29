import React, { useState } from 'react';
import { Layers, Terminal, Database, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';
import './Skills.css';

interface Skill {
  name: string;
  level: number; // Percentage value for styling the visual meter
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories: Record<string, SkillCategory> = {
    Languages: {
      title: 'Languages',
      icon: <Cpu size={20} />,
      skills: [
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'C++', level: 75 },
        { name: 'C', level: 70 },
      ],
    },
    Frontend: {
      title: 'Frontend',
      icon: <Layers size={20} />,
      skills: [
        { name: 'React.js', level: 92 },
        { name: 'Next.js', level: 88 },
        { name: 'Svelte', level: 80 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Component Libraries', level: 85 },
      ],
    },
    Backend: {
      title: 'Backend',
      icon: <Terminal size={20} />,
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 90 },
        { name: 'NestJS', level: 82 },
        { name: 'REST API Development', level: 92 },
        { name: 'Redis/BullMQ', level: 92 },
      ],
    },
    Databases: {
      title: 'Databases',
      icon: <Database size={20} />,
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 88 },
        { name: 'MongoDB', level: 80 },
      ],
    },
    SecurityTools: {
      title: 'APIs & DevOps',
      icon: <ShieldCheck size={20} />,
      skills: [
        { name: 'OAuth & JWT Auth', level: 88 },
        { name: 'API Integrations / Clerk', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'Git & GitHub', level: 92 },
        { name: 'CI/CD Fundamentals', level: 70 },
      ],
    },
  };

  const tabs = ['All', 'Languages', 'Frontend', 'Backend', 'Databases', 'APIs & DevOps'];

  const getFilteredCategories = () => {
    if (activeTab === 'All') return Object.values(categories);
    if (activeTab === 'APIs & DevOps') return [categories.SecurityTools];
    return [categories[activeTab]];
  };

  return (
    <section className="section" id="skills">
      <h2 className="section-title">Technical Skills</h2>

      {/* Tabs */}
      <div className="skills-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {getFilteredCategories().map((cat, idx) => (
          <div key={idx} className="skills-category-card glass-card">
            <div className="category-header">
              <span className="category-icon">{cat.icon}</span>
              <h3>{cat.title}</h3>
            </div>
            <div className="skills-list">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <CheckCircle2 size={16} className="skill-check-icon" />
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
