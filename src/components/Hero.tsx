import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8 transform hover:scale-[1.02] transition-transform duration-500">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 leading-tight">
              <span className="block transform hover:skew-y-1 transition-transform duration-300">
                Yeabsira
              </span>
              <span className="block text-blue-700 transform hover:-skew-y-1 transition-transform duration-300">
                Abera
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light">
              Full Stack Developer
            </p>
            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
              Passionate about creating innovative web solutions that bridge design and functionality. 
              Specializing in modern technologies and user-centric development.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-blue-700 text-white rounded-full font-semibold hover:bg-blue-800 hover:scale-105 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              View My Work
            </button>
                <a
                  href="/yeabsiraabera.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white border-2 border-gray-300 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 hover:scale-105 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
                >
                  <Download size={20} />
                  View CV
                </a>

          </div>

          <div className="flex space-x-6">
            {[
              { icon: Github, href: 'https://github.com/yeab83' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/yeabsira-abera-97a24524a' },
              { icon: Mail, href: 'mailto:yeabsiraabera83@gmail.com' }
            ].map(({ icon: Icon, href }, index) => (
              <a
                key={index}
                href={href}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 transform hover:rotate-12 text-gray-600 hover:text-blue-700"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* 3D Profile Card */}
        <div className="flex justify-center">
          <div className="relative w-80 h-96 transform-gpu perspective-1000">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl transform rotate-3 hover:rotate-6 transition-transform duration-500"></div>
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl transform hover:-rotate-3 transition-all duration-500 hover:shadow-3xl">
              <div className="p-8 h-full flex flex-col justify-center items-center space-y-6">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg transform hover:scale-110 transition-transform duration-300">
                  YA
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-gray-800">Yeabsira Abera</h3>
                  <p className="text-blue-600 font-medium">Full Stack Developer</p>
                  <div className="flex space-x-2 justify-center">
                    {['React', 'Node.js', 'Python'].map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;