import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login, { Signup } from './Login';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/home"
          element={<p style={{ padding: 24 }}>로그인 후 메인 화면 (여기에 앱 내용을 붙이면 됩니다)</p>}
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;
