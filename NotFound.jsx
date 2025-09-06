import { NavLink } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-5 fw-bold mb-3">404</h1>
      <p className="lead mb-4">Page not found.</p>
      <NavLink to="/" className="btn btn-primary">Back to Home</NavLink>
    </div>
  );
}
