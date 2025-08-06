import React from 'react';
import { ExternalLink, Github, Code,   } from 'lucide-react';
import finace from '../asset/finace1.png'
import ticketmeda from '../asset/aba1.png'

const Projects = () => {
  const projects = [
    {
      title: 'Financing Public Website',
      description: 'A full-stack public financing platform built with React and Node.js, featuring comprehensive company information and an interactive contact system that facilitates communication between the organization and its clients.',
      image: finace,
      technologies: ['React', 'Node.js', 'Mongodb', 'Tailwind'],
      githubUrl: 'https://github.com/yeab83/Finance',
      // liveUrl: '#',
      featured: true
    },
    {
      title: 'Ticket Meda public and mobile app',
      description: 'Ticket Meda is a powerful event ticketing platform featuring easy ticket booking, an integrated event calendar, and venue navigation. Designed for convenience and flexibility, the platform offers tailored app solutions to meet a variety of event management needs.',
      image: ticketmeda,
      technologies: ['React', 'Express.js', 'Socket.io', 'MongoDB' ,'python'],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather dashboard with location-based forecasts, historical data visualization, and responsive design.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg',
      technologies: ['React', 'Chart.js', 'Weather API', 'Tailwind'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    },
    {
      title: 'Social Media Analytics',
      description: 'Analytics dashboard for social media metrics with data visualization and automated reporting features.',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
      technologies: ['Python', 'Django', 'D3.js', 'Redis'],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 transform hover:scale-105 transition-transform duration-300">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 hover:scale-105 transition-all duration-500 overflow-hidden"
              style={{
                transform: `perspective(1000px) rotateY(${index % 2 === 0 ? '3deg' : '-3deg'})`,
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.githubUrl}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300"
                  >
                    <Github size={18} className="text-gray-700" />
                  </a>
                  <a
                    href={project.liveUrl}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300"
                  >
                    <ExternalLink size={18} className="text-gray-700" />
                  </a>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {otherProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 hover:shadow-xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  <Code size={24} />
                </div>
                <div className="flex space-x-2">
                  <a
                    href={project.githubUrl}
                    className="text-gray-600 hover:text-blue-700 hover:scale-110 transition-all duration-300"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.liveUrl}
                    className="text-gray-600 hover:text-blue-700 hover:scale-110 transition-all duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 3).map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 bg-white text-blue-700 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;