import React from 'react';

const Resume = () => {
  const resumeLink = "https://drive.google.com/file/d/1prBdmHcOho35Y0t3dMH0eqz89Wa3K76W/view?usp=sharing";

  return (
    <div
      id="resume"
      className="fixed top-0 left-0 w-screen h-screen z-10 flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800"
    >
      <a
        href={resumeLink}
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg hover:bg-purple-700 transition"
      >
        Open My Resume
      </a>
    </div>
  );
};

export default Resume;
