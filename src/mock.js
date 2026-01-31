export const portfolioData = {
  personal: {
    name: "Aditya Pratap Singh",
    role: "Front-end Developer",
    email: "pratapsinghaditya94@gmail.com",
    phone: "+91 8077344281",
    yearsExperience: 2,
    description: "Experienced React.js developer with 2 years of expertise. Proficient in creating responsive, high-performance web apps, and fostering collaborative team environment.",
    heroImage: "/front-end-developer-image.svg",
    aboutImage: "/Aditya-intro1.webp"
  },
  
  skills: {
    frontend: [
      { name: "HTML", icon: "/html5-icon.png" },
      { name: "CSS", icon: "/css-icon.png" },
      { name: "JavaScript", icon: "/js-icon.png" },
      { name: "ReactJS", icon: "/react-icon.png" },
      { name: "NextJS", icon: "/nextjs-icon.png" },
      { name: "Redux", icon: "/redux-icon.png" }
    ],
    backend: [
      { name: "NodeJS", icon: "/node-icon.png" },
      { name: "ExpressJS", icon: "/express-icon.png" },
      { name: "MongoDB", icon: "/mongo-icon.png" },
      { name: "NestJS", icon: "/nestjs-icon.png" }
    ],
    other: [
      { name: "Rest APIs", icon: "/restapi-icon.png" }
    ]
  },
  
  experiences: [
    {
      id: 1,
      title: "Software Developer 1",
      company: "Schoollog",
      duration: "Jul 2022 - Present",
      description: [
        "Collaborated in the development of [Schoollog, Hostellog, NewsFeed, Coachinglog, COCO, GCI]",
        "Designed and developed scalable web applications using modern technologies such as HTML, CSS, JavaScript, React.Js, Next.Js, TypeScript, Redux, Chakra UI, Ant Design, Rest APIs.",
        "Implemented responsive and intuitive user interfaces, focusing on usability and accessibility principles",
        "Collaborated with product managers and designers to translate requirements into technical specifications and deliverables",
        "Stayed updated on emerging technologies and industry trends to continuously improve skills and drive innovation in software development"
      ]
    },
    {
      id: 2,
      title: "Developer Trainee",
      company: "Schoollog",
      duration: "Jan 2022 - Jun 2022",
      description: [
        "Gained expertise in React.js through hands-on projects",
        "Worked closely with senior developers to understand project requirements, coding standards, and best practices.",
        "Participated in code reviews, incorporating feedback to enhance code quality and align with established coding conventions.",
        "Contributed to live projects within the organization",
        "Gained exposure to the software development lifecycle, from requirements gathering to testing and deployment."
      ]
    },
    {
      id: 3,
      title: "MERN Full Stack Trainee",
      company: "Online",
      duration: "Jul 2021 - Dec 2021",
      description: [
        "Developed websites using JavaScript, Node.js, Express.js, MongoDB, and React.js",
        "Acquired skills in full-stack development, front-end, and back-end fundamentals",
        "Actively sought learning opportunities, attending internal workshops, training sessions, and industry events to enhance technical skills."
      ]
    }
  ],
  
  projects: [
    {
      id: 1,
      title: "Personal Portfolio Website",
      description: "Developed a fully responsive personal portfolio website showcasing my skills, Experience, projects, and achievements, enhancing my online presence and professional branding. Crafted an engaging and visually appealing design using HTML, CSS, and JavaScript, React.js, Next.js & Chakra ui ensuring optimal display on various devices and screen sizes.",
      image: "/portfolio.png",
      technologies: ["HTML", "CSS", "JavaScript", "React.Js", "Next.Js", "Chakra ui"],
      link: "#"
    },
    {
      id: 2,
      title: "Coaching Log",
      description: "Conceptualized and developed a comprehensive student enquiry management system, streamlining the entire process from initial inquiry to admission for educational institutes. Employed JavaScript, Next.js, Nest.js, and Redux to build a robust and responsive front-end, while ensuring seamless data flow between components",
      image: "/coachinglog.png",
      technologies: ["HTML", "CSS", "JavaScript", "React.Js", "Next.Js", "Nest.Js", "MongoDB", "Chakra ui"],
      link: "#"
    },
    {
      id: 3,
      title: "NewsFeed Website",
      description: "Lead the design and implementation of a dynamic NewsFeed platform, enabling institutes and coaching centers to seamlessly share photos, videos, polls, and events with staff and parents. Integrated interactive features that enhanced user engagement, such as real-time updates and notifications for new content. Leveraged technologies including JavaScript, React.js, Next.js, and SWR to ensure efficient data fetching and a smooth user experience.",
      image: "/news-main.png",
      technologies: ["HTML", "CSS", "JavaScript", "React.Js", "Chakra ui", "SWR"],
      link: "#"
    },
    {
      id: 4,
      title: "The Blogging Buzz",
      description: "Responsive Design: Ensures a seamless viewing experience across various devices. User-Friendly Interface: Intuitive navigation for easy exploration of content. Categories and Tags: Organized content for effortless filtering and discovery. Search Functionality: Enables users to find specific topics quickly. Interactive Elements: Includes features like comment sections and social media sharing for enhanced user engagement. SEO Optimized: Implemented strategies for improved search engine visibility.",
      image: "/thebloggingbuzz.png",
      technologies: ["HTML", "CSS", "JavaScript", "React.Js", "Next.Js", "Chakra ui", "Node.Js", "MongoDB", "Express"],
      link: "#"
    }
  ],
  
  testimonials: [
    {
      id: 1,
      name: "Samrat Singh Tanwar",
      role: "Mobile Engineer",
      image: "/user-img.png",
      text: "Aditya Pratap Singh's sports betting website is a game-changer! The sleek design and user-friendly interface make betting a breeze. The live betting feature adds excitement, while fast loading times ensure a seamless experience. Trustworthy and secure, this platform is a winner. Kudos to Aditya for creating a site that truly elevates the sports betting experience!"
    },
    {
      id: 2,
      name: "Kritika Gupta",
      role: "Designer",
      image: "/user-img.png",
      text: "Exceptional service! The website created surpassed my expectations. The design is modern, user-friendly, and perfectly represents my brand. The attention to detail and prompt communication made the entire process seamless. I highly recommend their expertise for anyone seeking a professional and visually stunning website. Truly satisfied with the results!"
    },
    {
      id: 3,
      name: "Rupak Chauhan",
      role: "Entrepreneur",
      image: "/user-img.png",
      text: "I can't express how pleased I am with my new website! It's like they read my mind and brought my vision to life. The design is not only visually stunning but also super easy to navigate. Working together was a breeze, and the end result exceeded all my expectations. Highly recommend for anyone looking to up their online game!"
    }
  ]
};
