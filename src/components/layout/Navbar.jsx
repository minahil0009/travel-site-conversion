import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = ({ variant = 'transparent' }) => {
  const navClassName = `navbar${variant === 'dark' ? ' bg-dark' : ''}`;

  return (
    <nav className={navClassName}>
      <div className="container">
        <h1 className="logo lg-heading text-light">WT</h1>
        <ul className="nav-items">
          {links.map(({ to, label, end }) => (
            <li className="nav-item" key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link text-light${isActive ? ' nav-link-active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

