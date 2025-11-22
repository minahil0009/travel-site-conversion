import HomeHeader from '../components/home/HomeHeader.jsx';
import ShowcaseSection from '../components/home/ShowcaseSection.jsx';
import FeaturesSection from '../components/home/FeaturesSection.jsx';
import Footer from '../components/layout/Footer.jsx';

const Home = () => (
  <>
    <HomeHeader />
    <main>
      <ShowcaseSection />
      <FeaturesSection />
    </main>
    <Footer />
  </>
);

export default Home;

