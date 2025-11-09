import React from 'react';
import { CircuitIcon, CloudIcon, AutomationIcon, CICDIcon } from './Icons';

const Hero: React.FC = () => {
  const technologies = ['KUBERNETES', 'DOCKER', 'ANSIBLE', 'AWS', 'CI/CD'];

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-between p-6 md:p-10 bg-background overflow-hidden"
    >
      {/* Top content: Name and title */}
      <div className="w-full z-10">
        <h1 className="text-3xl md:text-4xl font-black tracking-widest text-textPrimary uppercase">
          Asad Ashraf
        </h1>
        <h2 className="text-lg md:text-xl font-semibold tracking-wider text-textSecondary uppercase">
          DevOps Engineer
        </h2>
      </div>

      {/* Main content: Image, Graphics, and Icons */}
      <div className="relative flex-grow flex items-center justify-center">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          
          {/* Left side: Image and circuit graphic */}
          <div className="relative flex justify-center md:justify-start">
            <div className="relative w-64 h-80 md:w-80 md:h-96">
                <img
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Asad Ashraf"
                    className="w-full h-full object-cover filter grayscale"
                />
                <CircuitIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[90%] w-[150%] h-[150%] text-white" />
            </div>
          </div>
          
          {/* Right side: Cloud, Automation, CI/CD */}
          <div className="flex flex-col items-center md:items-start space-y-10">
             <div className="flex items-center space-x-6">
                <div className="flex flex-col items-center text-center">
                    <CloudIcon className="w-16 h-16 text-accentCyan mb-2"/>
                    <span className="text-sm font-semibold tracking-wider text-textSecondary">CLOUD</span>
                </div>
                 <div className="flex flex-col items-center text-center">
                    <AutomationIcon className="w-16 h-16 text-accentMagenta mb-2"/>
                    <span className="text-sm font-semibold tracking-wider text-textSecondary">AUTOMATION</span>
                </div>
                 <div className="flex flex-col items-center text-center">
                    <CICDIcon className="w-16 h-16 text-accentCyan mb-2"/>
                    <span className="text-sm font-semibold tracking-wider text-textSecondary">CICD</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom content: Tech stack */}
      <div className="w-full border-t border-borderColor pt-4 z-10">
        <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-8 gap-y-2">
          {technologies.map((tech, index) => (
            <React.Fragment key={tech}>
              <span className="text-sm font-medium tracking-widest text-textSecondary">{tech}</span>
              {index < technologies.length - 1 && <span className="text-borderColor">|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;