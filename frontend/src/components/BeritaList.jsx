// src/components/BeritaList.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BeritaList = ({ berita }) => {
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options).toUpperCase();
  };

  return (
    <div id="Berita" className="px-20 py-10 bg-white">
      <h2 className="text-3xl font-bold text-center mb-8">BERITA TERBARU</h2>
      
      {berita.length === 0 ? (
        <p className="text-center text-gray-500">Belum ada berita</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {berita.map((item) => (
            <Link key={item.id} to={`/berita/${item.id}`} className="block">
              <div className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full">
                {item.image_url && (
                  <img
                    src={`http://localhost:5000/uploads/${item.image_url}`}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-800 line-clamp-2">{item.title}</h3>
                    <span className="text-xs bg-red-600 text-white px-2 py-1 rounded whitespace-nowrap">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{formatDate(item.created_at)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default BeritaList;