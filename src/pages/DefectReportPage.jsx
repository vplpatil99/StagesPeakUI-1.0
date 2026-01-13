import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DefectReport from '../components/DefectReport';

const DefectReportPage = () => {
  const getToday = () => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // Extract the date part
  };

  const [fromDate, setFromDate] = useState(getToday());
  const [toDate, setToDate] = useState(getToday());
  const [departments, setDepartments] = useState([]);
  const [lensTypes, setLensTypes] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedLensType, setSelectedLensType] = useState('');
  const [allData, setAllData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [orderDetails, setOrderDetails] = useState(null); // State for detailed order info

  const formatDate = (dateString) => {
    const dateObj = new Date(dateString);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
  };

  useEffect(() => {
    if (fromDate && toDate) {
      const formattedFromDate = formatDate(fromDate);
      const formattedToDate = formatDate(toDate);

      axios.get(`http://10.208.183.20:5127/api/DefectReport/GetDefectReportData?fromdate=${formattedFromDate}&todate=${formattedToDate}`)
        .then(response => {
          const data = response.data;
          setAllData(data);

          const uniqueDepartments = [...new Set(data.map(item => item.dept))];
          setDepartments(uniqueDepartments);
          setFilteredData(data); // Set initial filtered data to all data
        });

      axios.get(`http://10.208.183.20:5127/api/DefectReport/GetTotalOrders?fromdate=${formattedFromDate}&todate=${formattedToDate}`)
        .then(response => {
          setOrderDetails(response.data); // Set detailed order info from response
        })
        .catch(error => {
          console.error('Error fetching total orders:', error);
          setOrderDetails(null); // Reset to null if there's an error
        });
    }
  }, [fromDate, toDate]);

  const handleDeptChange = (dept) => {
    setSelectedDept(dept);
    const filteredLensTypes = allData
      .filter(item => item.dept === dept)
      .map(item => item.lens_type);
    setLensTypes([...new Set(filteredLensTypes)]);
    setSelectedLensType('');
    const filtered = allData.filter(item => item.dept === dept);
    setFilteredData(filtered);
  };

  const handleLensTypeChange = (lensType) => {
    setSelectedLensType(lensType);
  };

  useEffect(() => {
    if (selectedDept && selectedLensType) {
      const filtered = allData.filter(item => 
        item.dept === selectedDept && item.lens_type === selectedLensType
      );
      setFilteredData(filtered);
    } else if (selectedDept) {
      const filtered = allData.filter(item => item.dept === selectedDept);
      setFilteredData(filtered);
    } else {
      setFilteredData(allData);
    }
  }, [selectedDept, selectedLensType, allData]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Defect Report</h1>
      <div className="mb-4">
        <input 
          type="date" 
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 mr-2"
        />
        <input 
          type="date" 
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 mr-2"
        />
        <select 
          onChange={(e) => handleDeptChange(e.target.value)} 
          value={selectedDept} 
          className="border border-gray-300 rounded px-3 py-2 mr-2"
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        <select 
          onChange={(e) => handleLensTypeChange(e.target.value)} 
          value={selectedLensType} 
          disabled={!selectedDept}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Select Lens Type</option>
          {lensTypes.map((lens) => (
            <option key={lens} value={lens}>{lens}</option>
          ))}
        </select>
      </div>
      {orderDetails && (
        <table className="min-w-1/3 bg-white border border-gray-300 shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Total</th>
              <th className="border border-gray-300 px-4 py-2">MultiCoat</th>
              <th className="border border-gray-300 px-4 py-2">Hardcoat</th>
              <th className="border border-gray-300 px-4 py-2">UnCoat</th>
              <th className="border border-gray-300 px-4 py-2">Fitting</th>
              <th className="border border-gray-300 px-4 py-2">Tinting</th>
              <th className="border border-gray-300 px-4 py-2">DS</th>
              <th className="border border-gray-300 px-4 py-2">TS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.total}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.multiCoat}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.hardcoat}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.unCoat}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.fitting}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.tinting}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.ds}</td>
              <td className="border border-gray-300 px-4 py-2">{orderDetails.ts}</td>
            </tr>
          </tbody>
        </table>
      )}
      <DefectReport data={filteredData} />
    </div>
  );
};

export default DefectReportPage;
