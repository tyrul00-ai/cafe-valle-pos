import { Routes, Route } from 'react-router-dom';
import POS from './pages/POS';
import KDS from './pages/KDS';
import AdminConfig from './pages/AdminConfig';

function App() {
  return (
    <div className="w-screen h-screen bg-base text-accent overflow-hidden font-sans">
      <Routes>
        <Route path="/" element={<POS />} />
        <Route path="/kds" element={<KDS />} />
        <Route path="/admin" element={<AdminConfig />} />
      </Routes>
    </div>
  );
}

export default App;
