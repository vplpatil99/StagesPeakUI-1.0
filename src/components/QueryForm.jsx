import React, { useState } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';


const QueryForm = () => {

  // Initialize state for the form fields
  const [formData, setFormData] = useState({
    FromDate: new Date().toISOString().split("T")[0], // Today's date,
    ToDate: new Date().toISOString().split("T")[0], // Today's date,
    StageA: 'Order_entry_time',
    StageAHour:'1',
    StageB: 'Order_entry_time',
    Surface: 'ALL',
    OrderStatus: 'ALL',
  });

   // State for storing API response
   const [results, setResults] = useState([]);
   const [modalOpen, setModalOpen] = useState(false);
   const [selectedGOrderNo, setSelectedGOrderNo] = useState(null);
   const [stagesData, setStagesData] = useState([]);
   
   // State for search queries
   const [searchQueries, setSearchQueries] = useState({
     srNo: '',
     timetaken: '',
     surface: '',
     g_orderno: '',
     currentStage: '',
     stageNumber: '',
     stage_A_time: '',
     lensType: '',
     partyCode: '',
     coatColor: 'ALL',
     fitting: '',
     trayNo: '',
     trayColor: '',
     tintColor: '',
   });
 
   // Handle input changes for form data
   const handleChange = (e) => {
     const { name, value } = e.target;
     setFormData((prev) => ({
       ...prev,
       [name]: value,
     }));
   };
 
   // Handle input changes for search queries
   const handleSearchChange = (e) => {
     const { name, value } = e.target;
     setSearchQueries((prev) => ({ ...prev, [name]: value }));
   };
 
   // Handle form submission
   const handleSubmit = async (e) => {
     e.preventDefault();
     const { FromDate, ToDate, StageA,StageAHour, StageB, Surface, OrderStatus } = formData;
 
     const apiUrl = `http://10.208.183.20:5127/api/TBL_AVG_DELAYED_TIME/data?FromDate=${FromDate}&ToDate=${ToDate}&StageA=${StageA}&StageAHour=${StageAHour}&StageB=${StageB}&Surface=${Surface}&OrderStatus=${OrderStatus}`;
 
     try {
       const response = await axios.get(apiUrl);
       setResults(response.data); // Store the results in the state
       console.log('API Response:', response.data); // Log the API response
     } catch (error) {
       console.error('Error fetching data:', error);
     }
   };
 
   // Filter results based on search queries
   const filteredResults = results.filter((result) => {
      // Initialize min and max as undefined
  let minTimetaken, maxTimetaken;

  // Check if searchQueries.timetaken contains a hyphen
  if (searchQueries.timetaken.includes('-')) {
    // Split the string into min and max
    [minTimetaken, maxTimetaken] = searchQueries.timetaken.split('-').map(Number);
  } else {
    // If there's no hyphen, take the number as both min and max
    minTimetaken = maxTimetaken = Number(searchQueries.timetaken);
  }
     return (
      
       (searchQueries.srNo === '' || result.srNo.toString().includes(searchQueries.srNo)) &&
       (searchQueries.timetaken === '' ||(isNaN(minTimetaken) || result.timetaken >= minTimetaken) &&(isNaN(maxTimetaken) || result.timetaken <= maxTimetaken)) &&
       (searchQueries.surface === '' || result.surface.includes(searchQueries.surface)) &&
       (searchQueries.g_orderno === '' || result.g_orderno.includes(searchQueries.g_orderno)) &&
       (searchQueries.currentStage === '' || result.currentStage.toString().includes(searchQueries.currentStage)) &&
       (searchQueries.stageNumber === '' || (result.stageNumber !== undefined && result.stageNumber.toString().includes(searchQueries.stageNumber.toString()))) &&
       (searchQueries.stage_A_time === '' || result.stage_A_time.includes(searchQueries.stage_A_time)) &&
       (searchQueries.lensType === '' || result.lensType.includes(searchQueries.lensType)) &&
       (searchQueries.partyCode === '' || ( result.party_code &&  String(result.party_code.toLowerCase()).includes(searchQueries.partyCode.toLowerCase()))) &&
       ((searchQueries.coatColor === 'ALL' && result.coatColor !== '') ||
        (searchQueries.coatColor === 'Uncoated' && result.coatColor === '') || // Uncoated
        (searchQueries.coatColor === 'Hardcoat' && (result.coatColor === 'DURON' )) || // Hardcoat
        (searchQueries.coatColor === 'Multicoat' && (result.coatColor === 'CR-VMAX' || result.coatColor === 'CR-VistaAR'|| result.coatColor === 'MARINE UV'||result.coatColor === 'SkyGreen'||result.coatColor === 'Night Drive' )) // Multicoat
      ) &&
       (searchQueries.fitting === '' || result.fitting.includes(searchQueries.fitting)) &&
       (searchQueries.trayNo === '' || result.trayNo.includes(searchQueries.trayNo)) &&
       (searchQueries.trayColor === '' || result.trayColor.includes(searchQueries.trayColor)) &&
       (searchQueries.tintColor === '' || result.tintColor.includes(searchQueries.tintColor))
     );

   });

      // Fetch stages data for the selected GOrderNo
      const fetchStagesData = async (gOrderNo) => {
        try {
            const response = await axios.get(`http://10.208.183.20:5127/api/StagesCompleted/${gOrderNo}`);
            setStagesData(response.data);
        } catch (error) {
            console.error("Error fetching stages data:", error);
        }
    };
    // Handle opening modal
    const handleGOrderNoClick = (gOrderNo) => {
      setSelectedGOrderNo(gOrderNo);
      fetchStagesData(gOrderNo);
      setModalOpen(true);
  };
      // Handle closing modal
      const handleCloseModal = () => {
        setModalOpen(false);
        setSelectedGOrderNo(null);
        setStagesData([]);
    };
      // Calculate the sum of timetaken
  const totalTimetaken = filteredResults.reduce((sum, result) => sum + result.timetaken, 0);
    // Calculate the average timetaken
  const averageTimetaken = filteredResults.length > 0 ? (totalTimetaken / filteredResults.length) : 0;
    // Handle the click event for exporting to Excel
    const exportToExcel = () => {
      // Create a new worksheet from `filteredResults`
      const worksheet = XLSX.utils.json_to_sheet(filteredResults);
  
      // Create a new workbook and add the worksheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Results");
  
      // Export the workbook as an Excel file
      XLSX.writeFile(workbook, "QueryResults.xlsx");
    };

  return (
    <>
  
    <div className="p-4">

      <div  className="flex justify-center items-center w-full bg-gray-100 py-4">
      {/* <h2 className="text-2xl font-semibold mb-4">Query Form</h2> */}
        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-4">
          {/* From Date */}
          <div className="flex flex-col">
            <label htmlFor="FromDate" className="text-sm font-medium">From Date</label>
            <input
              type="date"
              name="FromDate"
              id="FromDate"
              value={formData.FromDate}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* To Date */}
          <div className="flex flex-col">
            <label htmlFor="ToDate" className="text-sm font-medium">To Date</label>
            <input
              type="date"
              name="ToDate"
              id="ToDate"
              value={formData.ToDate}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>

          {/* Stage A */}
          <div className="flex flex-col">
            <label htmlFor="StageA" className="text-sm font-medium">Stage A</label>
            <select
              name="StageA"
              id="StageA"
              value={formData.StageA}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="Order_entry_time">Order_entry_time</option>
              <option value="blank_Remove_time">blank_Remove_time</option>
              <option value="Checking_1_time">Checking_1_time</option>
              <option value="hardcoat_time">hardcoat_time</option>
              <option value="Multicoat_time">Multicoat_time</option>
              <option value="Checking_2_time">Checking_2_time</option>
            </select>
          </div>

          {/* Stage A Hour */}
          <div className="flex flex-col">
            <label htmlFor="StageAHour" className="text-sm font-medium">Stage A Hour</label>
            <select
              name="StageAHour"
              id="StageAHour"
              value={formData.StageAHour}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            >
              {Array.from({ length: 24 }, (_, i) => i + 1).map((hour) => (
                <option key={hour} value={hour}>
                  {hour}
                </option>
              ))}
            </select>
          </div>

          {/* Stage B */}
          <div className="flex flex-col">
            <label htmlFor="StageB" className="text-sm font-medium">Stage B</label>
            <select
              name="StageB"
              id="StageB"
              value={formData.StageB}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="Order_entry_time">Order_entry_time</option>
              <option value="blank_Remove_time">blank_Remove_time</option>
              <option value="Checking_1_time">Checking_1_time</option>
              <option value="hardcoat_time">hardcoat_time</option>
              <option value="Multicoat_time">Multicoat_time</option>
              <option value="Checking_2_time">Checking_2_time</option>
            </select>
          </div>

          {/* Surface */}
          <div className="flex flex-col">
            <label htmlFor="Surface" className="text-sm font-medium">Surface</label>
            <select
              name="Surface"
              id="Surface"
              value={formData.Surface}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="ALL">ALL</option>
              <option value="TS">TS</option>
              <option value="DS">DS</option>
            </select>
          </div>

          {/* Order Status */}
          <div className="flex flex-col">
            <label htmlFor="OrderStatus" className="text-sm font-medium">Order Status</label>
            <select
              name="OrderStatus"
              id="OrderStatus"
              value={formData.OrderStatus}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            >
              <option value="ALL">ALL</option>
              <option value="Incomplete">Incomplete</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col">
          <label htmlFor="OrderStatus" className="text-sm font-medium"> Action </label>
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
            Submit
          </button>
          </div>
        </form>
        </div>



      {/* Display Results */}
      {results.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-4">Results</h3>

          {/* Search Inputs */}
          <div className="mb-4 grid grid-cols-6 gap-2">
            <input
              type="text"
              name="srNo"
              placeholder="Search Sr No"
              value={searchQueries.srNo}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="timetaken"
              placeholder="Search Time Taken"
              value={searchQueries.timetaken}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="surface"
              placeholder="Search Surface"
              value={searchQueries.surface}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="g_orderno"
              placeholder="Search G Order No"
              value={searchQueries.g_orderno}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="currentStage"
              placeholder="Search Current Stage"
              value={searchQueries.currentStage}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="stageNumber"
              placeholder="Search Stage Number"
              value={searchQueries.stageNumber}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="stage_A_time"
              placeholder="Search Stage A Time"
              value={searchQueries.stage_A_time}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="lensType"
              placeholder="Search Lens Type"
              value={searchQueries.lensType}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="partyCode"
              placeholder="Search Party Code"
              value={searchQueries.partyCode}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <select
              name="coatColor"
              value={searchQueries.coatColor}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md">
              <option value="ALL">ALL</option>
              <option value="Uncoated">Uncoated</option>
              <option value="Hardcoat">Hardcoat</option>
              <option value="Multicoat">Mumticoat</option>
            </select>
            <input
              type="text"
              name="fitting"
              placeholder="Search Fitting"
              value={searchQueries.fitting}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="trayNo"
              placeholder="Search Tray No"
              value={searchQueries.trayNo}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="trayColor"
              placeholder="Search Tray Color"
              value={searchQueries.trayColor}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <input
              type="text"
              name="tintColor"
              placeholder="Search Tint Color"
              value={searchQueries.tintColor}
              onChange={handleSearchChange}
              className="border border-gray-300 p-2 rounded-md"
            />
            <label className="block text font-medium">Lead Time: {averageTimetaken}</label>
            <label className="block text font-medium">No of Records : {filteredResults.length}</label>
            <button onClick={exportToExcel} className="mb-4 bg-green-600 text-white py-2 px-4 rounded-md">
              Export to Excel
            </button>
          </div>

          {/* Results Table */}
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Sr No</th>
                <th className="border border-gray-300 p-2">Time Taken</th>
                <th className="border border-gray-300 p-2">Surface</th>
                <th className="border border-gray-300 p-2">G Order No</th>
                <th className="border border-gray-300 p-2">Current Stage</th>
                <th className="border border-gray-300 p-2">Stage Number</th>
                <th className="border border-gray-300 p-2">Stage A Time</th>
                <th className="border border-gray-300 p-2">Lens Type</th>
                <th className="border border-gray-300 p-2">Party Code</th>
                <th className="border border-gray-300 p-2">Coat Color</th>
                <th className="border border-gray-300 p-2">Fitting</th>
                <th className="border border-gray-300 p-2">Tray No</th>
                <th className="border border-gray-300 p-2">Tray Color</th>
                <th className="border border-gray-300 p-2">Tint Color</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.length > 0 ? (
                filteredResults.map((result) => (
                  <tr key={result.id}>
                    <td className="border border-gray-300 p-2">{result.srNo}</td>
                    <td className="border border-gray-300 p-2">{result.timetaken}</td>
                    <td className="border border-gray-300 p-2">{result.surface}</td>
                    <td
                        className="border border-gray-300 p-2 cursor-pointer text-blue-500 hover:underline"
                        onClick={() => handleGOrderNoClick(result.g_orderno)}>
                        {result.g_orderno}
                    </td>
                    <td className="border border-gray-300 p-2">{result.currentStage}</td>
                    <td className="border border-gray-300 p-2">{result.stagenumber}</td>
                    <td className="border border-gray-300 p-2">{result.stage_A_time}</td>
                    <td className="border border-gray-300 p-2">{result.lens_type}</td>
                    <td className="border border-gray-300 p-2">{result.party_code}</td>
                    <td className="border border-gray-300 p-2">{result.coatColor}</td>
                    <td className="border border-gray-300 p-2">{result.fitting}</td>
                    <td className="border border-gray-300 p-2">{result.trayNo}</td>
                    <td className="border border-gray-300 p-2">{result.trayColor}</td>
                    <td className="border border-gray-300 p-2">{result.tintColor}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="14" className="border border-gray-300 p-2 text-center">No results found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
                  {/* Modal for Stages Data */}
                  {modalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex justify-center items-center">
                    <div className="bg-white rounded-lg p-6 w-2/3 max-h-90 overflow-auto">
                        <h3 className="text-xl font-semibold mb-4">Stages for GOrderNo: {selectedGOrderNo}</h3>
                        <table className="min-w-full bg-white border border-gray-300">
                            <thead>
                                <tr>
                                    <th className="py-2 px-4 border-b">Stage Name</th>
                                    <th className="py-2 px-4 border-b">Completion Time</th>
                                    <th className="py-2 px-4 border-b">Stage Number</th>
                                    <th className="py-2 px-4 border-b">User Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stagesData.map((stage, index) => (
                                    <tr key={index}>
                                        <td className="py-2 px-4 border-b">{stage.stageName}</td>
                                        <td className="py-2 px-4 border-b">{stage.completionTime}</td>
                                        <td className="py-2 px-4 border-b">{stage.stageNumber}</td>
                                        <td className="py-2 px-4 border-b">{stage.userName}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button
                            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
                            onClick={handleCloseModal}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
    </div>
    </>
  );
};

export default QueryForm;