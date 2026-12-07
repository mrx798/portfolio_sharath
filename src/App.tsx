import { useSmoothScroll } from './hooks/useSmoothScroll';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import ScrollIntro from './sections/ScrollIntro';
import About from './sections/About';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import ProblemSolving from './sections/ProblemSolving';
import CodingProfiles from './sections/CodingProfiles';
import Timeline from './sections/Timeline';
import Resume from './sections/Resume';
import Contact from './sections/Contact';

function App() {
  const { scrollTo } = useSmoothScroll();

  return (
    <>
      <CustomCursor />
      <Navigation scrollTo={scrollTo} />

      <main>
        <Hero />
        <ScrollIntro />
        <About />
        <TechStack />
        <Projects />
        <ProblemSolving />
        <CodingProfiles />
        <Timeline />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

export default App;
