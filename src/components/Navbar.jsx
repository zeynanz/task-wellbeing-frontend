import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          Well Being Website
        </Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/dashboard">
            Dashboard
          </Link>
          <Link className="btn btn-outline-light me-2" to="/add-task">
            Add Task
          </Link>
          <button className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
