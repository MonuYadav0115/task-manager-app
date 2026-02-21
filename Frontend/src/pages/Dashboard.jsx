import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  //  Protect Route
    useEffect(() =>{
        if(!token){
            navigate("/");
        } else{
            fetchProfile();
            fetchTasks();
        }
    },[])
    useEffect(()=>{
        if(token){
            fetchTasks()
        }
    },[search]);


  //  Fetch Tasks
     const fetchTasks = async () => {
        try {
            const res = await axios.get(
            `http://localhost:5000/api/tasks?search=${search}`,
        {
        headers: { Authorization: token }
        }
    );
        setTasks(res.data);
        } catch (err) {
        console.log(err);
        }
    };


  //  Create Task

    const handleAddTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
        alert("Task title is required");
        return;
    }

    try {
        await axios.post(
            "http://localhost:5000/api/tasks",
            { title },
       {
        headers: {
          Authorization: token
        }
      }
    );

    setTitle("");
    fetchTasks();
  } catch (err) {
    console.log(err);
  }
};


  //  Delete Task
    const handleDelete = async (id) => {
        await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
      {
        headers: {
          Authorization: token
        }
      }
    );
    fetchTasks();
  };

  //  Logout

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

  //   Add Profile 

    const fetchProfile = async () => {

        try {
            const res = await axios.get(
            "http://localhost:5000/api/auth/profile",
        {
        headers: {
          Authorization: token
        }
      }
    );
        setUser(res.data);
        } catch (err) {
        console.log(err);
        }
    };

    

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black p-6">
    <div className="max-w-4xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white tracking-wide">
          Task Dashboard
        </h2>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition duration-300 shadow-lg">
          Logout
        </button>
      </div>

      {/* Profile Section */}
      {user && (
        <div className="mb-6 p-4 rounded-xl border bg-blue-500/30 border-blue-500/50">
          <p className="text-white text-lg font-semibold">
            {user.name}
          </p>
          <p className="text-gray-300 text-sm">
            {user.email}
          </p>
        </div>
      )}

      {/* Glass Card */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        />

        {/* Add Task */}
        <form onSubmit={handleAddTask} className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Add new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />

          <button
            type="submit"
            className="bg-indigo-500 text-white px-6 rounded-xl hover:bg-indigo-600 transition duration-300 shadow-lg"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <p className="text-gray-400 text-center">
              Nothing any task here
            </p>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className="flex justify-between items-center bg-white/20 border border-white/20 p-4 rounded-2xl hover:bg-white/30 transition duration-300"
              >
                <span className="text-white font-medium">
                  {task.title}
                </span>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition duration-300"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  </div>
);
}
export default Dashboard;