export default function Faculties() {
  return (
    <>
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h6 className="text-primary mb-3">Pharos University in Alexandria</h6>
                <h1 className="display-4 fw-bold mb-4">
                  Our <span className="text-primary">Faculties</span>
                </h1>
                <p className="lead mb-4">
                  Discover our comprehensive range of academic faculties offering world-class
                  education and research opportunities.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image text-center">
                <img
                  src="/puaimg/banner-right-image.png"
                  alt="PUA Faculties"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faculties" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="display-5 fw-bold">
                PUA <span className="text-primary">FACULTIES</span>
              </h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="faculty-card h-100 d-flex flex-column">
                <div className="faculty-img-wrapper">
                  <img
                    src="/puaimg/den.jpg"
                    className="img-fluid w-100"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt="Faculty of Dentistry"
                  />
                </div>
                <div className="card-body d-flex flex-column justify-content-center flex-grow-1 text-center">
                  <h5 className="card-title p-4">Faculty of Dentistry</h5>
                  <p className="card-text mb-4">
                    We emphasize the critical importance of continuous medical education as a vital
                    component of your academic and professional journey. Dentistry is a rapidly
                    evolving field, and staying abreast of advancements is key to your success.
                  </p>
                  <div className="mt-auto">
                    <a href="#contact" className="btn btn-outline-primary btn-sm">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="faculty-card h-100 d-flex flex-column">
                <div className="faculty-img-wrapper">
                  <img
                    src="/puaimg/download55.jpeg"
                    className="img-fluid w-100"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt="Faculty of Financial and Administrative Sciences"
                  />
                </div>
                <div className="card-body d-flex flex-column justify-content-center flex-grow-1 text-center">
                  <h5 className="card-title p-4">Faculty of Financial and Administrative Sciences</h5>
                  <p className="card-text mb-4">
                    The best educational curricula, and modern learning environment. The environment
                    where distinguished faculty members, supportive physical facilities, latest
                    learning online platforms, and best language and computer laboratories combine..
                  </p>
                  <div className="mt-auto">
                    <a href="#contact" className="btn btn-outline-primary btn-sm">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="faculty-card h-100 d-flex flex-column">
                <div className="faculty-img-wrapper">
                  <img
                    src="/puaimg/enggg.jpeg"
                    className="img-fluid w-100"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt="Faculty of Engineering"
                  />
                </div>
                <div className="card-body d-flex flex-column justify-content-center flex-grow-1 text-center">
                  <h5 className="card-title p-4">Faculty of Engineering</h5>
                  <p className="card-text mb-4">
                    Our education system tends to achieve real development to enhance the
                    capabilities and skills of our students scientifically and practically to
                    provide strong opportunities to compete in the labor market locally and
                    internationally.
                  </p>
                  <div className="mt-auto">
                    <a href="#contact" className="btn btn-outline-primary btn-sm">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">PUA STATISTICS</h6>
              <h2 className="display-5 fw-bold">
                University <span className="text-primary">Numbers</span>
              </h2>
            </div>
          </div>

          <div className="row g-4 text-center">
            <div className="col-lg-3 col-md-6">
              <div className="stat-card">
                <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
                <h3 className="fw-bold">12</h3>
                <p className="text-muted">Faculties</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="stat-card">
                <i className="fas fa-users fa-3x text-primary mb-3"></i>
                <h3 className="fw-bold">11582+</h3>
                <p className="text-muted">Students</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="stat-card">
                <i className="fas fa-chalkboard-teacher fa-3x text-primary mb-3"></i>
                <h3 className="fw-bold">300+</h3>
                <p className="text-muted">Faculty Members</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="stat-card">
                <i className="fas fa-globe fa-3x text-primary mb-3"></i>
                <h3 className="fw-bold">50+</h3>
                <p className="text-muted">International Partners</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
