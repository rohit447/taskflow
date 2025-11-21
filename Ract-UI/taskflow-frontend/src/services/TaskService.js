import axios from "axios";

const BASE_URL = "http://localhost:8080/api/tasks";

class TaskService {

  getAllTasks() {
    return axios.get(BASE_URL);
  }

  createTask(task) {
    return axios.post(BASE_URL, task);
  }

  updateTask(id, task) {
    return axios.put(`${BASE_URL}/${id}`, task);
  }

  deleteTask(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }
}

export default new TaskService();
