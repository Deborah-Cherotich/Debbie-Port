import React from 'react';
import { Mail, Phone, MapPin, Linkedin, ExternalLink } from 'lucide-react';
import { contactInfo } from '../data/portfolioData';

const Header: React.FC = () => {
  return (
    <header id="about" className="pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-slate-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-sm">
            <span className="text-4xl font-bold text-white" aria-label="Willy Kisiang'ani initials">WK</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Willy Kisiang'ani
          </h1>
          <div className="text-lg md:text-xl text-slate-600 mb-6 space-y-1">
            <p>Full Stack Developer • AI Evaluator</p>
            <p>Building thoughtful digital experiences with clean code</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{contactInfo.location}</span>
            </div>
            <a 
              href={`mailto:${contactInfo.email}`} 
              className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md px-2 py-1"
              aria-label={`Send email to ${contactInfo.email}`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{contactInfo.email}</span>
            </a>
            <a 
              href={`tel:${contactInfo.phone}`} 
              className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md px-2 py-1"
              aria-label={`Call ${contactInfo.phone}`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{contactInfo.phone}</span>
            </a>
            <a 
              href={contactInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md px-2 py-1"
              aria-label="View LinkedIn profile (opens in new tab)"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Professional Summary</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            I am a multidisciplinary professional with 7+ years of experience across software development, AI evaluation,
            digital operations, and remote collaboration. I enjoy turning complex ideas into simple, reliable tools and
            meaningful user experiences. My work combines technical depth with clear communication, helping teams move
            from concept to delivery with confidence.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
