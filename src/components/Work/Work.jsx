import React from "react";

const Projects = () => {
  const projectData = [
    {
      title: "Oracle Medical Channeling System",
      year: "2024",
      tech: "Java EE, MySQL, React",
      description:
        "An online appointment management system for hospitals, allowing patients to channel doctors, while admins manage hospital operations.",
    },
    {
      title: "Student Pathway Management System",
      year: "2024",
      tech: "PHP, MySQL, Bootstrap",
      description:
        "A platform to track students’ educational journey from birth to high school, with pathway suggestions based on progress.",
    },
    {
      title: "Mega City Cab Service",
      year: "2025",
      tech: "Java EE, MySQL, HTML/CSS",
      description:
        "Cab booking system with user authentication, bookings, billing, and management of drivers and cars.",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 pb-24 px-6 md:px-10 lg:px-16 xl:px-[15vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-[#8245ec] mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills and experience in various technologies
        </p>
      </div>

      {/* Projects List - single column, beautiful card style */}
      <div className="flex flex-col gap-10 max-w-2xl mx-auto">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300 p-8 flex flex-col items-center"
          >
            <h3 className="text-2xl font-bold text-white mb-1 text-center">{project.title}</h3>
            <span className="text-sm text-gray-400 font-semibold tracking-wide block mb-2">{project.year}</span>
            <p className="text-purple-400 font-semibold mb-2 text-sm text-center">{project.tech}</p>
            <p className="text-gray-400 mt-2 text-base leading-relaxed text-center">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
