import React from "react";

const Experience = () => {
  const experienceData = [
    {
      year: "2025 - Present",
      role: "AI Solution Architect",
      company: "BotCalm (Private) Limited",
      description:
        "Designed and maintained scalable, cloud-native web applications and APIs (React, Node.js, MySQL), collaborating with cross-functional teams to integrate AI/ML services, optimize data pipelines, and deliver production-grade, observable systems for model deployment and inference..",
    },
    {
      year: "2022 - 2023",
      role: "Frontend Developer (Intern)",
      company: "Clora Tech Lanka",
      description:
        "Worked on responsive UI development with React and TailwindCSS. Learned Agile methodology and contributed to real-world projects.",
    },
    {
      year: "2021",
      role: "Freelance Web Developer",
      company: "Self-employed",
      description:
        "Designed and built small business websites with WordPress and custom React projects.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-8 font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-[#8245ec] mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My professional journey and roles in the tech industry
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-2xl mx-auto flex flex-col items-start">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-[#8245ec] to-transparent rounded-full animate-pulse" style={{zIndex:0}}></div>
        {experienceData.map((exp, index) => (
          <div key={index} className="relative flex items-start mb-16" style={{zIndex:1}}>
            {/* Animated point */}
            <div className="flex flex-col items-center mr-8">
              <span className="w-6 h-6 rounded-full bg-[#8245ec] border-4 border-white shadow-lg animate-bounce mb-2"></span>
              {index !== experienceData.length - 1 && (
                <span className="w-1 h-16 bg-[#8245ec] block"></span>
              )}
            </div>
            <div className="bg-gray-900/90 rounded-2xl shadow-xl p-6 min-w-[220px]">
              <span className="text-xs text-gray-400 font-semibold tracking-wide block mb-1">{exp.year}</span>
              <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
              <p className="text-purple-400 font-semibold mb-1">{exp.company}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
