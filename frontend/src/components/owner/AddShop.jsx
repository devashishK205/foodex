import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';
import { UploadCloud } from 'lucide-react';

const Addshop = () => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    state: '',
    address: ''
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setError("Shop image is required");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('city', formData.city);
    data.append('state', formData.state);
    data.append('address', formData.address);
    data.append('image', image);

    try {
      const res = await fetch(`${serverUrl}/api/shop/create-edit`, {
        method: 'POST',
        credentials: 'include', // Ensures authentication token is sent
        body: data
      });
      
      const result = await res.json();
      
      if (!res.ok) throw new Error(result.message || "Failed to add shop");
      
      window.location.reload(); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 font-sans">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black tracking-tight mb-2">Create Your Shop</h1>
        <p className="text-gray-500">Fill in the details below to list your store on FooDeX.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Image Upload Area */}
        <div>
          <label className="block text-sm font-semibold text-black mb-3">Shop Image</label>
          <div className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors flex flex-col items-center justify-center h-48 overflow-hidden cursor-pointer">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center text-gray-500">
                <UploadCloud size={32} className="mb-2" />
                <span className="text-sm font-medium">Click or drag image to upload</span>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
        </div>

        {/* Text Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-black mb-2">Shop Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="e.g. Joe's Pizza"
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-black mb-2">City</label>
            <input
              type="text"
              name="city"
              required
              value={formData.city}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="e.g. New York"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-black mb-2">State</label>
            <input
              type="text"
              name="state"
              required
              value={formData.state}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="e.g. NY"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-black mb-2">Full Address</label>
            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="123 Main Street"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end gap-4">
          <button type="button" onClick={() => navigate('/home')} className="px-6 py-3 rounded-lg text-black font-medium hover:bg-gray-100 transition">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="px-8 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition disabled:opacity-70">
            {loading ? 'Creating...' : 'Create Shop'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default Addshop;
