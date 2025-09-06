export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <p className="mb-0">© {new Date().getFullYear()} PUA Site</p>
        <div className="d-flex gap-3">
          <a className="text-light-50" href="#">Privacy</a>
          <a className="text-light-50" href="#">Terms</a>
          <a className="text-light-50" href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
