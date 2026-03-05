import React from 'react';

const AboutSection = ({ siteSettings }) => {
  // Helper to handle Django Media URLs
  const getFullImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://127.0.0.1:8000${path}`;
  };

  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <p className="text-gray-400 text-lg">
          A passionate developer focused on building scalable, intelligent systems
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left side - Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg blur-xl opacity-50"></div>
          <img
            src={getFullImageUrl(siteSettings?.profile_image) || 'https://via.placeholder.com/400'}
            alt="Manish Kafle"
            className="relative w-full rounded-lg shadow-xl object-cover aspect-square"
          />
        </div>

        {/* Right side - Content */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white">Hello! I'm Manish Kafle</h3>
          
          <p className="text-gray-300 leading-relaxed">
            I am a BCA student at Mechi Multiple Campus with a strong interest in backend development and machine learning integration.
          </p>

          <p className="text-gray-300 leading-relaxed">
            I enjoy the process of coding more than just the result — understanding systems, debugging complex issues, and designing structured backend architectures. My focus is on building scalable Django applications, secure authentication systems, and ML-powered web applications.
          </p>

          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-indigo-400 mb-3">My Focus</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 mt-1">✓</span>
                <span>Scalable Django applications</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 mt-1">✓</span>
                <span>Secure authentication systems</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 mt-1">✓</span>
                <span>Real-time systems using WebSockets</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 mt-1">✓</span>
                <span>ML-powered web applications</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;