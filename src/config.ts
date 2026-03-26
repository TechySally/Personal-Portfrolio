export const siteConfig = {
  name: "Sally Duru",
  title: "Computer Engineering Student | Aspiring Software Developer",
  description: "Portfolio website of Sally Duru",
  accentColor: "#fc94af",
  social: {
    email: "sallyduru63@gmail.com",
    linkedin: "https://www.linkedin.com/in/sally-duru/",
    //twitter: "https://x.com/rfitzio", 
    //github: "https://github.com/RyanFitzgerald",
  },
  aboutMe:
    `I am a sophomore Computer Engineering student with a strong interest in how software and hardware work together to build efficient, 
    reliable systems. I enjoy structured problem-solving, learning new technologies, and strengthening my technical foundation. 
    Currently, I am focused on building meaningful projects and gaining hands-on experience through internships and collaborative work`,

  skills: ["HTML", "CSS", "JavaScript", "Python", "C++", "Java"],
  projects: [
    {
      name: "Ultrasonic Distance-Based Parking Assistance System",
      description:
        `A microcontroller-based parking assistance prototype that detects nearby objects and provides real-time visual and audio 
        feedback using LEDs, an LCD display, and a piezo buzzer. Designed to simulate practical embedded safety systems through 
        integrated sensor and output control.`,

      //link: "https://aidevroundup.com/?ref=devportfolio",
      skills: ["C++", "Circuit Design", "Debugging & Testing","Embedded Systems Fundamentals"],
    },
    {
      name: "Bite The World",
      description:
        `A multipage website for a fictional international cooking event, featuring light/dark mode, a dynamic FAQ page, event scheduling,
        and RSVP functionality. Focused on clean UI, smooth user experience, and well-structured, maintainable front-end code.`,

      link: "https://bite-the-world.netlify.app/",
      skills: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
    },
    {
      name: "Savvy Sous-Chef AI Chatbot",
      description: "AI-powered culinary assistant that generates creative recipes from limited ingredients and guides users with step-by-step cooking instructions through conversational interaction.",
      link: "https://aistudio.instagram.com/ai/892427573617724/?utm_source=share",
      skills: ["Prompt Engineering", "User Testing", "Conversational Design"],
    },
    {
      name: "PhishGuard",
      description: `Chrome extension that that provides real-time phishing detection in Gmail. It analyzes emails and generates a 0-100 
      risk score accompanied by insights into potential threats. The results are seamlessly integrated into the Gmail interface through
       a non-intrusive, color-coded badge, enabling users to assess email credibility instantly without disrupting their workflow.`,
      //link: "https://aistudio.instagram.com/ai/892427573617724/?utm_source=share",
      skills: ["TypeScript", "JavaScript","Vite", "OpenRouter AI","Chrome Extension API(Manifest V3)", "HTML", "CSS","JSON"],
    },

    /*//to add more just uncomment and fill in details
   {
      name: "ExtensionKit",
      description:
        "Kit to jump-start your Chrome extension projects with a variety of battle-tested starter templates & examples",
      link: "https://extensionkit.io/?ref=devportfolio",
      skills: ["TypeScript", "JavaScript","Vite", "OpenRouter AI","Chrome Extension API(Manifest V3)", "HTML", "CSS","JSON"],
    }, */
  ],
  experience: [
    {
      company: "National Society of Black Engineers (NSBE)",
      title: "Telecommunications Chair",
      dateRange: "Jan. 2025 - Present",
      bullets: [
        "Manage chapter communications with 100+ members through Social Media announcements",
        "Answer inquiries from members and other student organizations",
        "Maintain the chapter’s main communication platforms (LinkedIn, LinkTree, Discord)"
      ],
    }, //to add more just uncomment and fill in details
    /*
    {
      company: "Startup Inc",
      title: "Full Stack Developer",
      dateRange: "Jun 2020 - Dec 2021",
      bullets: [
        "Built and launched MVP product from scratch using React and Node.js",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
        "Collaborated with product team to define technical requirements",
      ],
    },
    {
      company: "Digital Agency",
      title: "Frontend Developer",
      dateRange: "Aug 2018 - May 2020",
      bullets: [
        "Developed responsive web applications for 20+ clients",
        "Improved site performance scores by 35% on average",
        "Introduced modern JavaScript frameworks to legacy codebases",
      ],
    },*/

  ],
  education: [
    {
      school: "The University of Texas at Dallas (UTD)",
      degree: "Bachelor of Science in Computer Engineering",
      dateRange: " May 2024 - Present",
      achievements: [
        "3.8 GPA",
        "Deans List Fall 2024 and Spring 2025",
      ],
    },/*
    {
      school: "Online Platform",
      degree: "Full Stack Development Certificate",
      dateRange: "2019",
      achievements: [
        "Completed 500+ hours of coursework",
        "Built 10+ portfolio projects",
        "Specialized in React and Node.js",
      ],
    },*/
  ],
};
