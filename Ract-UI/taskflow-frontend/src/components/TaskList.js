import React, { useEffect, useState } from "react";
import TaskService from "../services/TaskService";
import AddTask from "./AddTask";

function TaskList() {

  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    TaskService.getAllTasks().then(res => {
      setTasks(res.data);
    });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = (id) => {
    TaskService.deleteTask(id).then(() => {
      fetchTasks();
    });
  };

  return (
    <div style={{ width: "80%", margin: "0 auto" }}>
      <h2>TaskFlow - Task Management</h2>

      <AddTask refresh={fetchTasks} />

      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.priority}</td>
              <td>{t.status}</td>
              <td>
                <button onClick={() => deleteTask(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default TaskList;
