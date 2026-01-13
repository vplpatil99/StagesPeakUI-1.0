import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct } from '../services/ProductService';
import DepartmentSelect from './DepartmentSelect';

const CreateProduct = () => {
  const navigate = useNavigate();
  const [Product, setProduct] = useState({
    partName: '',
    partNumber: '',
    category: '',
  });
  const [error, setError] = useState('');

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
      await createProduct(Product); // Send POST request to create a new spare part
      navigate('/Product'); // Redirect to spare parts list after successful creation
    } catch (err) {
      setError('Failed to create Product.');
    }
  };


  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('');

  // Fetch departments from the API when the component mounts
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await fetch('http://10.208.183.20:5127/api/Department');
        const data = await response.json();
        setDepartments(data); // Set the department data in state
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };

    fetchDepartments();
  }, []);

  // Handle department selection
  const handleSelectChange = (e) => {
    const departmentId = e.target.value;
    setSelectedDepartment(departmentId);

    // Update Product's departmentId
    setProduct((prev) => ({
      ...prev,
      departmentId: departmentId,
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-indigo-50">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Create Product</h2>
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
          <label className="block text-indigo-700" htmlFor="departments">Choose a Department:</label>
          <select id="departments" className="mt-1 block w-full p-2 border border-indigo-300 rounded-md" value={selectedDepartment} onChange={handleSelectChange}>
            <option value="">Select a department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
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
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
