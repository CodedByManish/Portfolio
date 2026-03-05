import React, { useState, useEffect } from 'react';
import api from '../api/axios'

const SkillsSection = () => {
  const [skills, setSkills] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await api.get('skills/'); 
        const data = response.data.results || response.data;
        
        if (!Array.isArray(data)) {
            console.error("Expected array but got:", data);
            return;
        }

        const grouped = {};
        data.forEach((skill) => {
          if (!grouped[skill.category]) {
            grouped[skill.category] = [];
          }
          grouped[skill.category].push(skill);
        });
        
        setSkills(grouped);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  if (loading) {
    return <div className="text-center py-20">Loading skills...</div>;
  }

  const categoryColors = {
    backend: 'from-blue-500 to-blue-600',
    frontend: 'from-green-500 to-green-600',
    ml: 'from-purple-500 to-purple-600',
    soft: 'from-pink-500 to-pink-600',
    tools: 'from-yellow-500 to-yellow-600',
  };

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>
        <p className="text-gray-400 text-lg">
          Here's a snapshot of my technical abilities and creative competencies
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(skills).map(([category, categorySkills]) => (
          <div
            key={category}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-indigo-500/20 hover:border-indigo-500/50 transition-all"
          >
            <h3 className={`text-lg font-bold mb-6 bg-gradient-to-r ${categoryColors[category] || 'from-indigo-500 to-pink-500'} bg-clip-text text-transparent`}>
              {category.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </h3>

            <div className="space-y-4">
              {categorySkills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    {skill.percentage && <span className="text-indigo-400 text-sm">{skill.percentage}%</span>}
                  </div>
                  {skill.percentage && (
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${categoryColors[category] || 'from-indigo-500 to-pink-500'} transition-all duration-500`}
                        style={{ width: `${skill.percentage}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;