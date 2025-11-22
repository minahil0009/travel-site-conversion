import Navbar from '../layout/Navbar.jsx';

const HomeHeader = () => (
  <header className="header">
    <Navbar />
    <div className="header-content">
      <h1 className="lg-heading text-light main-heading">travel the world</h1>
      <p className="text-light">
        travel the world, experience the greateness, it&apos;s the best gift given by nature
      </p>
      <a href="#showcase" className="btn btn-primary text-red md-heading">
        Explore Places
      </a>
    </div>
  </header>
);

export default HomeHeader;

