import React from 'react';
import { AWSIcon, AzureIcon, GCPIcon, DockerIcon, KubernetesIcon, TerraformIcon, AnsibleIcon, JenkinsIcon, GithubActionsIcon, PrometheusIcon, GrafanaIcon, ELKIcon } from './Icons';

const skills = [
  { name: 'AWS', icon: <AWSIcon className="h-12 w-12" /> },
  { name: 'Azure', icon: <AzureIcon className="h-12 w-12" /> },
  { name: 'GCP', icon: <GCPIcon className="h-12 w-12" /> },
  { name: 'Docker', icon: <DockerIcon className="h-12 w-12" /> },
  { name: 'Kubernetes', icon: <KubernetesIcon className="h-12 w-12" /> },
  { name: 'Terraform', icon: <TerraformIcon className="h-12 w-12" /> },
  { name: 'Ansible', icon: <AnsibleIcon className="h-12 w-12" /> },
  { name: 'Jenkins', icon: <JenkinsIcon className="h-12 w-12" /> },
  { name: 'GitHub Actions', icon: <GithubActionsIcon className="h-12 w-12" /> },
  { name: 'Prometheus', icon: <PrometheusIcon className="h-12 w-12" /> },
  { name: 'Grafana', icon: <GrafanaIcon className="h-12 w-12" /> },
  { name: 'ELK Stack', icon: <ELKIcon className="h-12 w-12" /> },
];

const SkillCard: React.FC<{ name: string; icon: React.ReactNode }> = ({ name, icon }) => (
  <div className="bg-surface p-6 rounded-lg flex flex-col items-center justify-center text-center transition-all duration-300 transform hover:-translate-y-2 border border-borderColor hover:border-accentCyan/80">
    <div className="mb-4 text-textPrimary">{icon}</div>
    <h3 className="font-semibold text-lg text-textPrimary">{name}</h3>
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-textPrimary">Technical Skills</h2>
           <div className="w-24 h-1 bg-gradient-to-r from-accentCyan to-accentMagenta mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} name={skill.name} icon={skill.icon} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;