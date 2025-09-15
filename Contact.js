import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div>
      <h2>Contact Us</h2>
      <p>This is the Contact Page content.</p>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default Contact;
