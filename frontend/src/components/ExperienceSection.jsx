import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ExperienceSection = () => {
  const [experiences, setExperiences] = useState([]);
  const [educations, setEducations] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, eduRes, certRes] = await Promise.all([
          api.get('experience/'),
          api.get('education/'),
          api.get('certifications/'),
        ]);

        setExperiences(expRes.data.results || expRes.data || []);
        setEducations(eduRes.data.results || eduRes.data || []);
        setCertifications(certRes.data.results || certRes.data || []);
      } catch (error) {
        console.error('Error fetching experience data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center py-20">Loading experience data...</div>;
  }

  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Experience & Education
        </h2>
        <p className="text-gray-400 text-lg">
          My professional journey and academic background
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Experience */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Experience</h3>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="relative pl-8 border-l-2 border-indigo-500/30 hover:border-indigo-500 transition-colors"
              >
                <div className="absolute -left-3.5 top-2 w-5 h-5 bg-indigo-500 rounded-full border-4 border-slate-900"></div>
                <h4 className="font-bold text-lg text-white">{exp.title}</h4>
                <p className="text-indigo-400 text-sm">{exp.company}</p>
                <p className="text-gray-400 text-sm">
                  {new Date(exp.start_date).getFullYear()} - {exp.end_date ? new Date(exp.end_date).getFullYear() : 'Present'}
                </p>
                <p className="text-gray-300 text-sm mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8">Education</h3>
          <div className="space-y-6">
            {educations.map((edu) => (
              <div
                key={edu.id}
                className="relative pl-8 border-l-2 border-pink-500/30 hover:border-pink-500 transition-colors"
              >
                <div className="absolute -left-3.5 top-2 w-5 h-5 bg-pink-500 rounded-full border-4 border-slate-900"></div>
                <h4 className="font-bold text-lg text-white">{edu.degree}</h4>
                <p className="text-pink-400 text-sm">{edu.institution}</p>
                <p className="text-gray-400 text-sm">
                  {edu.start_year} - {edu.end_year || 'Present'} {edu.gpa && `| GPA: ${edu.gpa}`}
                </p>
                <p className="text-gray-300 text-sm mt-2">{edu.description}</p>
              </div>
            ))}

            {/* Certifications */}
            {certifications.length > 0 && (
              <div className="mt-8 pt-8 border-t border-indigo-500/20">
                <h4 className="font-bold text-lg text-white mb-4">Certifications</h4>
                {certifications.map((cert) => (
                  <div key={cert.id} className="text-gray-300 mb-3">
                    <p className="font-semibold text-white">{cert.name}</p>
                    <p className="text-sm text-gray-400">
                      {cert.issued_by} • {cert.hours} hours
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;