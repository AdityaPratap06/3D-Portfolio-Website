import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="bg-[#112240] p-8 md:p-12 rounded-lg border border-[#64ffda]/20 max-w-4xl mx-auto"
    >
      <div className="flex flex-col items-center text-center space-y-6">
        <Quote className="text-[#64ffda] opacity-50" size={48} />
        
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed italic">
          "{testimonial.text}"
        </p>

        <div className="flex flex-col items-center gap-4 pt-6 border-t border-[#64ffda]/20 w-full">
          <div className="w-16 h-16 rounded-full bg-[#64ffda]/10 border-2 border-[#64ffda] flex items-center justify-center">
            <span className="text-2xl font-bold text-[#64ffda]">{testimonial.name.charAt(0)}</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
            <p className="text-[#64ffda] text-sm">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % data.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  return (
    <section id="testimonials" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="text-[#64ffda]">Client</span> Testimonials
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            What people say about working with me
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <TestimonialCard key={currentIndex} testimonial={data[currentIndex]} />
          </AnimatePresence>

          <div className="flex items-center justify-center gap-6 mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-[#112240] border border-[#64ffda]/30 hover:border-[#64ffda] text-[#64ffda] flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </motion.button>

            <div className="flex gap-2">
              {data.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-[#64ffda] w-8'
                      : 'bg-[#64ffda]/30 hover:bg-[#64ffda]/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-[#112240] border border-[#64ffda]/30 hover:border-[#64ffda] text-[#64ffda] flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="absolute top-1/3 left-10 w-32 h-32 bg-[#00d9ff]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-10 w-40 h-40 bg-[#64ffda]/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Testimonials;
