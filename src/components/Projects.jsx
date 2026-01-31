import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ExternalLink, Code } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Tilt
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        glareEnable={true}
        glareMaxOpacity={0.2}
        glareColor="#64ffda"
        scale={1.02}
      >
        <div className="bg-[#112240] rounded-lg overflow-hidden border border-[#64ffda]/20 hover:border-[#64ffda]/50 transition-all duration-300 h-full flex flex-col">
          <div className="relative h-64 bg-[#0a192f] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#64ffda]/20 to-[#00d9ff]/20 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Code className="text-[#64ffda] opacity-40 group-hover:opacity-100 transition-opacity duration-300" size={80} />
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold text-white flex-1">{project.title}</h3>
              <motion.a
                href={project.link}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="text-[#64ffda] hover:text-[#00d9ff] transition-colors"
              >
                <ExternalLink size={24} />
              </motion.a>
            </div>

            <p className="text-gray-400 mb-6 flex-1">{project.description}</p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono bg-[#0a192f] text-[#64ffda] rounded border border-[#64ffda]/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = ({ data }) => {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="text-[#64ffda]">Featured</span> Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Some of the projects I've worked on that showcase my skills and passion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {data.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      <div className="absolute top-20 right-20 w-32 h-32 bg-[#64ffda]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-40 h-40 bg-[#00d9ff]/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Projects;
