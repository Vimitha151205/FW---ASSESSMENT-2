import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <h2>About Us</h2>
      <p>This is the About Page content.</p>
      <Link to="/contact">
        <button>Next → Contact Page</button>
      </Link>
    </div>
  );
}

export default About;
