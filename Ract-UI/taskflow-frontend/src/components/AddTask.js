import React, { useState } from "react";
import TaskService from "../services/TaskService";

function AddTask({ refresh }) {

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Low",
    status: "Pending"
  });

  const onChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    TaskService.createTask(task).then(() => {
      refresh();
      setTask({
        title: "",
        description: "",
        priority: "Low",
        status: "Pending"
      });
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={task.title}
        onChange={onChange}
        required
      />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={onChange}
        required
      />

      <select name="priority" value={task.priority} onChange={onChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select name="status" value={task.status} onChange={onChange}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;
