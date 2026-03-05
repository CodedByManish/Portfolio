import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Play } from 'lucide-react';
import api from '../api/axios';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get(`projects/${slug}/`);
        setProject(response.data);
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-gray-400 text-lg">Project not found</p>
        <Link to="/projects" className="text-indigo-400 hover:text-indigo-300 mt-4 inline-block">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Back Button */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </Link>

      {/* Project Image */}
      {project.image && (
        <div className="mb-8 rounded-xl overflow-hidden shadow-lg shadow-indigo-500/20">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-96 object-cover"
          />
        </div>
      )}

      {/* Project Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            {project.title}
          </h1>
          {project.has_ml && (
            <span className="text-xs bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full font-semibold">
              ML Powered
            </span>
          )}
        </div>

        <p className="text-xl text-gray-400 mb-6">{project.short_description}</p>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          {project.repository_link && (
            <a
              href={project.repository_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Github size={20} />
              View Repository
            </a>
          )}
          {project.live_link && (
            <a
              href={project.live_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
            >
              <ExternalLink size={20} />
              Live Demo
            </a>
          )}
          {project.demo_video && (
            <a
              href={project.demo_video}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 hover:bg-pink-500 rounded-lg transition-colors"
            >
              <Play size={20} />
              Watch Demo
            </a>
          )}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-12 bg-slate-800/50 rounded-xl p-8 border border-indigo-500/20">
        <h3 className="text-2xl font-bold text-white mb-6">Tech Stack</h3>
        <div className="flex flex-wrap gap-3">
          {project.tech_list.map((tech, idx) => (
            <span
              key={idx}
              className="bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-lg font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Key Features */}
      {project.highlights_list && project.highlights_list.length > 0 && (
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">Key Features</h3>
          <ul className="space-y-3">
            {project.highlights_list.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-lg border border-indigo-500/10 hover:border-indigo-500/30 transition-colors"
              >
                <span className="text-indigo-500 text-xl font-bold">✓</span>
                <span className="text-gray-300">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Full Description */}
      {project.full_details && (
        <div className="mb-12 bg-slate-800/50 rounded-xl p-8 border border-indigo-500/20">
          <h3 className="text-2xl font-bold text-white mb-6">Project Details</h3>
          <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed">
            {project.full_details.split('\n').map((para, idx) => (
              <p key={idx} className="mb-4">
                {para}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* ML Details if applicable */}
      {project.has_ml && project.ml_model_type && (
        <div className="mb-12 bg-purple-900/30 rounded-xl p-8 border border-purple-500/30">
          <h3 className="text-2xl font-bold text-purple-300 mb-4">Machine Learning Details</h3>
          <p className="text-gray-300">
            <strong>Model Type:</strong> {project.ml_model_type}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;