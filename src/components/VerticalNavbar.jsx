import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

export default function VerticalNavbar() {
  const socialItems = [
    { label: "GitHub", url: "https://github.com/nidhiii128", icon: <FaGithub size={28} /> },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nidhi-bhawari/", icon: <FaLinkedin size={28} /> },
    { label: "Codolio", url: "https://codolio.com/profile/NidhiBhawari", icon: <FaCode size={28} /> },
<br></br>
  ];

  return (
    <div
      className="
        fixed left-6 bottom-12
        flex flex-col items-center
        gap-4
        bg-transparent
        z-50
      "
    >
      {/* Vertical Line */}
      <div
        className="w-[2px] h-24 bg-purple-400 opacity-70 animate-slowRiseUp"
        style={{ animationDelay: "0s" }}
      ></div>

      {/* Icons */}
      {socialItems.map((item, i) => (
        <a
          key={i}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-purple-200
            hover:text-purple-600
            transition-all
            animate-slowRiseUp
          "
          style={{
            animationDelay: `${(i + 1) * 0.4}s`
          }}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
