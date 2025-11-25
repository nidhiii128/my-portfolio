import { useEffect } from "react";
import Typed from "typed.js";

useEffect(() => {
  // Title typing
  new Typed("#typed-title", {
    strings: ["Hi, I'm <span class='text-purple-300'>Nidhi Bhawari</span>"],
    typeSpeed: 40,     // slow typing
    backSpeed: 20,
    showCursor: false,
  });

  // Subtitle typing after delay
  setTimeout(() => {
    new Typed("#typed-sub", {
      strings: ["Full Stack Developer"],
      typeSpeed: 35,
      backSpeed: 20,
      showCursor: false,
    });
  }, 1500);

  // Description typing last
  setTimeout(() => {
    new Typed("#typed-description", {
      strings: [
        "I’m passionate about building beautiful, responsive web applications that offer great user experiences."
      ],
      typeSpeed: 25,
      backSpeed: 10,
      showCursor: false,
    });
  }, 3000);
}, []);
