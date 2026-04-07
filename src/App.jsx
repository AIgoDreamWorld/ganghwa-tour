import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Healing from './pages/Healing';
import Gourmet from './pages/Gourmet';
import Map from './pages/Map';

// Placeholder for MyPage
const MyPage = () => (
  <div className="bg-background text-on-surface min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <h1 className="serif text-3xl font-bold text-primary mb-4">내 강화 여행</h1>
    <p className="text-on-surface-variant mb-8">준비 중인 기능입니다. 곧 만나보실 수 있습니다.</p>
    <button onClick={() => window.history.back()} className="px-6 py-2 bg-primary text-background font-bold rounded-sm">뒤로가기</button>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />
        <Route path="/healing" element={<Healing />} />
        <Route path="/gourmet" element={<Gourmet />} />
        <Route path="/map" element={<Map />} />
        <Route path="/mypage" element={<MyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
