import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>My Tasks</h2>
        <ul className="list-group">
          <li className="list-group-item">Study React</li>
          <li className="list-group-item">Complete Assignment</li>
        </ul>
      </div>
    </>
  );
}

export default Dashboard;
