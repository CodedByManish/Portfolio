import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = ({ siteSettings }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-indigo-500/20 bg-slate-900/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-3 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
              Manish Kafle
            </h3>
            <p className="text-gray-400 text-sm">
              Full-stack developer passionate about building scalable Django applications and ML-powered solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Skills</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">Connect</h4>
            <div className="flex gap-4">
              {siteSettings?.github && (
                <a href={siteSettings.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 transition-colors">
                  <Github size={20} />
                </a>
              )}
              {siteSettings?.linkedin && (
                <a href={siteSettings.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 transition-colors">
                  <Linkedin size={20} />
                </a>
              )}
              {siteSettings?.twitter && (
                <a href={siteSettings.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 transition-colors">
                  <Twitter size={20} />
                </a>
              )}
              <a href={`mailto:${siteSettings?.email}`} className="text-gray-400 hover:text-indigo-500 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-indigo-500/10 pt-8 text-center text-gray-400 text-sm">
          <p>© {currentYear} Manish Kafle. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;