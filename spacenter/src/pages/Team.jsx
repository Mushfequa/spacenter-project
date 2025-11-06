import React from "react";

function Team() {
  return (
    <div className="container-fluid py-5">
      <div className="container pt-5">
        <div className="row justify-content-center text-center">
          <div className="col-lg-6">
            <h6 className="d-inline-block bg-light text-primary text-uppercase py-1 px-2">
              Spa Specialist
            </h6>
            <h1 className="mb-5">Spa & Beauty Specialist</h1>
          </div>
        </div>
        <div className="row">
          {[
            { name: "Olivia Mia", img: "img/team-1.jpg" },
            { name: "Cory Brown", img: "img/team-2.jpg" },
            { name: "Elizabeth Ross", img: "img/team-3.jpg" },
            { name: "Kelly Walke", img: "img/team-4.jpg" },
          ].map((member, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="team position-relative overflow-hidden mb-5">
                <img className="img-fluid" src={member.img} alt={member.name} />
                <div className="position-relative text-center">
                  <div className="team-text bg-primary text-white">
                    <h5 className="text-white text-uppercase">{member.name}</h5>
                    <p className="m-0">Spa & Beauty Expert</p>
                  </div>
                  <div className="team-social bg-dark text-center">
                    <a
                      className="btn btn-outline-primary btn-square mr-2"
                      href="#"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a
                      className="btn btn-outline-primary btn-square mr-2"
                      href="#"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a
                      className="btn btn-outline-primary btn-square mr-2"
                      href="#"
                    >
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a className="btn btn-outline-primary btn-square" href="#">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Team;
