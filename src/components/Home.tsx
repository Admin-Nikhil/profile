import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col mesh-gradient overflow-x-hidden">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 px-4 md:px-20 py-4">
        <nav className="mx-auto max-w-7xl glass rounded-full px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-xl">terminal</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Nikhil Vanaskar</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a className="hover:text-primary transition-colors" href="#about">About</a>
            <a className="hover:text-primary transition-colors" href="#skills">Skills</a>
            <a className="hover:text-primary transition-colors" href="#projects">Projects</a>
            <a className="hover:text-primary transition-colors" href="#experience">Experience</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:vanaskarnikhil@gmail.com" className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
              Hire Me
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for new opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight"
        >
          Full Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-purple to-accent-blue">Developer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed"
        >
          Building scalable, secure applications with 4.7+ years of expertise in Node.js, React.js, Python, and FastAPI. Specialized in backend architecture and real-time systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#projects" className="bg-primary text-white h-14 px-10 rounded-xl font-bold text-lg flex items-center gap-2 hover:shadow-[0_0_20px_rgba(236,91,19,0.4)] transition-all">
            View Projects <span className="material-symbols-outlined">arrow_forward</span>
          </a>
          <a href="#contact" className="glass text-white h-14 px-10 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center">
            Contact Me
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 w-full"
        >
          {[
            { label: 'Experience', value: '4.7+ Years', color: 'text-primary' },
            { label: 'Projects', value: '08+', color: 'text-accent-purple' },
            { label: 'Uptime', value: '99.9%', color: 'text-accent-blue' },
            { label: 'Tech Stack', value: 'Full Stack', color: 'text-primary' }
          ].map((stat, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl">
              <p className="text-slate-400 text-sm mb-1 uppercase font-semibold">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </motion.div>
      </main>

      {/* About Section */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto w-full" id="about">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass relative z-10">
              <img
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                alt="Nikhil Vanaskar Portrait"
                src="/IMG_20201212_142719.jpg"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/20 rounded-3xl -z-10 border border-primary/10"></div>
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Passionate about <span className="text-primary">Engineering Solutions</span></h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 leading-relaxed">
              I am an experienced Full Stack Developer with a strong foundation in backend architecture and real-time systems. I specialize in building digital products that solve complex business challenges, from secure ERP systems to high-performance real-time streaming platforms.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Architecting scalable microservices with Node.js & FastAPI",
                "Building real-time systems with WebRTC & Socket.IO",
                "Expertise in Odoo ERP customization & database optimization"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <a
              href="/doc/NikhilVanaskar.pdf"
              download
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 transition-all"
            >
              <span className="material-symbols-outlined">download</span> Download Resume
            </a>
          </motion.div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-24 px-6 bg-primary/5 border-y border-primary/10" id="skills">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-primary">Toolkit</span></h2>
            <p className="text-slate-400">The technologies I use to bring ideas to life</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Languages',
                icon: 'language',
                color: 'border-t-primary/50',
                iconColor: 'text-primary',
                skills: ['JavaScript', 'Python', 'C', 'C++']
              },
              {
                title: 'Frameworks',
                icon: 'dynamic_form',
                color: 'border-t-accent-purple/50',
                iconColor: 'text-accent-purple',
                skills: ['Node.js', 'React.js', 'NextJs', 'FastAPI', 'Django', 'Odoo']
              },
              {
                title: 'Web Tech',
                icon: 'public',
                color: 'border-t-accent-blue/50',
                iconColor: 'text-accent-blue',
                skills: ['HTML5', 'CSS3', 'REST APIs', 'WebRTC', 'Microservices']
              },
              {
                title: 'Databases',
                icon: 'database',
                color: 'border-t-slate-500/50',
                iconColor: 'text-slate-400',
                skills: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Bucardo', 'MySQL', 'SQLite']
              },
              {
                title: 'Messaging',
                icon: 'hub',
                color: 'border-t-primary/50',
                iconColor: 'text-primary',
                skills: ['Socket.IO', 'BullMQ', 'RabbitMQ', 'Kafka']
              },
              {
                title: 'DevOps',
                icon: 'cloud',
                color: 'border-t-accent-purple/50',
                iconColor: 'text-accent-purple',
                skills: ['Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'PM2']
              },
              {
                title: 'Tools',
                icon: 'build',
                color: 'border-t-accent-blue/50',
                iconColor: 'text-accent-blue',
                skills: ['Git', 'Linux', 'Shell Scripting', 'rsync', 'Syncthing']
              },
              {
                title: 'Soft Skills',
                icon: 'psychology',
                color: 'border-t-slate-500/50',
                iconColor: 'text-slate-400',
                skills: ['Problem Solving', 'Debugging', 'Code Review', 'Agile']
              }
            ].map((category, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className={`glass p-8 rounded-2xl border-t-2 ${category.color}`}
              >
                <span className={`material-symbols-outlined ${category.iconColor} text-4xl mb-4`}>{category.icon}</span>
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <ul className="grid grid-cols-1 gap-2 text-slate-400 text-sm">
                  {category.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2">
                      <span className={`size-1.5 rounded-full ${category.iconColor.replace('text-', 'bg-')}`}></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full" id="projects">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Work</span></h2>
            <p className="text-slate-400 max-w-xl">Engineering robust solutions across real estate, healthcare, and enterprise ERP domains.</p>
          </div>
          <button className="text-primary font-bold inline-flex items-center gap-2 group">
            View all projects <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <Link
              key={project.id}
              to={`/case-study/${project.id}`}
              className="group relative overflow-hidden rounded-3xl glass border-none flex flex-col h-full"
            >
              <div className="aspect-video w-full overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={project.title}
                  src={project.image}
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex gap-2 mb-4">
                  <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">{project.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title} {project.subtitle}</h3>
                <p className="text-slate-400 mb-6 text-sm line-clamp-3">{project.description}</p>
                <div className="mt-auto flex gap-6">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                    <span className="material-symbols-outlined text-base">visibility</span> View
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-24 px-6 md:px-20 bg-surface-dark/50" id="experience">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Career <span className="text-primary">Journey</span></h2>
          <div className="relative space-y-12">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent-purple to-transparent -translate-x-1/2 hidden md:block"></div>

            {[
              {
                title: 'Full Stack Developer (MERN Stack)',
                company: 'TekProwess LLP, Pune',
                desc: 'Developing a scalable Real Estate platform. Designed secure RESTful APIs, integrated Prisma ORM, Socket.IO for chat, and Razorpay for payments. Managing Node.js services using PM2.',
                date: 'Sep 2025 — Present',
                color: 'bg-primary',
                textColor: 'text-primary'
              },
              {
                title: 'Full Stack Developer (MERN Stack)',
                company: 'Kennovations Software Services Pvt. Ltd., Pune',
                desc: 'Delivered scalable web apps using Node, React, Python, and FastAPI. Set up CI/CD with Jenkins & Docker, integrated BullMQ, and implemented real-time WebRTC streaming.',
                date: 'Oct 2021 — Sep 2025',
                color: 'bg-accent-purple',
                textColor: 'text-accent-purple',
                reverse: true
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0`}
              >
                <div className={`flex-1 md:text-right ${item.reverse ? 'md:order-2 md:text-left pr-0 md:pl-12' : 'pr-0 md:pr-12'}`}>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className={`${item.textColor} font-semibold mb-2`}>{item.company}</p>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
                <div className={`z-10 ${item.color} size-4 rounded-full border-4 border-background-dark shadow-[0_0_15px_rgba(236,91,19,0.5)] ${item.reverse ? 'md:order-1' : ''}`}></div>
                <div className={`flex-1 ${item.reverse ? 'md:order-3 md:text-right pl-0 md:pr-12' : 'pl-0 md:pl-12'}`}>
                  <span className="bg-white/5 px-4 py-1.5 rounded-full text-xs font-bold text-slate-400">{item.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 md:px-20 max-w-7xl mx-auto w-full" id="contact">
        <div className="glass rounded-[3rem] p-10 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 size-96 bg-primary/20 blur-[100px] rounded-full"></div>
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's build something <span className="text-primary">extraordinary</span>.</h2>
              <p className="text-slate-400 text-lg mb-10 max-w-md">
                Available for complex full-stack projects and real-time application development. Let's talk about your vision.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold uppercase">Email Me</p>
                    <p className="text-lg font-bold">vanaskarnikhil@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold uppercase">Phone</p>
                    <p className="text-lg font-bold">+91 9595632077</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">code</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold uppercase">GitHub</p>
                    <a href="https://github.com/Admin-Nikhil" target="_blank" rel="noopener noreferrer" className="text-lg font-bold hover:text-primary transition-colors">github.com/Admin-Nikhil</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold uppercase">Location</p>
                    <p className="text-lg font-bold">Pune, Maharashtra</p>
                  </div>
                </div>
              </div>
            </div>
            <form
              className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');

                const whatsappMessage = `Hello Nikhil, my name is ${name} (${email}). I'm reaching out regarding ${subject}. \n\nMessage: ${message}`;
                const whatsappUrl = `https://wa.me/919595632077?text=${encodeURIComponent(whatsappMessage)}`;

                window.open(whatsappUrl, '_blank');
              }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Name</label>
                  <input name="name" required className="w-full bg-background-dark border-white/10 rounded-xl focus:border-primary focus:ring-primary h-12 px-4 outline-none" placeholder="Your Name" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Email</label>
                  <input name="email" required className="w-full bg-background-dark border-white/10 rounded-xl focus:border-primary focus:ring-primary h-12 px-4 outline-none" placeholder="your@email.com" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Subject</label>
                <input name="subject" required className="w-full bg-background-dark border-white/10 rounded-xl focus:border-primary focus:ring-primary h-12 px-4 outline-none" placeholder="Project Inquiry" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Message</label>
                <textarea name="message" required className="w-full bg-background-dark border-white/10 rounded-xl focus:border-primary focus:ring-primary p-4 outline-none" placeholder="How can I help you?" rows={4}></textarea>
              </div>
              <button className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(236,91,19,0.4)] transition-all" type="submit">
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-20 border-t border-white/10 bg-background-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">terminal</span>
            </div>
            <span className="text-lg font-bold">Nikhil Vanaskar</span>
          </div>
          <div className="flex items-center gap-8">
            <a className="text-slate-400 hover:text-white transition-colors" href="http://www.linkedin.com/in/nikhil-vanaskar-b897b8164" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="text-slate-400 hover:text-white transition-colors" href="https://github.com/Admin-Nikhil" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-slate-400 hover:text-white transition-colors" href="https://wa.me/919595632077" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <p className="text-slate-500 text-sm">
            © 2024 Nikhil Vanaskar. Built with Passion & Caffeine.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
