import React, { useState } from 'react';
import api from '../api/axios';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      setStatus(null);

      try {
        const response = await api.post('contact/', formData); 
        
        if (response.status === 201) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setStatus(null), 5000);
        }
      } catch (error) {
        console.error('Submission Error:', error.response?.data || error.message);
        setStatus('error');
      } finally {
        setLoading(false);
      }
    };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-lg">
          I'd love to hear from you. Whether you have a project in mind or just want to chat, feel free to reach out.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        {status === 'success' && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-center gap-3">
            <CheckCircle className="text-green-400" size={24} />
            <p className="text-green-300">Thank you! Your message has been sent successfully.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center gap-3">
            <AlertCircle className="text-red-400" size={24} />
            <p className="text-red-300">Error sending message. Please try again.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="px-4 py-3 bg-slate-800 border border-indigo-500/20 rounded-lg focus:border-indigo-500 focus:outline-none text-white placeholder-gray-500 transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-4 py-3 bg-slate-800 border border-indigo-500/20 rounded-lg focus:border-indigo-500 focus:outline-none text-white placeholder-gray-500 transition-colors"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-800 border border-indigo-500/20 rounded-lg focus:border-indigo-500 focus:outline-none text-white placeholder-gray-500 transition-colors"
          />

          <textarea
            name="message"
            placeholder="Your message..."
            value={formData.message}
            onChange={handleChange}
            required
            rows="6"
            className="w-full px-4 py-3 bg-slate-800 border border-indigo-500/20 rounded-lg focus:border-indigo-500 focus:outline-none text-white placeholder-gray-500 transition-colors resize-none"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending...' : (
              <>
                Send Message
                <Send size={20} />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;