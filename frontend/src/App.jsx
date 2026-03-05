import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Projects from './pages/Projects';
import api from './api/axios';

function App() {
  const [siteSettings, setSiteSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        // We use 'settings/current/' because of your @action in Django
        const response = await api.get('settings/current/'); 
        setSiteSettings(response.data);
      } catch (error) {
        console.error('Error fetching settings:', error);
        // We set dummy settings so the app doesn't crash if DB is empty
        setSiteSettings({
          bio_short: "Welcome to my portfolio",
          email: "contact@example.com"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          <p className="text-indigo-400 animate-pulse">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col">
        <Navbar />
        {/* Added min-height to push footer down */}
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home siteSettings={siteSettings} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
          </Routes>
        </main>
        <Footer siteSettings={siteSettings} />
      </div>
    </Router>
  );
}

export default App;