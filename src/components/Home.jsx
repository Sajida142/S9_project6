import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();

  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Course: {location.state?.course}</p>
    </div>
  );
}

export default Home;
