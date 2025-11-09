import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-textPrimary">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accentCyan to-accentMagenta mx-auto mt-4 rounded"></div>
        </div>
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <img 
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Asad Ashraf" 
            className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover border-4 border-borderColor shadow-lg"
          />
          <div className="text-center md:text-left">
            <p className="text-lg text-textSecondary leading-relaxed">
              Hello! I'm Asad, a passionate DevOps Engineer with a knack for bridging the gap between development and operations. My goal is to create seamless, automated, and efficient software delivery pipelines that empower development teams to innovate faster.
            </p>
            <p className="mt-4 text-lg text-textSecondary leading-relaxed">
              With hands-on experience in cloud platforms, containerization, and infrastructure as code, I thrive on solving complex challenges and optimizing systems for scalability, reliability, and performance. I believe in a culture of collaboration and continuous improvement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;