import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

const CaseStudy: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectsData.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background-dark text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link to="/" className="text-primary hover:underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-dark text-slate-100 selection:bg-primary/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">Back to Portfolio</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-sm font-medium hover:text-primary transition-colors" to="/">Projects</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" to="/">Experience</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" to="/">About</Link>
          </nav>
          <a href="mailto:vanaskarnikhil@gmail.com" className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            Hire Me
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-20 py-12">
        {/* Hero Section */}
        <section className="relative">
          <div className="hero-gradient absolute inset-0 -z-10 rounded-3xl"></div>
          <div className="flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-primary/20 text-primary border border-primary/20">{project.category} Case Study</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                {project.title} <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">{project.subtitle}</span>
              </h1>
              <p className="max-w-2xl text-lg text-slate-400 font-light leading-relaxed">
                {project.description}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue to-accent-purple rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative aspect-video w-full rounded-[1.5rem] overflow-hidden bg-slate-800 border border-white/10 shadow-2xl">
                <img 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
                  src={project.image} 
                />
              </div>
            </motion.div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-3 py-6 border-b border-white/5">
              {project.techStack.map((tech, idx) => (
                <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card">
                  <span className={`${tech.color} material-symbols-outlined text-sm`}>{tech.icon}</span>
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-20">
          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="text-primary text-sm font-bold uppercase tracking-widest mb-4">The Problem</h3>
              <p className="text-slate-300 leading-relaxed font-light">
                {project.problem}
              </p>
            </div>
            <div className="p-8 rounded-3xl glass-card border-l-4 border-l-primary">
              <h3 className="text-white text-lg font-bold mb-4">Key Metrics</h3>
              <div className="space-y-6">
                {project.metrics.map((metric, idx) => (
                  <div key={idx}>
                    <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">{metric.value}</p>
                    <p className="text-xs text-slate-400 uppercase tracking-tighter">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Narrative */}
          <div className="lg:col-span-8 space-y-16">
            <div>
              <h3 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-4">The Solution</h3>
              <p className="text-xl text-slate-100 leading-relaxed mb-6 font-light">
                {project.solution}
              </p>
            </div>

            {/* Technical Deep Dive */}
            <div className="space-y-8">
              <h3 className="text-accent-purple text-sm font-bold uppercase tracking-widest">Technical Deep Dive</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.deepDive.map((dive, idx) => (
                  <div key={idx} className="p-8 rounded-3xl glass-card group hover:bg-white/5 transition-all">
                    <div className={`w-12 h-12 rounded-2xl ${dive.color.replace('text-', 'bg-')}/10 flex items-center justify-center mb-6`}>
                      <span className={`material-symbols-outlined ${dive.color}`}>{dive.icon}</span>
                    </div>
                    <h4 className="text-xl font-bold mb-3">{dive.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {dive.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <footer className="mt-32 pb-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-12">
          <Link to="/" className="flex items-center gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-slate-500 group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Return Home</p>
              <p className="font-bold text-slate-300">View All Projects</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <p className="text-slate-500 text-sm">© 2024 Nikhil Vanaskar</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default CaseStudy;
