import React from 'react';
import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = ({ siteSettings }) => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background blur effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        {/* Avatar */}
        {siteSettings?.profile_image && (
          <div className="mb-8 flex justify-center">
            <img
              src={siteSettings.profile_image}
              alt="Manish Kafle"
              className="w-24 h-24 rounded-full border-4 border-indigo-500 shadow-lg shadow-indigo-500/50"
            />
          </div>
        )}

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Manish Kafle
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-6">
          Full-Stack Developer | Backend & ML Enthusiast
        </p>

        {/* Bio */}
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          Turning ideas into functional, scalable, and intelligent digital systems using Django, PostgreSQL, and Machine Learning.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:scale-105"
          >
            View My Work
            <ArrowRight size={20} />
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-indigo-500 rounded-lg font-semibold hover:bg-indigo-500/10 transition-all"
          >
            Contact Me
            <ChevronDown size={20} />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-indigo-500/50" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;