import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = ({ data }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <footer className="bg-[#0a192f] border-t border-[#64ffda]/10 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full bg-[#112240] border border-[#64ffda]/30 hover:border-[#64ffda] flex items-center justify-center text-[#64ffda] hover:text-[#00d9ff] transition-all duration-300"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-2"
          >
            <p className="text-gray-400 flex items-center gap-2 justify-center">
              Made with <Heart className="text-[#64ffda]" size={16} fill="#64ffda" /> by {data.name}
            </p>
            <p className="text-gray-500 text-sm">
              © {currentYear} All Rights Reserved
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[#64ffda] font-mono text-sm"
          >
            <span className="text-gray-500">&lt;</span>
            Designed & Built by {data.name.split(' ')[0]}
            <span className="text-gray-500">/&gt;</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
