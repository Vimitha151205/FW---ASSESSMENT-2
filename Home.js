import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Welcome to the Landing Page</h2>
      <p>This is the Home Page content.</p>
      <Link to="/about">
        <button>Next → About Page</button>
      </Link>
    </div>
  );
}

export default Home;
