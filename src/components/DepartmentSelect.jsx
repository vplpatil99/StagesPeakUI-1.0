// DepartmentSelect.jsx
import React, { useState, useEffect } from 'react';

const DepartmentSelect = () => {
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

  const handleSelectChange = (e) => {
    setSelectedDepartment(e.target.value);
  };

  return (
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
  );
};

export default DepartmentSelect;
