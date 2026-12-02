import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stats from './pages/Stats';
import { TaskProvider } from './context/Task.Context';
import Favorite from './pages/Favorite';
import Hide from './pages/Hide';

function App() {
  return (
    <TaskProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/hide" element={<Hide />} />
      </Routes>
    </TaskProvider>
  );
}

export default App;
