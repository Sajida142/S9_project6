import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">MyReactApp</h2>

      <nav>
        <Link to="/" state={{ course: "CSE" }}>Home</Link>
        <Link to="/about" state={{ course: "CSE" }}>About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
