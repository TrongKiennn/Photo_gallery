import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import PhotoList from './pages/photoList';
import Loader from './components/Loader';
import { Navigate, Route, Routes } from 'react-router-dom';
import PhotoDetail from './pages/photoDetail';


function App() {

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/photos" />} />
      <Route path="/photos" element={<PhotoList/>} />
      <Route path="/photo/:id" element={<PhotoDetail/>} />
    </Routes>
  );
}

export default App
