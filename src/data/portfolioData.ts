import { JobExperience, SkillGroup, Service, ContactInfo } from '../types/portfolio';

export const contactInfo: ContactInfo = {
  email: 'willy.kisiangani@email.com',
  phone: '+254700000000',
  location: 'Nairobi, Kenya',
  linkedin: 'https://linkedin.com/in/willy-kisiangani'
};

export const jobExperiences: JobExperience[] = [
  {
    title: "AI Evaluator",
    company: "Prolific Platform",
    period: "2023 - Present",
    mode: "Remote",
    responsibilities: [
      "Evaluate AI model outputs for accuracy, relevance, and quality assurance",
      "Conduct comprehensive testing of machine learning algorithms and datasets",
      "Provide detailed feedback and recommendations for AI system improvements",
      "Collaborate with development teams to enhance AI model performance"
    ]
  },
  {
    title: "Analyst",
    company: "Nexus Invention",
    period: "2022 - 2023",
    mode: "Hybrid",
    responsibilities: [
      "Analyzed complex datasets to identify business trends and opportunities",
      "Developed comprehensive reports and data visualizations for stakeholders",
      "Implemented data-driven solutions to optimize business processes",
      "Collaborated with cross-functional teams to drive strategic initiatives"
    ]
  },
  {
    title: "Logistics Coordinator",
    company: "Iroko Hotel",
    period: "2021 - 2022",
    mode: "On-site",
    responsibilities: [
      "Coordinated supply chain operations and vendor relationships",
      "Optimized inventory management systems and procurement processes",
      "Managed logistics operations to ensure timely delivery of services",
      "Implemented cost-reduction strategies that improved operational efficiency"
    ]
  },
  {
    title: "Consumer Sales Representative",
    company: "European Client Base",
    period: "2020 - 2021",
    mode: "Remote - Europe",
    responsibilities: [
      "Managed client relationships and sales processes for European markets",
      "Developed and executed sales strategies to exceed quarterly targets",
      "Provided exceptional customer support and technical assistance",
      "Maintained CRM systems and generated detailed sales reports"
    ]
  },
  {
    title: "Environmental Scientist",
    company: "Geothermal Development Company",
    period: "2018 - 2020",
    mode: "On-site",
    responsibilities: [
      "Conducted environmental impact assessments for geothermal projects",
      "Analyzed environmental data and prepared compliance reports",
      "Collaborated with engineering teams on sustainable development initiatives",
      "Ensured adherence to environmental regulations and standards"
    ]
  },
  {
    title: "Social Media Strategist",
    company: "Freelance",
    period: "2019 - Present",
    mode: "Remote",
    responsibilities: [
      "Develop and execute comprehensive social media strategies for diverse clients",
      "Create engaging content and manage multi-platform social media campaigns",
      "Analyze social media metrics and optimize campaigns for maximum ROI",
      "Build and maintain strong online brand presence across various industries"
    ]
  },
  {
    title: "Virtual Executive Assistant",
    company: "Freelance",
    period: "2018 - Present",
    mode: "Remote",
    responsibilities: [
      "Provide comprehensive administrative support to C-level executives",
      "Manage complex calendars, travel arrangements, and business communications",
      "Coordinate meetings, prepare presentations, and handle confidential information",
      "Streamline business processes and improve operational efficiency"
    ]
  },
  {
    title: "Environmental Specialist",
    company: "Self-Employed",
    period: "2017 - 2018",
    mode: "Consulting",
    responsibilities: [
      "Provided environmental consulting services to various organizations",
      "Conducted environmental audits and sustainability assessments",
      "Developed environmental management plans and compliance strategies",
      "Delivered training programs on environmental best practices"
    ]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    icon: 'code',
    title: "Backend Development",
    skills: ["Laravel Framework", "PHP", "RESTful APIs", "MVC Architecture"]
  },
  {
    icon: 'database',
    title: "Database Management",
    skills: ["MySQL", "PostgreSQL", "Database Design", "Query Optimization"]
  },
  {
    icon: 'brain',
    title: "AI & Evaluation",
    skills: ["AI Model Testing", "Machine Learning", "Data Analysis", "Quality Assurance"]
  },
  {
    icon: 'users',
    title: "CRM & Client Management",
    skills: ["Customer Relationship Management", "Client Support", "Sales Process", "Lead Generation"]
  },
  {
    icon: 'chart',
    title: "Digital Strategy",
    skills: ["Social Media Strategy", "Content Marketing", "Analytics", "Campaign Management"]
  },
  {
    icon: 'globe',
    title: "Virtual Support",
    skills: ["Executive Assistance", "Project Management", "Business Operations", "Remote Collaboration"]
  }
];

export const services: Service[] = [
  {
    title: "ATS-Optimized CV Transformation",
    description: "Transform your resume to pass Applicant Tracking Systems with keyword optimization and professional formatting.",
    features: ["ATS Compatibility", "Keyword Optimization", "Professional Design", "Industry-Specific Formatting"]
  },
  {
    title: "Resume Rebranding",
    description: "Complete resume makeover to align with your career goals and showcase your unique value proposition.",
    features: ["Personal Branding", "Content Restructuring", "Visual Enhancement", "Achievement Highlighting"]
  },
  {
    title: "LinkedIn Profile Optimization",
    description: "Enhance your LinkedIn presence to attract recruiters and build professional networks effectively.",
    features: ["Profile Optimization", "Content Strategy", "Network Building", "Engagement Tactics"]
  }
];

export const navigationItems = ['about', 'experience', 'skills', 'education', 'services', 'contact'];
