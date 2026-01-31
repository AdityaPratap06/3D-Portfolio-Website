import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Code2, Server, Wrench, FileCode, Layout, Cpu, Database, Globe } from 'lucide-react';

const iconMap = {
  'HTML': FileCode,
  'CSS': Layout,
  'JavaScript': Code2,
  'ReactJS': Code2,
  'NextJS': Code2,
  'Redux': Database,
  'NodeJS': Server,
  'ExpressJS': Server,
  'MongoDB': Database,
  'NestJS': Server,
  'Rest APIs': Globe
};

const SkillCard = ({ skill, index, delay }) => {
  const IconComponent = iconMap[skill.name] || Code2;
  
  return (
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      glareEnable={true}
      glareMaxOpacity={0.2}
      glareColor="#64ffda"
      glarePosition="all"
      scale={1.05}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + index * 0.1 }}
        className="bg-[#112240] p-8 rounded-lg border border-[#64ffda]/20 hover:border-[#64ffda]/50 transition-all duration-300 flex flex-col items-center gap-4 h-full group"
      >
        <div className="w-20 h-20 flex items-center justify-center bg-[#0a192f] rounded-lg group-hover:scale-110 transition-transform duration-300">
          <IconComponent className="text-[#64ffda]" size={40} />
        </div>
        <h3 className="text-white font-semibold text-lg text-center">{skill.name}</h3>
      </motion.div>
    </Tilt>
  );
};

const SkillCategory = ({ title, skills, icon: Icon, delay }) => {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="flex items-center gap-3"
      >
        <Icon className="text-[#64ffda]" size={28} />
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <div className="flex-1 h-px bg-gradient-to-r from-[#64ffda] to-transparent"></div>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} delay={delay} />
        ))}
      </div>
    </div>
  );
};

const Skills = ({ data }) => {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="text-[#64ffda]">Technical</span> Skills
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to build amazing web applications
          </p>
        </motion.div>

        <div className="space-y-16">
          <SkillCategory
            title="Front-end"
            skills={data.frontend}
            icon={Code2}
            delay={0}
          />

          <SkillCategory
            title="Back-end"
            skills={data.backend}
            icon={Server}
            delay={0.2}
          />

          <SkillCategory
            title="Other"
            skills={data.other}
            icon={Wrench}
            delay={0.4}
          />
        </div>
      </div>

      <div className="absolute top-20 right-10 w-32 h-32 bg-[#64ffda]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-[#00d9ff]/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Skills;
