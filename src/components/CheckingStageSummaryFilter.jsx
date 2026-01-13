import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import axios from 'axios';
import { saveAs } from 'file-saver';

const CheckingStageSummaryFilter = () => {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const [stageType, setStageType] = useState('');
  const [stageSummary, setStageSummary] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [stageTypes, setStageTypes] = useState([]);

  // Fetch data from API on component mount
  useEffect(() => {
    axios
      .get(`http://10.208.183.20:5127/api/CheckingStageSummary/GetCheckingStageSummaries?completionDate=${date}`)
      .then((response) => {
        const data = response.data;
        setStageSummary(data);

        // Extract unique stageTypes from the data
        const uniqueStageTypes = [...new Set(data.map((item) => item.stageType))];

        // Create options for the select dropdown
        setStageTypes(uniqueStageTypes.map((type) => ({ label: type, value: type })));

        setFilteredData(data);
      })
      .catch((error) => {
        console.error('Error fetching stage data:', error);
      });
  }, [date]);

  // Filter data based on stageType
  const handleFilter = () => {
    let filtered = [...stageSummary];

    if (stageType) {
      filtered = filtered.filter((item) => item.stageType === stageType);
    }

    setFilteredData(filtered);
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    handleFilter();
  };

  // Calculate the total for each row
  const calculateRowTotal = (row) => {
    let total = 0;
    for (let i = 0; i < 24; i++) {
      const hourKey = `hour_${i}`;
      total += Number(row[hourKey]) || 0;
    }
    return total;
  };

  // Calculate the total for each column
  const calculateColumnTotals = () => {
    const totals = Array(24).fill(0);

    filteredData.forEach((row) => {
      for (let i = 0; i < 24; i++) {
        const hourKey = `hour_${i}`;
        totals[i] += Number(row[hourKey]) || 0;
      }
    });

    return totals;
  };

  // Function to export filtered data to CSV
  const exportToCSV = () => {
    const csvRows = [];
    
    // Add headers (column names)
    const headers = [
      'User Name', 'Stage Type', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 
      '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', 'Total'
    ];
    csvRows.push(headers.join(','));

    // Add data rows
    filteredData.forEach((row) => {
      const values = headers.map((header) => {
        if (header === 'User Name') return `"${row.userName}"`;
        if (header === 'Stage Type') return `"${row.stageType}"`;

        // Dynamically get the hour columns
        const hourValue = row[`hour_${header}`] || '';
        return `"${hourValue}"`;
      });

      // Add total column value
      const rowTotal = calculateRowTotal(row);
      values.push(rowTotal); // Add the row total
      csvRows.push(values.join(','));
    });

    // Create a Blob from the CSV string and trigger a download
    const csvData = csvRows.join('\n');
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'stage_summary.csv');
  };

  // Calculate column totals
  const columnTotals = calculateColumnTotals();

  return (
    <div>
      <div className="w-full flex justify-center">
        <form onSubmit={handleSubmit} className="flex items-center space-x-4">
          {/* Date Input */}
          <div className="flex items-center space-x-2">
            <label htmlFor="date" className="text-sm font-medium">
              Select Date:
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="p-2 border border-gray-300 rounded"
              required
            />
          </div>

          {/* Stage Type Select */}
          <div className="flex items-center space-x-2">
            <label htmlFor="stageType" className="text-sm font-medium">
              Select Stage Type:
            </label>
            <Select
              id="stageType"
              options={stageTypes}
              value={stageType ? { label: stageType, value: stageType } : null}
              onChange={(selectedOption) => setStageType(selectedOption ? selectedOption.value : '')}
              className="w-64"
              placeholder="Select a Stage Type"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Filter
          </button>

          {/* Export Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={exportToCSV}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Export to CSV
            </button>
          </div>
        </form>
      </div>

      {/* Display Table */}
      {filteredData.length > 0 && (
        <div className="overflow-x-auto">
          <h3 className="text-lg font-medium">Stage Summary</h3>
          <table className="min-w-full bg-white border border-gray-300 shadow-md rounded">
            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="border border-gray-300 px-2 py-2">User Name</th>
                <th className="border border-gray-300 px-2 py-2">Stage Type</th>
                <th className="border border-gray-300 px-4 py-2">0</th>
                <th className="border border-gray-300 px-4 py-2">1</th>
                <th className="border px-4 py-2">2</th>
                <th className="border px-4 py-2">3</th>
                <th className="border px-4 py-2">4</th>
                <th className="border px-4 py-2">5</th>
                <th className="border px-4 py-2">6</th>
                <th className="border px-4 py-2">7</th>
                <th className="border px-4 py-2">8</th>
                <th className="border px-4 py-2">9</th>
                <th className="border px-4 py-2">10</th>
                <th className="border px-4 py-2">11</th>
                <th className="border px-4 py-2">12</th>
                <th className="border px-4 py-2">13</th>
                <th className="border px-4 py-2">14</th>
                <th className="border px-4 py-2">15</th>
                <th className="border px-4 py-2">16</th>
                <th className="border px-4 py-2">17</th>
                <th className="border px-4 py-2">18</th>
                <th className="border px-4 py-2">19</th>
                <th className="border px-4 py-2">20</th>
                <th className="border px-4 py-2">21</th>
                <th className="border px-4 py-2">22</th>
                <th className="border px-4 py-2">23</th>
                <th className="border px-4 py-2">Total</th> {/* New column for row total */}
              </tr>
              <tr className="bg-indigo-700 text-white">
                <th className="border border-gray-300 px-2 py-2">Total</th>
                <th className="border border-gray-300 px-2 py-2"></th> {/* Empty header for Stage Type */}
                {columnTotals.map((total, index) => (
                  <th key={index} className="border border-gray-300 px-4 py-2">
                    {total}
                  </th>
                ))}
                <th className="border border-gray-300 px-4 py-2"></th> {/* Empty header for Row Total */}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((summary, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}>
                  <td className="border border-gray-300 px-4 py-2">{summary.userName}</td>
                  <td className="border border-gray-300 px-4 py-2">{summary.stageType}</td>
                  <td className="border border-gray-300 px-4 py-2">{summary.hour_0}</td>
                  <td className="border border-gray-300 px-4 py-2">{summary.hour_1}</td>
                  <td className="border px-4 py-2">{summary.hour_2}</td>
                  <td className="border px-4 py-2">{summary.hour_3}</td>
                  <td className="border px-4 py-2">{summary.hour_4}</td>
                  <td className="border px-4 py-2">{summary.hour_5}</td>
                  <td className="border px-4 py-2">{summary.hour_6}</td>
                  <td className="border px-4 py-2">{summary.hour_7}</td>
                  <td className="border px-4 py-2">{summary.hour_8}</td>
                  <td className="border px-4 py-2">{summary.hour_9}</td>
                  <td className="border px-4 py-2">{summary.hour_10}</td>
                  <td className="border px-4 py-2">{summary.hour_11}</td>
                  <td className="border px-4 py-2">{summary.hour_12}</td>
                  <td className="border px-4 py-2">{summary.hour_13}</td>
                  <td className="border px-4 py-2">{summary.hour_14}</td>
                  <td className="border px-4 py-2">{summary.hour_15}</td>
                  <td className="border px-4 py-2">{summary.hour_16}</td>
                  <td className="border px-4 py-2">{summary.hour_17}</td>
                  <td className="border px-4 py-2">{summary.hour_18}</td>
                  <td className="border px-4 py-2">{summary.hour_19}</td>
                  <td className="border px-4 py-2">{summary.hour_20}</td>
                  <td className="border px-4 py-2">{summary.hour_21}</td>
                  <td className="border px-4 py-2">{summary.hour_22}</td>
                  <td className="border px-4 py-2">{summary.hour_23}</td>
                  <td className="border px-4 py-2">
                    {calculateRowTotal(summary)} {/* Display the row total */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CheckingStageSummaryFilter;