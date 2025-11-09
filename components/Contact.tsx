import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-textPrimary">Get In Touch</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-accentCyan to-accentMagenta mx-auto mt-4 rounded"></div>
        <p className="max-w-2xl mx-auto text-lg text-textSecondary my-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll get back to you as soon as possible!
        </p>
        <a 
          href="mailto:asad.ashraf@example.com" 
          className="inline-block px-10 py-4 bg-gradient-to-r from-accentCyan to-accentMagenta text-white font-bold text-lg rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-black/40"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
};

export default Contact;