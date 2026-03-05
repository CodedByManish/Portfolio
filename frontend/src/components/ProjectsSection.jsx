import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import api from '../api/axios';

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Using our axios instance to hit the featured endpoint
        const response = await api.get('projects/featured/');
        
        // Handle both paginated ({results: []}) and non-paginated ([]) responses
        const data = response.data.results || response.data;
        
        // Ensure we are working with an array and take the first 3
        setProjects(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mx-auto mb-4"></div>
        <p className="text-gray-400">Loading featured projects...</p>
      </div>
    );
  }

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-gray-400 text-lg">
          A showcase of my recent work across full-stack and ML-powered applications
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border border-indigo-500/20 hover:border-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/20 flex flex-col h-full"
            >
              {/* Image with Backend URL fix */}
              {project.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image.startsWith('http') ? project.image : `http://localhost:8000${project.image}`}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.has_ml && (
                    <span className="text-[10px] uppercase tracking-wider bg-purple-500/20 text-purple-300 px-2 py-1 rounded-md border border-purple-500/30">
                      ML
                    </span>
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
                  {project.short_description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech_list && project.tech_list.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-indigo-500/10 text-indigo-300 px-2 py-1 rounded border border-indigo-500/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-indigo-400 group-hover:gap-3 transition-all font-medium text-sm">
                  View Details
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-10 bg-slate-800/30 rounded-xl border border-dashed border-slate-700">
            <p className="text-gray-500">No featured projects found. Check the Django Admin!</p>
          </div>
        )}
      </div>

      <div className="text-center mt-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:scale-105"
        >
          View All Projects
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
};

export default ProjectsSection;