export default function Admission() {
  return (
    <div>
      <section id="hero" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h6 className="text-primary mb-3">
                  Pharos University in Alexandria
                </h6>
                <h1 className="display-4 fw-bold mb-4">
                  Join <span className="text-primary">PUA</span>
                </h1>
                <p className="lead mb-4">
                  Begin your academic journey with us. Discover our admission
                  requirements, application process, and start your path to
                  success.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image text-center">
                <img
                  src="/puaimg/banner-right-image.png"
                  alt="PUA Admission"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="requirements" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">ADMISSION REQUIREMENTS</h6>
              <h2 className="display-5 fw-bold">
                What You <span className="text-primary">Need</span>
              </h2>
              <p className="lead">
                Essential requirements and documents needed for admission to
                Pharos University.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="requirement-card">
                <div className="requirement-icon mb-3">
                  <i className="fas fa-graduation-cap fa-3x text-primary"></i>
                </div>
                <h4>Academic Requirements</h4>
                <ul className="list-unstyled">
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>High School
                    Certificate
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Minimum
                    GPA: 2.5/4.0
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>English
                    Language Proficiency
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Subject
                    Requirements by Faculty
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="requirement-card">
                <div className="requirement-icon mb-3">
                  <i className="fas fa-file-alt fa-3x text-primary"></i>
                </div>
                <h4>Required Documents</h4>
                <ul className="list-unstyled">
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Application
                    Form
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Official
                    Transcripts
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Passport
                    Copy
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Personal
                    Statement
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="requirement-card">
                <div className="requirement-icon mb-3">
                  <i className="fas fa-language fa-3x text-primary"></i>
                </div>
                <h4>Language Requirements</h4>
                <ul className="list-unstyled">
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>IELTS: 6.0
                    or TOEFL: 80
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>English
                    Placement Test
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Arabic
                    Language Course
                  </li>
                  <li>
                    <i className="fas fa-check text-primary me-2"></i>Language
                    Support Available
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process Section */}
      <section id="admission-process" className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">APPLICATION PROCESS</h6>
              <h2 className="display-5 fw-bold">
                How to <span className="text-primary">Apply</span>
              </h2>
              <p className="lead">
                Follow these simple steps to complete your application to PUA.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="process-card text-center">
                <div className="process-number">1</div>
                <h5>Submit Application</h5>
                <p>
                  Complete the online application form with all required
                  information and documents.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="process-card text-center">
                <div className="process-number">2</div>
                <h5>Document Review</h5>
                <p>
                  Our admissions team will review your application and verify
                  all submitted documents.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="process-card text-center">
                <div className="process-number">3</div>
                <h5>Interview/Test</h5>
                <p>
                  Attend an interview or take required placement tests as per
                  faculty requirements.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="process-card text-center">
                <div className="process-number">4</div>
                <h5>Acceptance</h5>
                <p>
                  Receive your acceptance letter and complete enrollment
                  procedures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">IMPORTANT DATES</h6>
              <h2 className="display-5 fw-bold">
                Academic <span className="text-primary">Calendar</span>
              </h2>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="date-card">
                <div className="row g-0">
                  <div className="col-md-3">
                    <div className="date-info text-center">
                      <h3 className="text">Fall 2025</h3>
                      <p className="mb-0">September</p>
                    </div>
                  </div>
                  <div className="col-md-9">
                    <div className="date-details">
                      <h5>Fall Semester</h5>
                      <ul className="list-unstyled">
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Application Deadline: July 15, 2025
                        </li>
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Orientation: August 25-30, 2025
                        </li>
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Classes Begin: September 2, 2025
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="date-card">
                <div className="row g-0">
                  <div className="col-md-3">
                    <div className="date-info text-center">
                      <h3 className="text">Spring 2025</h3>
                      <p className="mb-0">February</p>
                    </div>
                  </div>
                  <div className="col-md-9">
                    <div className="date-details">
                      <h5>Spring Semester</h5>
                      <ul className="list-unstyled">
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Application Deadline: December 15, 2024
                        </li>
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Orientation: January 20-25, 2025
                        </li>
                        <li>
                          <i className="fas fa-calendar text-primary me-2"></i>
                          Classes Begin: February 3, 2025
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
