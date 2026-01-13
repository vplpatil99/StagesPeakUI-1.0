import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, updateProduct } from '../services/ProductService';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [Product, setProduct] = useState({
    partName: '',
    partNumber: '',
    category: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to fetch spare part data.');
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProduct(id, Product);
      navigate('/'); // Redirect to the spare parts list after successful update
    } catch (err) {
      setError('Failed to update spare part.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-indigo-50">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Edit Spare Part</h2>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-indigo-700">Part Name</label>
          <input
            type="text"
            name="partName"
            value={Product.partName}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-indigo-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-indigo-700">Part Number</label>
          <input
            type="text"
            name="partNumber"
            value={Product.partNumber}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-indigo-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-indigo-700">Category</label>
          <input
            type="text"
            name="category"
            value={Product.category}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-indigo-300 rounded-md"
          />
        </div>
        <button
          type="submit"
          className="mt-4 inline-block bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-500 transition"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
