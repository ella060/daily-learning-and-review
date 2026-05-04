import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Home from './pages/Home';
import News from './pages/News';
import Reading from './pages/Reading';
import Reflection from './pages/Reflection';
import TabBar from './components/TabBar';

function App() {
  const { state } = useApp();

  return (
    <div className={`min-h-screen ${state.isNightMode ? 'night-mode' : ''}`}>
      <div className="max-w-md mx-auto min-h-screen pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/reading" element={<Reading />} />
          <Route path="/reflection" element={<Reflection />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <TabBar />
      </div>
    </div>
  );
}

export default App;
