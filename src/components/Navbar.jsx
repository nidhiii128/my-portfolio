import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  // Top Nav Items
  const navItems = [
    { label: "About Me", path: "/" },
    { label: "Resume", path: "https://drive.google.com/file/d/1prBdmHcOho35Y0t3dMH0eqz89Wa3K76W/view?usp=sharing", external: true },
    { label: "Projects", path: "/projects" },
    { label: "Certifications", path: "/certifications" },
    { label: "Contact", path: "/contact" },
  ];

  // Social Icon Navbar (Left)
  const socialItems = [
    { label: "GitHub", url: "https://github.com/", icon: <FaGithub size={22} /> },
    { label: "LinkedIn", url: "https://linkedin.com/", icon: <FaLinkedin size={22} /> },
    { label: "Codolio", url: "https://codolio.com/", icon: <FaUserCircle size={22} /> },
  ];

  return (
    <>
      <nav
        className="
          fixed top-0 left-0 w-full
          bg-transparent backdrop-blur-xl
          shadow-lg z-[100]
          animate-[fadeDown_0.8s_ease]
        "
      >
        <div className="max-w-8xl px-2 py-3 flex justify-end items-center">
          
          <ul className="flex gap-0">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className="text-purple-300 border-1 border-#967aa1 px-4 py-2 uppercase text-sm font-medium hover:bg-purple-200 hover:text-blue-800 transition-all duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>


      <nav
        className="
          fixed left-0 top-0 
          h-full w-16 
          bg-transparent backdrop-blur-xl 
          flex flex-col justify-end items-center 
          pb-6 
          z-[200]
        "
      >
        {/* Vertical Line */}
        <div className="w-[2px] h-36 bg-white/40 mb-4"></div>

        {/* Icons */}
        <ul className="flex flex-col gap-6">
          {socialItems.map((item, index) => (
            <li
              key={item.label}
              className="opacity-0 animate-[riseUp_0.6s_ease_forwards]"
              style={{ animationDelay: `${0.25 * index}s` }}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center text-[#967aa1]"
              >
                <div className="p-3 bg-white/10 rounded-xl group-hover:bg-white/30 transition shadow-md">
                  {item.icon}
                </div>

                <span
                  className="
                    absolute left-14 opacity-0
                    group-hover:opacity-100 
                    group-hover:translate-x-2
                    transition-all
                    bg-black/80 text-[#967aa1] text-xs px-3 py-1 
                    rounded-lg whitespace-nowrap shadow-lg
                  "
                >
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
