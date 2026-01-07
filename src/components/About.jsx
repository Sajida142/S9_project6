import { useLocation } from "react-router-dom";

function About() {
  const location = useLocation();

  return (
    <div className="page">
      <h1>About Page</h1>
      <p>I belong to {location.state?.course}</p>
    </div>
  );
}

export default About;
