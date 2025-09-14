// src/components/Contact.js
import React, { useState } from "react";
import emailjs from "emailjs-com";
import "../App.css";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Validation function
  const validate = () => {
    let tempErrors = {};
    const nameRegex = /^[A-Za-z ]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    } else if (!nameRegex.test(formData.name)) {
      tempErrors.name = "Name must be at least 3 characters and only alphabets";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      tempErrors.message = "Message must be at least 10 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Send Email function
  const sendEmail = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Log form data for debugging
    console.log("Sending form data:", formData);

    emailjs.send(
      "service_q31xv4c",    // Your Service ID
      "template_kizoztq",   // Your Template ID
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "OvYomrk11rHptsLL4"  // Your Public Key
    )
    .then(() => {
      setSuccessMsg("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    })
    .catch((error) => {
      console.error("Failed to send:", error);
      setSuccessMsg("Failed to send. Try again later.");
    });
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p className="contact-sub">
        Open to freelance, collaboration, or full-time roles.
      </p>
      <div className="contact-layout">
        {/* Contact Info */}
        <div className="contact-info">
          <p><FaEnvelope /> rvandana1.career@gmail.com</p>
          <p><FaPhone /> +91 8179507221</p>
          <p><FaLinkedin /> 
            <a href="https://www.linkedin.com/in/" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/
            </a>
          </p>
          <p><FaGithub /> 
            <a href="https://github.com/Rajakavandana" target="_blank" rel="noopener noreferrer">
              github.com/Rajakavandana
            </a>
          </p>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={sendEmail}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <textarea
            rows="4"
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
          {errors.message && <span className="error">{errors.message}</span>}

          <button type="submit">SUBMIT</button>
          {successMsg && <p className="success">{successMsg}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
