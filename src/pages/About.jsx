import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import AboutIntro from '../components/about/AboutIntro.jsx';
import CountsSection from '../components/about/CountsSection.jsx';
import CtaBanner from '../components/about/CtaBanner.jsx';

const About = () => (
  <>
    <Navbar variant="dark" />
    <main>
      <section className="about">
        <div className="container">
          <AboutIntro />
          <CountsSection />
          <CtaBanner />
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;

