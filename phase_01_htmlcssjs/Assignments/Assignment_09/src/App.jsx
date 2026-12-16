import { useState } from "react";
import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/todos";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "Click Load Tasks to start." });
  const [loading, setLoading] = useState(false);

  // GET
  async function loadTasks() {
    setLoading(true);
    try {
      const res = await axios.get(API, { params: { _limit: 8 } });
      setTasks(res.data);
      setMsg({ type: "ok", text: `GET: loaded ${res.data.length} tasks (status ${res.status})` });
    } catch (err) {
      setMsg({ type: "bad", text: "GET failed: " + err.message });
    } finally {
      setLoading(false);
    }
  }

  // POST
  async function addTask(e) {
    e.preventDefault();
    if (!newTitle.trim()) return setMsg({ type: "bad", text: "Task title cannot be empty." });
    try {
      const res = await axios.post(API, { title: newTitle.trim(), completed: false, userId: 1 });
      // the fake API always returns id 201, so make it unique locally
      setTasks([{ ...res.data, id: Date.now() }, ...tasks]);
      setNewTitle("");
      setMsg({ type: "ok", text: `POST: task added (status ${res.status})` });
    } catch (err) {
      setMsg({ type: "bad", text: "POST failed: " + err.message });
    }
  }

  // PUT - toggle completed (the fake API only knows ids 1-200)
  async function toggleTask(task) {
    const updated = { ...task, completed: !task.completed };
    try {
      const res = task.id <= 200 ? await axios.put(`${API}/${task.id}`, updated) : { status: "local" };
      setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
      setMsg({ type: "ok", text: `PUT: task ${task.id} updated (status ${res.status})` });
    } catch (err) {
      setMsg({ type: "bad", text: "PUT failed: " + err.message });
    }
  }

  // DELETE
  async function deleteTask(id) {
    try {
      const res = id <= 200 ? await axios.delete(`${API}/${id}`) : { status: "local" };
      setTasks(tasks.filter(t => t.id !== id));
      setMsg({ type: "ok", text: `DELETE: task ${id} removed (status ${res.status})` });
    } catch (err) {
      setMsg({ type: "bad", text: "DELETE failed: " + err.message });
    }
  }

  return (
    <div className="box">
      <h1>Task Manager (Axios)</h1>
      <button onClick={loadTasks} disabled={loading}>{loading ? "Loading..." : "Load Tasks"}</button>

      <form onSubmit={addTask}>
        <label>New Task</label>
        <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Finish BEE assignment" />
        <button type="submit">Add Task</button>
      </form>

      <p className={msg.type}>{msg.text}</p>

      {tasks.map(task => (
        <div className="card" key={task.id}>
          <div>
            <h3 style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</h3>
            <p>ID: {task.id} | {task.completed ? "Completed" : "Pending"}</p>
          </div>
          <div>
            <button className="small" onClick={() => toggleTask(task)}>Toggle</button>
            <button className="small grey" onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
