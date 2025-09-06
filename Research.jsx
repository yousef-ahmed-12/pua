export default function Research() {
  return (
    <>
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h6 className="text-primary mb-3">Pharos University in Alexandria</h6>
                <h1 className="display-4 fw-bold mb-4">
                  Research <span className="text-primary">Excellence</span>
                </h1>
                <p className="lead mb-4">
                  Discover our cutting-edge research initiatives, innovative projects, and
                  contributions to global knowledge advancement.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image text-center">
                <img src="/puaimg/banner-right-image.png" alt="PUA Research" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="research-areas" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">RESEARCH AREAS</h6>
              <h2 className="display-5 fw-bold">
                Innovation <span className="text-primary">Focus</span>
              </h2>
              <p className="lead">
                Our research spans across multiple disciplines, addressing global challenges and
                advancing knowledge.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="research-card">
                <div className="research-icon mb-3">
                  <i className="fas fa-microchip fa-3x text-primary"></i>
                </div>
                <h4>Technology & Innovation</h4>
                <p>
                  Cutting-edge research in artificial intelligence, machine learning,
                  cybersecurity, and emerging technologies.
                </p>
                <div className="research-meta">
                  <span className="badge bg-primary me-2">AI/ML</span>
                  <span className="badge bg-primary me-2">Cybersecurity</span>
                  <span className="badge bg-primary">IoT</span>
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
              <h6 className="text-primary">RESEARCH CENTERS</h6>
              <h2 className="display-5 fw-bold">
                Centers of <span className="text-primary">Excellence</span>
              </h2>
              <p className="lead">
                Specialized research centers driving innovation and knowledge creation.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="center-card">
                <div className="row g-0">
                  <div className="col-md-4">
                    <img
                      src="/puaimg/New-Project-2.png"
                      className="img-fluid rounded-start h-100"
                      alt="Center for Innovation"
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title">Center for Innovation & Entrepreneurship</h5>
                      <p className="card-text">
                        Fostering innovation and supporting startups through research, mentorship,
                        and funding opportunities.
                      </p>
                      <div className="center-meta">
                        <small className="text-muted me-3">
                          <i className="fas fa-users"></i> 15 Researchers
                        </small>
                        <small className="text-muted me-3">
                          <i className="fas fa-project-diagram"></i> 25 Projects
                        </small>
                        <small className="text-muted">
                          <i className="fas fa-award"></i> 10 Awards
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">PUBLICATIONS</h6>
              <h2 className="display-5 fw-bold">
                Research <span className="text-primary">Output</span>
              </h2>
              <p className="lead">
                Our latest publications and research contributions to the academic community.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="publication-card">
                <div className="publication-image mb-3">
                  <img src="/puaimg/New-Project-12.png" alt="Publication 1" className="img-fluid" />
                </div>
                <h5>AI in Healthcare: A Comprehensive Review</h5>
                <p className="text-muted">Published in Journal of Medical AI, 2024</p>
                <div className="publication-meta">
                  <span className="badge bg-primary me-2">Healthcare</span>
                  <span className="badge bg-primary">AI</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
