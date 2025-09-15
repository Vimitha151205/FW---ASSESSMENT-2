import React, { useState } from "react";

function LandingPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <h1>Welcome to My Landing Page 🚀</h1>
      <p>This page uses React Router, State, and Navigation.</p>
      <button onClick={() => setCount(count + 1)}>
        You clicked {count} times
      </button>
    </div>
  );
}

export default LandingPage;
