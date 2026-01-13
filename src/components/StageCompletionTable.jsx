import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx'; // Import SheetJS for Excel export

const StageCompletionTable = () => {
  // Get the current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // Format as YYYY-MM-DD
  };

  const [data, setData] = useState([]);
  const [prevData, setPrevData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completionDate, setCompletionDate] = useState(getCurrentDate());  // Set default date as current date

  // Function to format date to yyyyMMdd (e.g., 20240913)
  const formatDateToYYYYMMDD = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = ('0' + (d.getMonth() + 1)).slice(-2); // Add leading zero if needed
    const day = ('0' + d.getDate()).slice(-2); // Add leading zero if needed
    return `${year}${month}${day}`; // Format as yyyyMMdd
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!completionDate) {
        setLoading(false);
        return; // Skip fetch if no date is selected
      }

      try {
        const formattedDate = formatDateToYYYYMMDD(completionDate); // Format the date
        console.log(`Fetching data for date: ${formattedDate}`);
        const response = await axios.get(
          `http://10.208.183.20:5127/api/StageCompletion/GetStageCompletionData?completiondate=${formattedDate}`
        );
        console.log('API Response:', response.data);
        setPrevData(data); // Store current data as previous data
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.log('API Error:', error.message);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData(); // Fetch data when the component mounts or completionDate changes

    // Set up an interval to fetch data every 20 minutes
    const intervalId = setInterval(fetchData, 20 * 60 * 1000); // 20 min

    // Clean up the interval on component unmount
    return () => clearInterval(intervalId);
  }, [completionDate]); // Only trigger when completionDate changes

  const handleDateChange = (e) => {
    setCompletionDate(e.target.value); // Update date on change
  };

  // Function to export the table data to Excel
  const exportToExcel = () => {
    if (data.length === 0) return;
  
    // Generate Excel file
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'StageCompletionData');
    
    // Create blob and trigger download
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
  
    // Trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = 'StageCompletionData.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4">

      {/* Date input for selecting completion date */}
      <div className="mb-4 flex justify-center">
        <label className="mr-2 text-gray-700 font-bold text-2xl">Select Date :</label>
        <input type="date" value={completionDate} onChange={handleDateChange} 
        className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"/>
        
            {/* Button to export data to Excel */}
            <button
              onClick={exportToExcel}
              className="ml-8 px-4 py-2 bg-indigo-500 text-white rounded">
              Export to Excel
            </button>
      </div>

    

      {/* Check if data is empty */}
      {data.length === 0 ? (
        <p>No data available for the selected date.</p>
      ) : (
        <div className="flex justify-center">
        <table className="table-auto border-collapse border border-indigo-300">
          <thead className="top-0 bg-indigo-600 text-white">
            <tr className='bg-indigo-600 text-white'>
              <th className='border border-indigo-300 px-2 py-2 text-left w-5 whitespace-normal' rowSpan="3">Hour</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' rowSpan="3">Order Entered</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' colSpan="2">Blank Removed</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' colSpan="4">Checking 1</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' rowSpan="3">Checking 2</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' rowSpan="3">Multi Coat</th>
              <th className='border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal' colSpan="3">Hard Coat</th>
            </tr>

              <tr className="bg-indigo-600 text-white">
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" rowSpan="2">DS</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" rowSpan="2">TS</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" rowSpan="2" >DS</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" colSpan="2">TS</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal">Total</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" rowSpan="2">QC</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" rowSpan="2">MC</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal" >Total</th>
              </tr>
              <tr className="bg-indigo-600 text-white">
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal">QC</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal">HC</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal">DS+HC</th>
                <th className="border border-indigo-300 px-2 py-2 text-left w-32 whitespace-normal">QC+MC</th>            
              </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
              key={index}
              className={index % 2 === 0 ? 'bg-indigo-100' : 'bg-indigo-200'} // Alternate row colors
            >
                <td className='border border-indigo-300 px-2 py-2'>{item.hour}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.enteredOrderCount}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.blankRemoved_DS}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.blankRemoved_TS}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.checking_1_DS}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.checking_1_TS_QC}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.checking_1_TS_HC}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.checking_1_DS+item.checking_1_TS_HC}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.checking_2}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.multi_Coat}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.hard_Coat_QC}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.hard_Coat_MC}</td>
                <td className='border border-indigo-300 px-2 py-2'>{item.hard_Coat_QC+item.hard_Coat_MC}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
  );
};

export default StageCompletionTable;