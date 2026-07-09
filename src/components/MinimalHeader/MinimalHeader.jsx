import { Link } from "react-router-dom";
import "./MinimalHeader.css";

function MinimalHeader() {
  return (
    <header className="minimal-header">
      <Link to="/">
        OZZY
      </Link>
    </header>
  );
}

export default MinimalHeader;