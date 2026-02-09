import React from 'react';
import { Link } from 'react-router-dom';

const BeritaSection = ({ berita }) => {
  const beritaTerbaru = berita.slice(0, 6);
  const adaLebihDari6 = berita.length > 6;

  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">BERITA TERBARU</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {beritaTerbaru.map((item) => (
            <Link key={item.id} to={`/berita/${item.id}`} className="block">
              <div className="border rounded-lg overflow-hidden hover:shadow-md h-full flex flex-col transition delay-150 duration-300 ease-in-out">
                {item.image_url ? (
                  <div className="flex justify-center bg-gray-100 p-4">
                    <img
                      src={`http://localhost:5000/uploads/${item.image_url}`}
                      alt={item.title}
                      className="max-h-48 object-contain"
                      onError={(e) => {
                        e.target.parentElement.innerHTML = '<div class="text-gray-500 italic">Gambar tidak tersedia</div>';
                      }}
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-500">
                    Tidak ada gambar
                  </div>
                )}
                
                <div className="p-4 flex flex-col justify-between">
                  <p className="font-semibold text-gray-800 line-clamp-2 mb-2">
                    {item.title}
                  </p>
                  <div className="text-right mt-2">
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {adaLebihDari6 && (
          <div className="text-center mt-8">
            <Link
              to="/berita"
              className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition delay-150 duration-300 ease-in-out"
            >
              Berita Lainnya
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default BeritaSection;