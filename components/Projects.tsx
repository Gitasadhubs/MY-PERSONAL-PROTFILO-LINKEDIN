import React from 'react';
import { GitHubIcon } from './Icons';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

const projects: Project[] = [
  {
    title: 'Automated CI/CD for Microservices',
    description: 'Designed and implemented a full CI/CD pipeline using Jenkins and Docker, automating the build, test, and deployment of 10+ microservices to a Kubernetes cluster.',
    tags: ['Jenkins', 'Docker', 'Kubernetes', 'Groovy'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    title: 'IaC for Scalable AWS Environment',
    description: 'Provisioned a multi-environment AWS infrastructure using Terraform. Managed VPCs, EC2 instances, RDS, and S3, achieving 100% infrastructure automation and reducing setup time by 90%.',
    tags: ['AWS', 'Terraform', 'VPC', 'EC2'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    title: 'Centralized Logging & Monitoring',
    description: 'Deployed an ELK stack (Elasticsearch, Logstash, Kibana) and Prometheus/Grafana to provide centralized logging and real-time performance monitoring for critical applications.',
    tags: ['ELK Stack', 'Prometheus', 'Grafana', 'Alerting'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-surface rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-black/50 border border-borderColor hover:border-accentMagenta/80 transform hover:-translate-y-2">
    <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 text-textPrimary">{project.title}</h3>
      <p className="text-textSecondary mb-4 text-sm">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} className="bg-borderColor text-textSecondary text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
        ))}
      </div>
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-accentCyan hover:underline font-semibold transition-colors">
        View on GitHub <GitHubIcon className="ml-2 h-5 w-5" />
      </a>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-textPrimary">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accentCyan to-accentMagenta mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;