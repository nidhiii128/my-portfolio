import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import VerticalNavbar from "./components/VerticalNavbar";
import TailwindCSS from "./pages/TailwindCSS";
import Home from "./pages/Home";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";

const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/projects"
          element={
            <PageWrapper>
              <Projects />
            </PageWrapper>
          }
        />
        <Route
          path="/resume"
          element={
            <PageWrapper>
              <Resume />
            </PageWrapper>
          }
        />
        <Route
          path="/certifications"
          element={
            <PageWrapper>
              <Certifications />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <div className="App font-poppins">

      {/* Global Tailwind theme */}
      <TailwindCSS />

      <Router>
        {/* Top Navigation */}
        <Navbar />

        {/* Left Vertical Navigation */}
        <VerticalNavbar />

        {/* Main Content shifts right due to navbar */}
        <div className="ml-16 p-6 min-h-screen">
          <AnimatedRoutes />
        </div>
      </Router>
    </div>
  );
};

export default App;
