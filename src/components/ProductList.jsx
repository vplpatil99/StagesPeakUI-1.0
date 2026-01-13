import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../services/ProductService';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();  
  }, []);

  const fetchProducts = async () => {
    const response = await getProducts();
    setProducts(response.data);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts(); // Refresh the list after deletion
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-indigo-50">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Spare Parts</h2>
      <Link to="/create" className="mb-4 inline-block bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-500 transition">
        Create New Spare Part
      </Link>
      
      <table className="min-w-full bg-white border border-indigo-200">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="py-2 px-4 border-b">ID</th>
            <th className="py-2 px-4 border-b">Part Name</th>
            <th className="py-2 px-4 border-b">Part Number</th>
            <th className="py-2 px-4 border-b">Category</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-100">
              <td className="py-2 px-4 border-b">{product.id}</td>
              <td className="py-2 px-4 border-b">{product.partName}</td>
              <td className="py-2 px-4 border-b">{product.partNumber}</td>
              <td className="py-2 px-4 border-b">{product.category}</td>
              <td className="py-2 px-4 border-b">
                <div className="flex space-x-2">
                  <Link to={`/edit/${product.id}`} className="text-indigo-600 hover:text-indigo-500 transition">
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(product.id)} 
                    className="text-red-600 hover:text-red-500 transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
