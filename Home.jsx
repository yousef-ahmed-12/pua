export default function Home() {
  return (
    <>
      <section id="home" className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h6 className="text-primary mb-3">Welcome to Pharos University</h6>
                <h1 className="display-4 fw-bold mb-4">
                  Best Place To Academic Learn <span className="text-primary">PUA!</span>
                </h1>
                <p className="lead mb-4">
                  Discover the best educational experience with our comprehensive courses and expert instructors.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image text-center">
                <img src="/puaimg/banner-right-image.png" alt="Education" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="news" className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">PUA NEWS</h6>
              <h2 className="display-5 fw-bold">
                Latest <span className="text-primary">News</span>
              </h2>
            </div>
          </div>

          <div className="row g-4">
            {[
              {
                img: "/puaimg/Applied-Health-Sciences-Job-Fair-fea.jpg",
                title: "Applied Health Sciences Job Fair",
                text: "For your school or university websites.",
              },
              {
                img: "/puaimg/New-Project-2.png",
                title: "English Programme",
                text: "Second round of its specialized English program for PUA staff.",
              },
              {
                img: "/puaimg/New-Project-3.png",
                title: "Partnership Agreement",
                text: "Partnership Agreement with Instituto Cervantes.",
              },
              {
                img: "/puaimg/New-Project-4.png",
                title: "Be Ready Initiative",
                text: 'An invitation to Register for "Be Ready" Initiative for Future Skills.',
              },
              {
                img: "/puaimg/New-Project-5.png",
                title: "Academic Staff Vacancies",
                text: "Academic Staff Vacancies: Faculty of Mass Communication.",
              },
              {
                img: "/puaimg/New-Project-12.png",
                title: "English Language Centre",
                text: "English Language Centre's internship.",
              },
            ].map((news, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="news-card text-center p-4">
                  <div className="news-icon mb-3">
                    <img src={news.img} alt={news.title} className="img-fluid" />
                  </div>
                  <h4>{news.title}</h4>
                  <p>{news.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h6 className="text-primary">Our Services</h6>
              <h2 className="display-5 fw-bold">
                Provided <span className="text-primary">Services</span>
              </h2>
            </div>
          </div>

          <div className="row g-4">
            {[
              {
                img: "/puaimg/service-icon-01.png",
                title: "CELTA",
                text: "One of the most widely obtained qualifications awarded by Cambridge English Language Assessment.",
              },
              {
                img: "/puaimg/service-icon-02.png",
                title: "TAFL courses",
                text: "TAFL Online courses to teach the Arabic language to non-native speakers from all over the world.",
              },
              {
                img: "/puaimg/service-icon-03.png",
                title: "Ready Target",
                text: "PUA Entrepreneurship Club fosters innovation and entrepreneurship among students.",
              },
              {
                img: "/puaimg/service-icon-04.png",
                title: "Mobility Mentions",
                text: "Such as transport, workforce, or digital movement—are referenced in media or discussions.",
              },
            ].map((service, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div className="service-card text-center p-4">
                  <div className="service-icon mb-3">
                    <img src={service.img} alt={service.title} className="img-fluid" />
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center mb-5">
              <h2 className="display-5 fw-bold">
                Pharos University <span className="text-primary">International Partners</span>
              </h2>
              <p className="lead">
                Discover our comprehensive academic programs and latest university initiatives
              </p>
            </div>
          </div>

          <div className="row g-4">
            {[
              {
                img: "/puaimg/1fMoIsvMupxqyanmXjcUlLKQLbmiB3y5.jpg",
                title: "JAMK.fi Program",
                text: "International applied sciences track in collaboration with JAMK (jamk.fi).",
              },
              {
                img: "/puaimg/TUD_11.png",
                title: "TU Dublin Partnership",
                text: "Enhancing Academic Partnership with TU Dublin for international collaboration.",
              },
              {
                img: "/puaimg/TUD_12.png",
                title: "Universidad de Málaga",
                text: "Exchange and joint academic activities with Universidad de Málaga.",
              },
              {
                img: "/puaimg/niagaracollege-4.png",
                title: "Niagara College Canada",
                text: "Pathways and cooperation programs with Niagara College, Canada.",
              },
            ].map((course, i) => (
              <div key={i} className="col-lg-6">
                <div className="course-card">
                  <div className="row g-0">
                    <div className="col-md-4">
                      <img src={course.img} alt={course.title} className="img-fluid rounded-start h-100" />
                    </div>
                    <div className="col-md-8">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h5 className="card-title">{course.title}</h5>
                        </div>
                        <p className="card-text">{course.text}</p>
                        <div className="d-flex justify-content-center">
                          <a href="#contact" className="btn btn-outline-primary btn-sm mt-3">
                            Learn More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-4 bg-light" style={{ minHeight: "100vh" }}>
        <div className="container d-flex justify-content-center align-items-center">
          <div className="row w-100 justify-content-center">
            <div className="col-lg-8">
              <div className="contact-map mb-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3412.5366700416193!2d29.960291971163954!3d31.205857776495094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c4a354dcec61%3A0x6aa3847bf78e707d!2z2KzYp9mF2LnYqSDZgdin2LHZiNizINio2KfZhNil2LPZg9mG2K_YsdmK2Kk!5e0!3m2!1sar!2seg!4v1755113452778!5m2!1sar!2seg"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: "15px" }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Pharos University Location"
                ></iframe>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <div className="contact-info text-center p-3">
                    <div className="contact-icon mb-2">
                      <i className="fas fa-phone fa-2x text-primary"></i>
                    </div>
                    <h5>Phone</h5>
                    <p className="mb-0">010-020-0340</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="contact-info text-center p-3">
                    <div className="contact-icon mb-2">
                      <i className="fas fa-mobile-alt fa-2x text-primary"></i>
                    </div>
                    <h5>Mobile</h5>
                    <p className="mb-0">090-080-0760</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
