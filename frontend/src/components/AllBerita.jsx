import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const AllBerita = () => {
  const [berita, setBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Umum',
    image: null
  });
  const [submitting, setSubmitting] = useState(false);
  
  const navigate = useNavigate();
  const isAdmin = !!localStorage.getItem('token');

  useEffect(() => {
    fetchAllBerita();
  }, []);

  const fetchAllBerita = async () => {
    try {
      const response = await api.get('/news');
      const sorted = response.data.data.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
      setBerita(sorted);
    } catch (error) {
      console.error('Gagal memuat berita:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const data = new FormData();
    data.append('title', formData.title);
    data.append('content', formData.content);
    data.append('category', formData.category);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      const token = localStorage.getItem('token');
      await api.post('/news', data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Berita berhasil ditambahkan!');
      setShowModal(false);
      setFormData({ title: '', content: '', category: 'Umum', image: null });
      fetchAllBerita(); 
    } catch (error) {
      alert('Gagal menambahkan berita: ' + (error.response?.data?.msg || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4">Memuat semua berita...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">SEMUA BERITA</h1>
          <div className="flex gap-4">
            {isAdmin && (
              <button
                onClick={() => setShowModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                + Tambah Berita
              </button>
            )}
            <button onClick={() => navigate(-1)} className="text-red-600 hover:text-red-800">
              ← Kembali
            </button>
          </div>
        </div>

        {berita.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada berita</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {berita.map((item) => (
              <Link key={item.id} to={`/berita/${item.id}`} className="block">
                <div className="border rounded-lg overflow-hidden hover:shadow-md h-full flex flex-col">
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
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">Tambah Berita Baru</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block font-semibold mb-2">Judul Berita</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Masukkan judul berita"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-2">Konten Berita</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  rows="6"
                  placeholder="Tulis konten berita..."
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-2">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="Umum">Umum</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Prestasi">Prestasi</option>
                  <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block font-semibold mb-2">Gambar (Opsional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {formData.image && (
                  <p className="text-sm text-gray-600 mt-2">
                    File dipilih: {formData.image.name}
                  </p>
                )}
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setFormData({ title: '', content: '', category: 'Umum', image: null });
                  }}
                  className="px-6 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
                  disabled={submitting}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:bg-red-300"
                  disabled={submitting}
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Berita'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllBerita;