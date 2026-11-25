import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';
import type { Task } from './interfaces/types/Task';

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title: string, priority: string) => {
    setTasks([...tasks, { id: Date.now(), title, completed: false, priority }]);
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task: Task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task: Task) => task.id !== id));
  };

  const updateTask = (id: number | string, newTitle: string, newPriority: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle, priority: newPriority }
          : task
      )
    );
  };


  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              tasks={tasks}
              addTask={addTask}
              toggleTask={toggleTask}
              removeTask={removeTask}
              updateTask={updateTask}
            />
          }
        />
        <Route path="/stats" element={<Stats tasks={tasks} />} />
      </Routes>
    </>
  );
}

export default App;
