import Navbar from "../components/Navbar";

function AddTask() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Add New Task</h2>
        <form>
          <input
            className="form-control mb-2"
            placeholder="Task Title"
          />
          <textarea
            className="form-control mb-2"
            placeholder="Description"
          />
          <button className="btn btn-primary">Save Task</button>
        </form>
      </div>
    </>
  );
}

export default AddTask;
