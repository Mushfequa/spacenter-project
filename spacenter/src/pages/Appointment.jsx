import React from "react";

function Appointment() {
  return (
    <div className="container-fluid py-5">
      <div className="container py-5">
        {/* Heading */}
        <div className="row mx-0 justify-content-center text-center">
          <div className="col-lg-6">
            <h6 className="d-inline-block bg-light text-primary text-uppercase py-1 px-2">
              Appointment
            </h6>
            <h1 className="mb-5">Make An Appointment</h1>
          </div>
        </div>

        {/* Form Section */}
        <div className="row justify-content-center bg-appointment mx-0">
          <div className="col-lg-6 py-5">
            <div
              className="p-5 my-5"
              style={{ background: "rgba(33, 30, 28, 0.7)" }}
            >
              <h1 className="text-white text-center mb-4">Make Appointment</h1>
              <form>
                {/* Name + Email */}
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

                {/* Date + Time */}
                <div className="form-row">
                  <div className="col-sm-6">
                    <div className="form-group">
                      <input
                        type="date"
                        className="form-control bg-transparent p-4"
                        placeholder="Select Date"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <input
                        type="time"
                        className="form-control bg-transparent p-4"
                        placeholder="Select Time"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Service + Submit */}
                <div className="form-row">
                  <div className="col-sm-6">
                    <div className="form-group">
                      <select
                        className="custom-select bg-transparent px-4"
                        style={{ height: "47px" }}
                      >
                        <option defaultValue>Select A Service</option>
                        <option value="1">Service 1</option>
                        <option value="2">Service 2</option>
                        <option value="3">Service 3</option>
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
    </div>
  );
}

export default Appointment;
