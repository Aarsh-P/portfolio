import React, { useState } from 'react';
import { ExternalLink, Sparkles, X, Layers, Database, ShieldCheck, Zap, Cpu, Layout } from 'lucide-react';
import './Projects.css';

interface Project {
  id: string;
  title: string;
  tagline: string;
  tags: string[];
  features: string[];
  link?: string;
  linkText?: string;
  github?: string;
  githubText?: string;
  hasDetailedModal?: boolean;
}

export const Projects: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');

  const projects: Project[] = [
    {
      id: 'local-reviews',
      title: 'Local Reviews 2.0',
      tagline: 'Enterprise-Grade Reputation Management & Directory Automation SaaS',
      tags: ['Next.js 16', 'NestJS', 'PostgreSQL', 'Stripe', 'Clerk', 'Redis', 'BullMQ', 'Sentry'],
      features: [
        'Aggregates reviews from Google, Facebook, Yelp, and other platforms into a unified dashboard via a provider-agnostic registry.',
        'Features an AI-powered response assistant with location-specific tone rules and Redis distributed concurrency locks.',
        'Fully integrated with Chatmeter for automated directory listing provisioning, iframe SSO token caching, and bulk deactivation.',
        'Secured with strict pre-filtered multi-tenancy making IDOR database queries structurally impossible.'
      ],
      hasDetailedModal: true,
    },
    {
      id: 'smartpost',
      title: 'SmartPost',
      tagline: 'Google Business Profile Posting Engine',
      tags: ['Next.js', 'Node.js', 'Express.js', 'MySQL', 'Google API', 'OAuth 2.0', 'Redux', 'Webflow Apps SDK'],
      features: [
        'Developed a native Webflow App integration publishing CMS posts, events, and offers directly to Google Business Profile.',
        'Engineered live sync workflows that automatically map fields (title, desc, images, CTAs) and detect CMS changes.',
        'Implemented scheduled publishing pipelines to manage campaign releases directly from the Webflow interface.',
        'Integrated AI-Enhanced Posting to auto-suggest optimal titles, content summaries, and hashtags for local SEO.',
        'Designed multi-location dashboard support to publish globally or assign posts to specific business locations.',
        'Managed secure Google API communication and OAuth 2.0 compliance, adhering to Webflow App Store policies.'
      ],
      hasDetailedModal: true,
      link: 'https://webflow.com/apps/detail/smartpost-for-gbp',
      linkText: 'View on Webflow Store',
    },
  ];

  const closeModal = () => {
    setActiveModal(null);
    setActiveTab('overview');
  };

  return (
    <section className="section" id="projects">
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card glass-card">
            <div className="project-decor">
              <Sparkles size={16} className="decor-icon" />
              <span>SaaS Platform</span>
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <h4 className="project-tagline">{project.tagline}</h4>

              <div className="project-tags">
                {project.tags.slice(0, 9).map((tag, tIdx) => (
                  <span key={tIdx} className="badge project-tag">{tag}</span>
                ))}
                {project.tags.length > 9 && (
                  <span className="badge project-tag">+{project.tags.length - 6} more</span>
                )}
              </div>

              <ul className="project-features">
                {project.features.slice(0, 4).map((feature, fIdx) => (
                  <li key={fIdx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-footer">
              {project.hasDetailedModal && (
                <button
                  onClick={() => setActiveModal(project.id)}
                  className="btn btn-secondary project-btn"
                >
                  Explore Details
                </button>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary project-btn"
                >
                  <svg stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="16" height="16">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  {project.githubText || 'Code'}
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary project-btn"
                >
                  {project.linkText || 'Live Demo'} <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Project Modal */}
      {activeModal === 'local-reviews' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close modal">
              <X size={24} />
            </button>

            <div className="modal-header">
              <span className="badge">Project Deep Dive</span>
              <h2>Local Reviews 2.0</h2>
              <p className="modal-subtitle">Enterprise Reputation Management & Directory Automation SaaS</p>
            </div>

            {/* Modal Tabs */}
            <div className="modal-tabs">
              <button
                className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`modal-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
                onClick={() => setActiveTab('features')}
              >
                Features
              </button>
              <button
                className={`modal-tab-btn ${activeTab === 'apis' ? 'active' : ''}`}
                onClick={() => setActiveTab('apis')}
              >
                Integrations & Tech
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="modal-body">
              {activeTab === 'overview' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Project Overview</h3>
                  <p>
                    <strong>Local Reviews 2.0</strong> is an enterprise-grade SaaS platform designed for multi-location reputation management and listing optimization.
                  </p>
                  <p>
                    The platform enables multi-location businesses to monitor, respond to, and analyze customer reviews across every major review platform from a single dashboard. It integrates AI-powered response drafting, Chatmeter listing provisioning, multi-location directory single sign-on (SSO), and robust Stripe subscription billing.
                  </p>
                  <div className="highlights-grid">
                    <div className="highlight-item">
                      <Layers size={20} className="highlight-icon" />
                      <h4>Scalable Architecture</h4>
                      <p>Robust framework dividing front-end dashboards, admin panels, and shared modules.</p>
                    </div>
                    <div className="highlight-item">
                      <ShieldCheck size={20} className="highlight-icon" />
                      <h4>Zero-IDOR Security</h4>
                      <p>Tenant isolation pre-filtered at the Prisma Database layer via a dedicated TenantService.</p>
                    </div>
                    <div className="highlight-item">
                      <Database size={20} className="highlight-icon" />
                      <h4>High Capacity Data</h4>
                      <p>28 database models with audit triggers, Redis token caching, and BullMQ task queues.</p>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'features' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Key Features &amp; Perks</h3>
                  <ul className="features-list">
                    <li><strong>Unified Review Dashboard:</strong> Consolidates reviews from Google, Facebook, Yelp, TripAdvisor, and more into a single interface.</li>
                    <li><strong>AI-Powered Response Assistant:</strong> Generates draft replies tailored to each location’s tone and compliance rules.</li>
                    <li><strong>Automated Directory Provisioning:</strong> Seamlessly creates and manages listings via Chatmeter integration.</li>
                    <li><strong>Robust Multi-Tenant Security:</strong> Zero-IDOR architecture with pre-filtered Prisma queries.</li>
                    <li><strong>Scalable Billing &amp; Subscriptions:</strong> Stripe-based tiered plans with trial periods and flexible add-ons.</li>
                  </ul>
                </div>
              )
              }
              {activeTab === 'apis' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Third-Party Integrations</h3>
                  <div className="table-responsive">
                    <table className="integration-table">
                      <thead>
                        <tr>
                          <th>Service</th>
                          <th>Scope / Endpoints</th>
                          <th>Application Usage</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Google Business Profile</strong></td>
                          <td><code>mybusiness.googleapis.com</code></td>
                          <td>Fetch paginated location reviews and PUT reply integrations.</td>
                        </tr>
                        <tr>
                          <td><strong>Chatmeter REST API</strong></td>
                          <td><code>/accounts</code>, <code>/locations</code>, <code>/singlesignon</code></td>
                          <td>Automated local directory provisioning, user creation, and time-limited SSO token generation.</td>
                        </tr>
                        <tr>
                          <td><strong>Clerk Auth</strong></td>
                          <td>Webhooks (user, organization)</td>
                          <td>SSO, organization-based multi-tenancy, and real-time database identity sync.</td>
                        </tr>
                        <tr>
                          <td><strong>Stripe Payments</strong></td>
                          <td>Checkout SDK, Subscriptions, Webhooks</td>
                          <td>Multi-tiered SaaS subscription checkout, trial lifecycle, and webhook event ordering.</td>
                        </tr>
                        <tr>
                          <td><strong>Sentry & Redis</strong></td>
                          <td>NestJS / Next.js SDK, Redis 7 caching</td>
                          <td>Distributed locks for replies, SSO token caching, and runtime telemetry.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}


            </div>
          </div>
        </div>
      )}

      {/* Interactive Project Modal - SmartPost */}
      {activeModal === 'smartpost' && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close modal">
              <X size={24} />
            </button>

            <div className="modal-header">
              <span className="badge">Project Deep Dive</span>
              <h2>SmartPost</h2>
              <p className="modal-subtitle">Google Business Profile Posting Engine</p>
            </div>

            {/* Modal Tabs */}
            <div className="modal-tabs">
              <button
                className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`modal-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
                onClick={() => setActiveTab('features')}
              >
                Features
              </button>
              <button
                className={`modal-tab-btn ${activeTab === 'apis' ? 'active' : ''}`}
                onClick={() => setActiveTab('apis')}
              >
                Integrations & Tech
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="modal-body">
              {activeTab === 'overview' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Project Overview</h3>
                  <p>
                    <strong>SmartPost</strong> connects Webflow CMS to Google Business Profile for easy, no-code posting and scheduling.
                  </p>
                  <p>
                    It enables users to publish CMS posts, events, and offers directly to Google Business Profile with live sync workflows that automatically map fields and detect CMS changes.
                  </p>
                  <div className="highlights-grid">
                    <div className="highlight-item">
                      <Zap size={20} className="highlight-icon" />
                      <h4>Live Sync Workflows</h4>
                      <p>Automatically map fields and detect CMS changes via Webhooks.</p>
                    </div>
                    <div className="highlight-item">
                      <Cpu size={20} className="highlight-icon" />
                      <h4>AI-Enhanced Posting</h4>
                      <p>Auto-suggest optimal titles, content summaries, and hashtags for local SEO via OpenAI.</p>
                    </div>
                    <div className="highlight-item">
                      <Layout size={20} className="highlight-icon" />
                      <h4>Multi-Location Dashboard</h4>
                      <p>Publish globally or assign posts to specific business locations.</p>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'features' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Key Features &amp; Perks</h3>
                  <ul className="features-list">
                    <li><strong>Webflow App Integration:</strong> Publish CMS posts, events, and offers directly to Google Business Profile.</li>
                    <li><strong>Scheduled Publishing Pipelines:</strong> Manage campaign releases directly from the Webflow interface.</li>
                    <li><strong>AI-Enhanced Posting:</strong> Auto-suggest optimal titles, content summaries, and hashtags for local SEO.</li>
                    <li><strong>Multi-Location Support:</strong> Publish globally or assign posts to specific business locations.</li>
                    <li><strong>Secure API Communication:</strong> OAuth 2.0 compliance adhering to Webflow App Store policies.</li>
                  </ul>
                </div>
              )}
              {activeTab === 'apis' && (
                <div className="tab-pane animate-fade-in-up">
                  <h3>Third-Party Integrations</h3>
                  <div className="table-responsive">
                    <table className="integration-table">
                      <thead>
                        <tr>
                          <th>Service</th>
                          <th>Scope / Endpoints</th>
                          <th>Application Usage</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Webflow API</strong></td>
                          <td><code>/collections</code>, <code>/webhooks</code></td>
                          <td>Register webhooks for CMS changes (post, event, offer) and fetch collections.</td>
                        </tr>
                        <tr>
                          <td><strong>Google Business Profile</strong></td>
                          <td><code>mybusiness.googleapis.com</code></td>
                          <td>Publish posts, events, and offers securely via OAuth 2.0.</td>
                        </tr>
                        <tr>
                          <td><strong>OpenAI API</strong></td>
                          <td><code>/enhance</code></td>
                          <td>Generate AI-suggested content, summaries, and hashtags for better local SEO.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
