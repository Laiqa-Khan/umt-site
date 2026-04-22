import { Link, NavLink } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="container">
        <Link to="/" className="logo">
          <BookOpen className="text-secondary" size={28} />
          <span>UMT</span>
        </Link>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/programs" className={({ isActive }) => isActive ? "active" : ""}>Programs</NavLink>
          </li>
          <li>
            <NavLink to="/admission" className={({ isActive }) => isActive ? "active" : ""}>Admissions</NavLink>
          </li>
          <li>
            <NavLink to="/faculty" className={({ isActive }) => isActive ? "active" : ""}>Faculty</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
