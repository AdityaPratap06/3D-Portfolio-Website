import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const ExperienceCard = ({ experience, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-8 md:pl-16 pb-16 border-l-2 border-[#64ffda]/30 last:pb-0 group"
    >
      <div className="absolute left-0 top-0 w-4 h-4 bg-[#64ffda] rounded-full transform -translate-x-[9px] group-hover:scale-150 transition-transform duration-300"></div>
      
      <div className="bg-[#112240] p-8 rounded-lg border border-[#64ffda]/20 hover:border-[#64ffda]/50 transition-all duration-300 hover:transform hover:scale-[1.02]">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{experience.title}</h3>
            <div className="flex items-center gap-2 text-[#64ffda] mb-2">
              <Briefcase size={18} />
              <span className="font-semibold">{experience.company}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-400 bg-[#0a192f] px-4 py-2 rounded">
            <Calendar size={18} />
            <span className="text-sm">{experience.duration}</span>
          </div>
        </div>
        
        <ul className="space-y-3">
          {experience.description.map((item, idx) => (
            <li key={idx} className="text-gray-400 flex items-start gap-3">
              <span className="text-[#64ffda] mt-1">▹</span>
              <span className="flex-1">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experience = ({ data }) => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="text-[#64ffda]">Work</span> Experience
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and the amazing teams I've worked with
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {data.map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index} />
          ))}
        </div>
      </div>

      <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#00d9ff]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-[#64ffda]/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Experience;
