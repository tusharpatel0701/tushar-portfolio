import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Principles from "./components/Principles.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Skills from "./components/Skills.jsx";
import MoreProjects from "./components/MoreProjects.jsx";
import Work from "./components/Work.jsx";
import About  from "./components/About.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <MoreProjects />
        <Skills />
        <About />
        <Principles />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
