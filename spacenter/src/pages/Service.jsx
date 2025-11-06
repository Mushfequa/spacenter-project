import React, { useEffect, useState } from "react";

function Service() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data));
  }, []);

  return (
    <div className="container-fluid px-0 py-5 my-5">
      <div className="row mx-0 justify-content-center text-center">
        <div className="col-lg-6">
          <h6 className="d-inline-block bg-light text-primary text-uppercase py-1 px-2">
            Our Service
          </h6>
          <h1>Spa & Beauty Services</h1>
        </div>
      </div>

      {/* Services Carousel */}
      <div className="owl-carousel service-carousel">
        {services.length > 0
          ? services.map((service, index) => (
              <div className="service-item position-relative" key={index}>
                <img className="img-fluid" src={service.img} alt={service.name} />
                <div className="service-text text-center">
                  <h4 className="text-white font-weight-medium px-3">{service.name}</h4>
                  <p className="text-white px-3 mb-3">{service.description}</p>
                  <div className="w-100 bg-white text-center p-4">
                    <a className="btn btn-primary" href="#">
                      Make Order
                    </a>
                  </div>
                </div>
              </div>
            ))
          : null}
      </div>

      {/* Appointment Form */}
      <div className="row justify-content-center bg-appointment mx-0">
        <div className="col-lg-6 py-5">
          <div
            className="p-5 my-5"
            style={{ background: "rgba(33, 30, 28, 0.7)" }}
          >
            <h1 className="text-white text-center mb-4">Make Appointment</h1>
            <form>
              <div className="form-row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control bg-transparent p-4"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-group">
                    <input
                      type="email"
                      className="form-control bg-transparent p-4"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control bg-transparent p-4"
                      placeholder="Select Date"
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control bg-transparent p-4"
                      placeholder="Select Time"
                    />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <select
                      className="custom-select bg-transparent px-4"
                      style={{ height: "47px" }}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select A Service
                      </option>
                      {services.map((service, idx) => (
                        <option key={idx} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-sm-6">
                  <button
                    className="btn btn-primary btn-block"
                    type="submit"
                    style={{ height: "47px" }}
                  >
                    Make Appointment
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
