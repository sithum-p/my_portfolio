import React from "react";
import icbtLogo from "../../assets/icbt.png";
import mccLogo from "../../assets/mcc.png";

const Education = () => {
  const educationData = [
    {
      year: "2022 - Present",
      degree: "BSc (Hons) in Software Engineering",
      place: "ICBT Campus, Colombo",
      description: "Studying software engineering with a focus on web development, AI, and cloud computing.",
    },
    {
      year: "2019 - 2021",
      degree: "G.C.E. Advanced Level",
      place: "Matara Central Collage",
      description: "Completed A/L in Physical Science stream.",
    },
    {
      year: "2018",
      degree: "G.C.E. Ordinary Level",
      place: "Matara Central Collage",
      description: "Successfully completed O/L with distinction passes.",
    },
  ];

  return (
    <section
      id="education"
      className="py-20 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-[15vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-24 sm:w-32 h-1 bg-[#8245ec] mx-auto mt-3 sm:mt-4"></div>
        <p className="text-gray-400 mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
          My academic background and qualifications
        </p>
      </div>

      {/* Education Cards */}
      <div className="grid gap-8 sm:gap-10 md:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300 p-6 sm:p-8 flex flex-col h-full"
          >
            {/* Logo for ICBT and MCC */}
            {index === 0 && (
              <div className="flex justify-center mb-4">
                <img src={icbtLogo} alt="ICBT Campus Logo" className="h-20 w-20 object-contain rounded-full shadow-lg border-2 border-purple-400 bg-white p-1" />
              </div>
            )}
            {index > 0 && (
              <div className="flex justify-center mb-4">
                <img src={mccLogo} alt="Matara Central College Logo" className="h-20 w-20 object-contain rounded-full shadow-lg border-2 border-purple-400 bg-white p-1" />
              </div>
            )}
            <span className="text-xs sm:text-sm text-gray-400 font-semibold tracking-wide block mb-2">{edu.year}</span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{edu.degree}</h3>
            <p className="text-purple-400 font-semibold mb-2 text-sm sm:text-base">{edu.place}</p>
            <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
