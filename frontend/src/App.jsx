import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import Jurusan from "./components/Jurusan";
import VisiMisi from "./components/VisiMisi";
import BeritaSection from "./components/BeritaSection";
import BeritaDetail from "./components/BeritaDetail";
import AllBerita from "./components/AllBerita";
import Footer from './components/Footer';
import api from './services/api';

function App() {
  const [berita, setBerita] = useState([]);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const response = await api.get('/news');
        const sorted = response.data.data.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setBerita(sorted);
      } catch (error) {
        console.error('Gagal memuat berita:', error);
      }
    };
    fetchBerita();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <AboutUs />
            <VisiMisi />
            <Jurusan />
            <BeritaSection berita={berita} />
            <Footer/>
          </>
        } />
        
        <Route path="/berita/:id" element={
          <>
            <Navbar />
            <BeritaDetail />
            <Footer/>
          </>
        } />
        
        <Route path="/berita" element={
          <>
            <Navbar />
            <AllBerita />
            <Footer/>
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;