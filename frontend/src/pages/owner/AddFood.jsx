import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../../utils/config';
import { UploadCloud } from 'lucide-react';

const CATEGORIES = [
  "Pizza", "Burger", "Biryani", "Chinese", "North Indian", 
  "South Indian", "Fast Food", "Dessert", "Beverages", 
  "Sandwich", "Pasta", "Salad", "other"
];

const AddFood = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Pizza',
    foodType: 'veg',
    price: ''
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
      setError("Item image is required");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('category', formData.category);
    data.append('foodType', formData.foodType);
    data.append('price', formData.price);
    data.append('image', image);

    try {
      const res = await fetch(`${serverUrl}/api/item/add-item`, {
        method: 'POST',
        credentials: 'include',
        body: data
      });
      
      const result = await res.json();
      
      if (!res.ok) throw new Error(result.message || "Failed to add food item");
      
      navigate('/home/manage-food'); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 font-sans">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black tracking-tight mb-2">Add New Menu Item</h1>
        <p className="text-gray-500">Create a new food listing for your store menu.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Image Upload Area */}
        <div>
          <label className="block text-sm font-semibold text-black mb-3">Item Photo</label>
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

        {/* Text/Select Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-black mb-2">Item Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="e.g. Classic Margherita Pizza"
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-black mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black outline-none transition-all appearance-none cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
             <label className="block text-sm font-semibold text-black mb-2">Dietary Type</label>
             <select
               name="foodType"
               value={formData.foodType}
               onChange={handleInputChange}
               className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black outline-none transition-all appearance-none cursor-pointer"
             >
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
             </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-black mb-2">Price (USD)</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              required
              value={formData.price}
              onChange={handleInputChange}
              className="w-full bg-[#f3f3f3] text-black px-4 py-3 rounded-lg text-base border-transparent focus:border-black focus:ring-0 outline-none transition-all"
              placeholder="e.g. 12.99"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end gap-4">
          <button type="button" onClick={() => navigate('/home/manage-food')} className="px-6 py-3 rounded-lg text-black font-medium hover:bg-gray-100 transition">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="px-8 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition disabled:opacity-70">
            {loading ? 'Adding...' : 'Add Item'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddFood;
