import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface py-6 border-t border-borderColor">
      <div className="container mx-auto px-6 text-center text-textSecondary">
        <p>&copy; {new Date().getFullYear()} Asad Ashraf. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;