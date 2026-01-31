import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { portfolioData } from '../mock';

const Home = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative bg-gradient-to-b from-[#0a192f] via-[#112240] to-[#0a192f] text-white">
      <Header />
      <Hero data={portfolioData.personal} />
      <Skills data={portfolioData.skills} />
      <Experience data={portfolioData.experiences} />
      <Projects data={portfolioData.projects} />
      <Testimonials data={portfolioData.testimonials} />
      <Contact data={portfolioData.personal} />
      <Footer data={portfolioData.personal} />
    </div>
  );
};

export default Home;
