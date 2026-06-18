import { useEffect, useState } from "react";
import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const tasksCollection = collection(db, "tasks");

  const loadTasks = async () => {
    const data = await getDocs(tasksCollection);

    const formattedTasks = data.docs.map((item) => ({
      id: item.id,
      ...item.data()
    }));

    setTasks(formattedTasks);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (newTask.trim() === "") return;

    await addDoc(tasksCollection, {
      text: newTask
    });

    setNewTask("");

    loadTasks();
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));

    loadTasks();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Lista de Tareas</h1>

      <input
        type="text"
        placeholder="Nueva tarea"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button onClick={addTask}>
        Agregar
      </button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.text}

            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "10px" }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
