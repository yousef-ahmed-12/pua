import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <img src="/puaimg/logo-1.png" alt="Logo" width="36" height="36" className="me-2" />
          PUA Site
        </NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink end className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admission">Admission</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/faculties">Faculties</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/research">Research</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/student-life">Student Life</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
