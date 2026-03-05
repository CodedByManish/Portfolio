import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ExperienceSection from '../components/ExperienceSection';
import ContactForm from '../components/ContactForm';

const Home = ({ siteSettings }) => {
  return (
    <div className="space-y-20">
      <HeroSection siteSettings={siteSettings} />
      <AboutSection siteSettings={siteSettings} />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactForm />
    </div>
  );
};

export default Home;