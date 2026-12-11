import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Blog from '../components/sections/Blog';
import OutsideCode from '../components/sections/OutsideCode';
import Contact from '../components/sections/Contact';
import { useData } from '../context/DataContext';

export default function Home() {
  const { data } = useData();
  const ownerName = data?.hero?.name || 'Vivek Kumar';

  return (
    <div className="animate-in fade-in duration-700">
      <Helmet>
        <title>{ownerName} | Full Stack Developer</title>
        <meta
          name="description"
          content={
            data?.hero?.bio ||
            'Full Stack Developer specializing in React, TypeScript, Hono, and the MERN stack.'
          }
        />
      </Helmet>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Blog />
      <OutsideCode />
      <Contact />
    </div>
  );
}
