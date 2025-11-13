
import React from 'react';
import { SOCIAL_LINKS, PERSONAL_INFO } from '../constants.ts';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-zinc-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex space-x-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-primary transition-colors duration-300"
                aria-label={link.name}
              >
                <link.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
          <div className="text-center text-sm text-secondary">
            {/* FIX: Corrected 'newgetFullYear' to 'new Date().getFullYear()' to get the current year. */}
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;