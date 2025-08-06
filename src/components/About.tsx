import React from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const specialties = [
    {
      icon: Code,
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces with modern frameworks'
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Building robust server-side applications and RESTful APIs'
    },
    {
      icon: Globe,
      title: 'Web Applications',
      description: 'Full-stack web solutions from concept to deployment'
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Ensuring optimal user experience across all devices'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 transform hover:scale-105 transition-transform duration-300">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6 leading-relaxed">
               I'm a passionate Full Stack Developer dedicated to building meaningful digital experiences. 
               With strong expertise in both frontend and backend technologies, 
               I thrive on solving complex problems and transforming ideas into functional, user-friendly applications.
              </p>
              <p className="mb-6 leading-relaxed">
               My journey began with curiosity and grew into a deep commitment to writing clean code, 
               crafting intuitive user experiences, and delivering innovative solutions.
                I’m a lifelong learner, always exploring emerging technologies
                 and best practices to stay at the forefront of development.
              </p>
              <p className="leading-relaxed">
               Outside of coding, I enjoy experimenting with new tools, contributing to open-source projects,
                and engaging with the developer community to share knowledge and grow together.
              </p>
            </div>
          </div>

          {/* Specialties Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl hover:shadow-xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-pointer"
                  style={{
                    transform: `perspective(1000px) rotateY(${index % 2 === 0 ? '5deg' : '-5deg'})`,
                  }}
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {specialty.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {specialty.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;