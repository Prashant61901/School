import React, { useState } from "react";
import { FiUserCheck, FiMonitor, FiBookOpen, FiLayers } from "react-icons/fi";

import "./AdmissionForm.css";

export default function AdmissionForm() {

    const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;
const nextToNextYear = currentYear + 2;
// Store dynamic years in array
const academicOptions = [
    `${currentYear}-${nextYear}`,
    `${nextYear}-${nextToNextYear}`
  ];
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    role: "",
    dob: "",
    year: "",
    grade: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "India"
  });

  const [errors, setErrors] = useState({});

  // VALIDATION
  const validate = () => {
    let temp = {};

    if (!form.firstName.trim()) temp.firstName = "First name is required";
    if (!form.lastName.trim()) temp.lastName = "Last name is required";
    if (!form.role) temp.role = "Please select a role";
    if (!form.dob) temp.dob = "Date of birth required";
    if (!form.year) temp.year = "Select academic year";
    if (!form.grade) temp.grade = "Select grade";

    if (!form.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/))
      temp.email = "Invalid email";

    if (!form.phone.match(/^[0-9]{10}$/))
      temp.phone = "Phone must be 10 digits";

    if (!form.address.trim()) temp.address = "Address required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // HANDLE CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // WhatsApp message
    const message = `
Admission Form Request:
Name: ${form.firstName} ${form.lastName}
Role: ${form.role}
DOB: ${form.dob}
Year: ${form.year}
Grade: ${form.grade}
Email: ${form.email}
Phone: ${form.phone}
Address: ${form.address}, ${form.city}, ${form.state} - ${form.zip}
Country: ${form.country}
`;

    const whatsappUrl =
      "https://api.whatsapp.com/send?phone=918275116547&text=" +
      encodeURIComponent(message);

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="admission-section">

      <h1 className="title">Apply For Admission</h1>
      <p className="subtitle">
        Welcome to Nutan English Medium School — Jr.KG to 10th.
      </p>

      <div className="admission-container">

        {/* LEFT ICON INFO */}
        <div className="admission-left">

<div className="feature">
  <FiUserCheck className="feature-icon" />
  <div>
    <h4>Qualified Educators</h4>
    <p>Our teachers inspire academic excellence and moral values.</p>
  </div>
</div>

<div className="feature">
  <FiMonitor className="feature-icon" />
  <div>
    <h4>Modern Classrooms</h4>
    <p>Smart and interactive classrooms for enhanced learning.</p>
  </div>
</div>

<div className="feature">
  <FiBookOpen className="feature-icon" />
  <div>
    <h4>Play-Based Learning</h4>
    <p>Fun, activity-based learning for early development.</p>
  </div>
</div>

<div className="feature">
  <FiLayers className="feature-icon" />
  <div>
    <h4>Thematic Activities</h4>
    <p>Engaging themes to boost creativity & curiosity.</p>
  </div>
</div>

</div>


        {/* RIGHT FORM */}
        <form className="admission-form" onSubmit={handleSubmit}>

          <div className="two-col">
            <div>
              <label>Parent First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange}/>
              <small>{errors.firstName}</small>
            </div>

            <div>
              <label>Parent Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange}/>
              <small>{errors.lastName}</small>
            </div>
          </div>

          <div className="one-col">
            <label>I am *</label>
            <div className="roles">
              <label><input type="radio" name="role" value="Father" onChange={handleChange}/> Father</label>
              <label><input type="radio" name="role" value="Mother" onChange={handleChange}/> Mother</label>
              <label><input type="radio" name="role" value="Guardian" onChange={handleChange}/> Guardian</label>
            </div>
            <small>{errors.role}</small>
          </div>
           <br></br>
          <div className="two-col">
            <div>
              <label>DOB *</label>
              <input type="date" name="dob" value={form.dob} onChange={handleChange}/>
              <small>{errors.dob}</small>
            </div>

            <div>
    <label>Academic Year *</label>

    <select name="year" value={form.year} onChange={handleChange}>
      <option value="">Select</option>

      {academicOptions.map((year, index) => (
        <option key={index} value={year}>
          {year}
        </option>
      ))}
    </select>

    <small>{errors.year}</small>
  </div>
          </div>

          <div className="two-col">
            <div>
              <label>Grade *</label>
              <select name="grade" value={form.grade} onChange={handleChange}>
                <option value="">Select</option>
                <option>Nursery</option>
                <option>Jr KG</option>
                <option>Sr KG</option>
                <option>1st – 10th</option>
              </select>
              <small>{errors.grade}</small>
            </div>
          </div>

          <div className="two-col">
            <div>
              <label>Email *</label>
              <input name="email" value={form.email} onChange={handleChange}/>
              <small>{errors.email}</small>
            </div>

            <div>
              <label>Phone No. *</label>
              <input name="phone" value={form.phone} onChange={handleChange}/>
              <small>{errors.phone}</small>
            </div>
          </div>

          <div className="one-col">
            <label>Address *</label>
            <input name="address" value={form.address} onChange={handleChange}/>
            <small>{errors.address}</small>
          </div>

          <div className="three-col">
            <div>
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange}/>
            </div>

            <div>
              <label>State</label>
              <input name="state" value={form.state} onChange={handleChange}/>
            </div>

            <div>
              <label>ZIP</label>
              <input name="zip" value={form.zip} onChange={handleChange}/>
            </div>
          </div>

          <button className="submit-btn">Submit Form</button>
        </form>
      </div>

    </section>
  );
}
