import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StockSSCoverageReport = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterColor, setFilterColor] = useState(''); // State to store selected filter color
  const [filterDescription, setFilterDescription] = useState(''); // State to store the description filter
  const [uniqueDescriptions, setUniqueDescriptions] = useState([]); // State to store unique descriptions

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://10.208.183.20:5127/api/StockSSCoverageReport/GetStockSSCoverageReportData');
        const fetchedData = response.data;

        setData(fetchedData);
        // Extract unique descriptions for the dropdown
        const descriptions = [...new Set(fetchedData.map(item => item.description))];
        setUniqueDescriptions(descriptions);
      } catch (error) {
        console.error('Error fetching the data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Function to determine the background color class for each row
  const getRowColorClass = (item) => {
    if (item.min_Cov < item.current_Coverage) {
      return 'bg-blue-200'; // Blue
    } else if (item.min_Cov === item.current_Coverage) {
      return 'bg-green-200'; // Green
    } else if (item.current_Coverage <= 1) {
      return 'bg-red-400'; // Red
    } else if (item.min_Cov > item.current_Coverage && item.current_Coverage > 1) {
      return 'bg-yellow-200'; // Yellow
    } else {
      return 'bg-white'; // Default white
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  // Filter the data based on selected color filter and description filter
  const filteredData = data.filter((item) => {
    const colorClass = getRowColorClass(item);

    // Check if the description matches the filterDescription
    const descriptionMatch = filterDescription === '' || item.description === filterDescription;

    // Filter based on row color and description
    return (!filterColor || colorClass.includes(filterColor)) && descriptionMatch;
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Stock Data</h1>

      {/* Filter by Color Dropdown */}
      <div className="mb-4">
        <label className="mr-2">Filter by Row Color:</label>
        <select
          className="border px-4 py-2"
          value={filterColor}
          onChange={(e) => setFilterColor(e.target.value)}
        >
          <option value="">All</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="red">Red</option>
          <option value="yellow">Yellow</option>
        </select>
      </div>

      {/* Filter by Description Dropdown */}
      <div className="mb-4">
        <label className="mr-2">Filter by Description:</label>
        <select
          className="border px-4 py-2"
          value={filterDescription}
          onChange={(e) => setFilterDescription(e.target.value)}
        >
          <option value="">All</option>
          {uniqueDescriptions.map((description, index) => (
            <option key={index} value={description}>
              {description}
            </option>
          ))}
        </select>
      </div>

      <table className="table-auto w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">OrgCode</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">OPC_Code</th>
            <th className="border px-4 py-2">PU_Type</th>
            <th className="border px-4 py-2">Item_Type</th>
            <th className="border px-4 py-2">Lens_ID</th>
            <th className="border px-4 py-2">DIA</th>
            <th className="border px-4 py-2">SPH_Base</th>
            <th className="border px-4 py-2">CYL_Add</th>
            <th className="border px-4 py-2">MinimumQty</th>
            <th className="border px-4 py-2">CurrentQty</th>
            <th className="border px-4 py-2">Min_Coverage</th>
            <th className="border px-4 py-2">Current_Coverage</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={index} className={getRowColorClass(item)}>
              <td className="border px-4 py-2">{item.orgCode}</td>
              <td className="border px-4 py-2">{item.description}</td>
              <td className="border px-4 py-2">{item.opC_Code}</td>
              <td className="border px-4 py-2">{item.pU_Type}</td>
              <td className="border px-4 py-2">{item.item_Type}</td>
              <td className="border px-4 py-2">{item.lens_ID}</td>
              <td className="border px-4 py-2">{item.dia}</td>
              <td className="border px-4 py-2">{item.spH_Base}</td>
              <td className="border px-4 py-2">{item.cyL_Add}</td>
              <td className="border px-4 py-2">{item.minimumQty}</td>
              <td className="border px-4 py-2">{item.currentQty}</td>
              <td className="border px-4 py-2">{item.min_Cov}</td>
              <td className="border px-4 py-2">{item.current_Coverage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockSSCoverageReport;
