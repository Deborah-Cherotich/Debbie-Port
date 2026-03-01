import React from 'react';
import { CheckCircle } from 'lucide-react';
import { jobExperiences } from '../data/portfolioData';
import { JobExperience } from '../types/portfolio';

interface JobCardProps {
  job: JobExperience;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => (
  <div className="bg-slate-50 rounded-xl p-6 hover:shadow-md transition-shadow">
    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
      <div>
        <h3 className="text-xl font-semibold text-slate-800">{job.title}</h3>
        <p className="text-blue-600 font-medium">{job.company}</p>
      </div>
      <div className="text-right mt-2 md:mt-0">
        <p className="text-slate-600">{job.period}</p>
        <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mt-1">
          {job.mode}
        </span>
      </div>
    </div>
    <ul className="space-y-2" role="list">
      {job.responsibilities.map((resp, idx) => (
        <li key={idx} className="flex items-start gap-2 text-slate-600">
          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{resp}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Professional Experience</h2>
        
        <div className="space-y-8">
          {jobExperiences.map((job, index) => (
            <JobCard key={`${job.company}-${index}`} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
