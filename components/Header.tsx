import React, { useState, useEffect } from 'react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './Icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-sm border-b border-borderColor' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold tracking-wider text-textPrimary">
          Asad Ashraf
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-textPrimary font-medium hover:text-accentCyan transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-accentCyan transition-colors duration-300">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-accentCyan transition-colors duration-300">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-textSecondary hover:text-accentCyan transition-colors duration-300">
            <TwitterIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;