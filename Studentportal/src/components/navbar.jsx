import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Portal</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/courses">
          Courses
        </Link>

        <Link to="/students">
          Students
        </Link>

        <Link to="/contact">
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

