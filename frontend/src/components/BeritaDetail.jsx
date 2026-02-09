import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const BeritaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options).toUpperCase();
  };

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const response = await api.get(`/news/${id}`);
        setBerita(response.data.data);
      } catch (err) {
        setError('Berita tidak ditemukan');
        console.error(err);
        setTimeout(() => navigate('/'), 2000);
      } finally {
        setLoading(false);
      }
    };

    fetchBerita();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="px-20 py-5 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4">Memuat berita...</p>
        </div>
      </div>
    );
  }

  if (error || !berita) {
    return (
      <div className="px-20 py-5 min-h-screen flex items-center justify-center">
        <div className="text-center p-6 bg-red-50 rounded-lg">
          <p className="text-red-600">{error || 'Berita tidak tersedia'}</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-20 py-5 bg-white min-h-screen">
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 text-red-600 hover:text-red-800 font-medium"
      >
        ← Kembali
      </button>
      
      <div className="max-w-4xl mx-auto">
        {berita.image_url && (
          <div className="flex justify-center mb-6">
            <img
              src={`http://localhost:5000/uploads/${berita.image_url}`}
              alt={berita.title}
              className="max-w-full h-auto rounded-lg shadow-md"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
        
        <div className="text-center mb-4">
          <span className="text-sm bg-red-600 text-white px-3 py-1 rounded">
            {berita.category}
          </span>
          <h1 className="text-3xl font-bold mt-4 mb-2">{berita.title}</h1>
          <p className="text-sm text-gray-500">{formatDate(berita.created_at)}</p>
        </div>
        
        <div className="prose prose-lg max-w-none text-justify">
          <p>{berita.content}</p>
        </div>
      </div>
    </div>
  );
};

export default BeritaDetail;