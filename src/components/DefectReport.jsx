import React from 'react';

const DefectReport = ({ data }) => {
  // Calculate the sum for each hour column (0–24)
  const hourSums = [...Array(25).keys()].map(hour => 
    data.reduce((sum, item) => sum + (item[`hour_${hour}`] || 0), 0)
  );

  // Calculate the total sum of all hours across all rows
  const sumOfTotals = hourSums.reduce((total, hourSum) => total + hourSum, 0);


    // Calculate department-wise sums
    const departmentTotals = data.reduce((acc, item) => {
      if (!acc[item.dept]) {
        acc[item.dept] = {
          department: item.dept,
          hourSums: Array(25).fill(0),
          total: 0
        };
      }
      [...Array(25).keys()].forEach(hour => {
        const hourValue = item[`hour_${hour}`] || 0;
        acc[item.dept].hourSums[hour] += hourValue;
        acc[item.dept].total += hourValue;
      });
      return acc;
    }, {});

        // Calculate department-wise sums
        const defectNameTotals = data.reduce((acc, item) => {
          if (!acc[item.defectName]) {
            acc[item.defectName] = {
              defectName: item.defectName,
              hourSums: Array(25).fill(0),
              total: 0
            };
          }
          [...Array(25).keys()].forEach(hour => {
            const hourValue = item[`hour_${hour}`] || 0;
            acc[item.defectName].hourSums[hour] += hourValue;
            acc[item.defectName].total += hourValue;
          });
          return acc;
        }, {});

        // Calculate typeofmistake-wise sums
        const mistakeWiseTotals = data.reduce((acc, item) => {
          if (!acc[item.typeofmistake]) {
            acc[item.typeofmistake] = {
              typeofmistake: item.typeofmistake,
              hourSums: Array(25).fill(0),
              total: 0
            };
          }
          [...Array(25).keys()].forEach(hour => {
            const hourValue = item[`hour_${hour}`] || 0;
            acc[item.typeofmistake].hourSums[hour] += hourValue;
            acc[item.typeofmistake].total += hourValue;
          });
          return acc;
        }, {});

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Defect Report Table</h2>
       {/* Department-wise Totals Table */}
      <div className="mb-6">
        <table className="min-w-1/3 bg-white border border-gray-300 shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Department</th>
              <th className="border border-gray-300 px-4 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(departmentTotals).map((dept, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}>
                <td className="border border-gray-300 px-4 py-2">{dept.department}</td>
                <td className="border border-gray-300 px-4 py-2 text-right">{dept.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
{/* Department-wise Totals Table */}
      <div className="mb-6">
        <table className="min-w-1/3 bg-white border border-gray-300 shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">defectName</th>
              <th className="border border-gray-300 px-4 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(defectNameTotals).map((defect, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}>
                <td className="border border-gray-300 px-4 py-2">{defect.defectName}</td>
                <td className="border border-gray-300 px-4 py-2 text-right">{defect.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {/* Department-wise Totals Table */}
      <div className="mb-6">
        <table className="min-w-1/3 bg-white border border-gray-300 shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Typeofmistake</th>
              <th className="border border-gray-300 px-4 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(mistakeWiseTotals).map((defect, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}>
                <td className="border border-gray-300 px-4 py-2">{defect.typeofmistake}</td>
                <td className="border border-gray-300 px-4 py-2 text-right">{defect.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 shadow-md rounded">
          <thead>
            {/* Header with sum row */}
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2" colSpan="3">Total : {sumOfTotals}</th>
              {hourSums.map((sum, hour) => (
                <th key={hour} className="border border-gray-300 px-2 py-2 text-right">{sum}</th>
              ))}
            </tr>

            {/* Regular headers */}
            <tr className="bg-indigo-600 text-white">
              <th className="border border-gray-300 px-4 py-2">Lens Type</th>
              <th className="border border-gray-300 px-4 py-2">Department</th>
              <th className="border border-gray-300 px-4 py-2">Defect Name</th>
              <th className="border border-gray-300 px-4 py-2">Type</th>
              {[...Array(25).keys()].map((hour) => (
                <th key={hour} className="border border-gray-300 px-2 py-2">{hour}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-200'}>
                  <td className="border border-gray-300 px-4 py-2">{item.lens_type}</td>
                  <td className="border border-gray-300 px-4 py-2">{item.dept}</td>
                  <td className="border border-gray-300 px-4 py-2">{item.defectName}</td>
                  <td className="border border-gray-300 px-4 py-2">{item.typeofmistake}</td>
                  {[...Array(25).keys()].map((hour) => (
                    <td key={hour} className="border border-gray-300 px-2 py-2 text-right">
                      {item[`hour_${hour}`] || 0}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="27" className="border border-gray-300 text-center py-2">No data available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DefectReport;