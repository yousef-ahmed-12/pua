import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Admission from "./pages/Admission.jsx";
import Faculties from "./pages/Faculties.jsx";
import Research from "./pages/Research.jsx";
import StudentLife from "./pages/StudentLife.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/faculties" element={<Faculties />} />
          <Route path="/research" element={<Research />} />
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
