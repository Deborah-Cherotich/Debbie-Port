import React, { useCallback } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  ExternalLink,
  Code,
  Database,
  Brain,
  Users,
  BarChart3,
  Globe,
  CheckCircle,
} from 'lucide-react';
import Navigation from './Navigation';
import Header from './Header';
import ExperienceSection from './ExperienceSection';
import { skillGroups, services, contactInfo } from '../data/portfolioData';

const iconMap = {
  code: Code,
  database: Database,
  brain: Brain,
  users: Users,
  chart: BarChart3,
  globe: Globe,
} as const;

const Portfolio: React.FC = () => {
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-stone-50 to-indigo-50/40 text-slate-800">
      <Navigation onNavigate={scrollToSection} />
      <Header />
      <ExperienceSection />

      <section id="skills" className="py-16 px-4 bg-gradient-to-br from-slate-50 to-indigo-50/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Technical Skills</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((skillGroup) => {
              const Icon = iconMap[skillGroup.icon];

              return (
                <div key={skillGroup.title} className="bg-white/90 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-8 h-8 text-indigo-500" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-slate-800">{skillGroup.title}</h3>
                  </div>
                  <ul className="space-y-2" role="list">
                    {skillGroup.skills.map((skill) => (
                      <li key={skill} className="text-slate-600 flex items-center gap-2">
                        <div className="w-2 h-2 bg-indigo-300 rounded-full" aria-hidden="true"></div>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Education</h2>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl p-8 text-center border border-slate-100">
              <div className="w-16 h-16 bg-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl" role="img" aria-label="graduation cap">
                  🎓
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Bachelor&apos;s Degree</h3>
              <p className="text-indigo-600 font-medium mb-2">Environmental Science</p>
              <p className="text-slate-600">University of Nairobi</p>
              <p className="text-slate-500 mt-2">Graduated with Honors</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Ways I Can Help</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <ul className="space-y-2" role="list">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-gradient-to-br from-slate-700 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Let&apos;s Connect</h2>
          <p className="text-xl mb-8 opacity-90">I’d love to connect about projects, collaborations, or remote opportunities.</p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a
              href={`mailto:${contactInfo.email}`}
              className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-3 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-700"
              aria-label={`Send email to ${contactInfo.email}`}
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              <span>{contactInfo.email}</span>
            </a>
            <a
              href={`tel:${contactInfo.phone}`}
              className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-3 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-700"
              aria-label={`Call ${contactInfo.phone}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>{contactInfo.phone}</span>
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-3 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-700"
              aria-label="View LinkedIn profile (opens in new tab)"
            >
              <Linkedin className="w-5 h-5" aria-hidden="true" />
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-2">References</h3>
            <p className="opacity-90">Professional references are available upon request</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">© 2024 Willy Kisiang&apos;ani. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;