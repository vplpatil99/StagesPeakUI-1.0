import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StockSBCoverageReport = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterColor, setFilterColor] = useState(''); // State to store selected filter color
  const [filterDescription, setFilterDescription] = useState(''); // State to store selected description filter
  const [availableDescriptions, setAvailableDescriptions] = useState([]); // Store all descriptions

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://10.208.183.20:5127/api/StockSBCoverageReport/GetStockSBCoverageReportData');
        setData(response.data);
        const uniqueDescriptions = [...new Set(response.data.map(item => item.description))];
        setAvailableDescriptions(uniqueDescriptions);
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
    if (item.min_Cov < item.l_Current_Coverage || item.min_Cov < item.r_Current_Coverage) {
      return 'bg-blue-200'; // Blue
    } else if (item.min_Cov === item.l_Current_Coverage && item.min_Cov === item.r_Current_Coverage) {
      return 'bg-green-200'; // Green
    } else if (item.l_Current_Coverage <= 1 || item.r_Current_Coverage <= 1) {
      return 'bg-red-400'; // Red
    } else if (item.min_Cov > item.l_Current_Coverage || item.min_Cov > item.r_Current_Coverage) {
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
    const descriptionMatch = !filterDescription || item.description === filterDescription;

    if ((!filterColor || colorClass.includes(filterColor)) && descriptionMatch) {
      return true;
    }
    return false;
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Stock SB Coverage Data</h1>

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
          <option value="">All Descriptions</option>
          {availableDescriptions.map((description, index) => (
            <option key={index} value={description}>
              {description}
            </option>
          ))}
        </select>
      </div>

      <table className="table-auto w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">OrgCode</th>
            <th className="border px-2 py-1">Description</th>
            <th className="border px-2 py-1">OPC_Code_L</th>
            <th className="border px-2 py-1">OPC_Code_R</th>
            <th className="border px-2 py-1">PU_Type</th>
            <th className="border px-2 py-1">Item_Type</th>
            <th className="border px-2 py-1">Lens_ID</th>
            <th className="border px-2 py-1">DIA</th>
            <th className="border px-2 py-1">SPH_Base</th>
            <th className="border px-2 py-1">CYL_Add</th>
            <th className="border px-2 py-1">MinimumLQty</th>
            <th className="border px-2 py-1">MinimumRQty</th>
            <th className="border px-2 py-1">CurrentLQty</th>
            <th className="border px-2 py-1">CurrentRQty</th>
            <th className="border px-2 py-1">Min_Coverage</th>
            <th className="border px-2 py-1">L_Current_Coverage</th>
            <th className="border px-2 py-1">R_Current_Coverage</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={index} className={getRowColorClass(item)}>
              <td className="border px-2 py-1">{item.orgCode}</td>
              <td className="border px-2 py-1">{item.description}</td>
              <td className="border px-2 py-1">{item.opC_Code_L}</td>
              <td className="border px-2 py-1">{item.opC_Code_R}</td>
              <td className="border px-2 py-1">{item.pU_Type}</td>
              <td className="border px-2 py-1">{item.item_Type}</td>
              <td className="border px-2 py-1">{item.lens_ID}</td>
              <td className="border px-2 py-1">{item.dia}</td>
              <td className="border px-2 py-1">{item.spH_Base}</td>
              <td className="border px-2 py-1">{item.cyL_Add}</td>
              <td className="border px-2 py-1">{item.minimumLQty}</td>
              <td className="border px-2 py-1">{item.minimumRQty}</td>
              <td className="border px-2 py-1">{item.currentLQty}</td>
              <td className="border px-2 py-1">{item.currentRQty}</td>
              <td className="border px-2 py-1">{item.min_Cov}</td>
              <td className="border px-2 py-1">{item.l_Current_Coverage}</td>
              <td className="border px-2 py-1">{item.r_Current_Coverage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockSBCoverageReport;