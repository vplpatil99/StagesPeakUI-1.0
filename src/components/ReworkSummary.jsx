// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Calendar, ChevronDown, ChevronRight } from "lucide-react";

// const ReworkSummary = () => {
//   const [data, setData] = useState([]);
//   const [selectedDate, setSelectedDate] = useState(
//     new Date().toISOString().split("T")[0]
//   );
//   const [expandedHours, setExpandedHours] = useState({});
//   const [expandedOrders, setExpandedOrders] = useState({});

//   const formattedDate = selectedDate.replaceAll("-", ""); // convert yyyy-MM-dd → yyyyMMdd

//   // Fetch API data whenever date changes
//   useEffect(() => {
//     fetch(`http://10.208.183.20:5127/api/ReworkSummary/${formattedDate}`)
//       .then((res) => res.json())
//       .then((json) => setData(json))
//       .catch((err) => console.error("API Error:", err));
//   }, [formattedDate]);

//   // Group data → Hour → OrderNo
//   const grouped = data.reduce((acc, item) => {
//     const hour = item.hour || "Unknown";
//     const order = item.g_OrderNo || "Unknown";

//     if (!acc[hour]) acc[hour] = {};
//     if (!acc[hour][order]) acc[hour][order] = [];

//     acc[hour][order].push(item);
//     return acc;
//   }, {});

//   const toggleHour = (hour) => {
//     setExpandedHours((prev) => ({ ...prev, [hour]: !prev[hour] }));
//   };

//   const toggleOrder = (hour, order) => {
//     const key = `${hour}-${order}`;
//     setExpandedOrders((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto bg-white rounded-2xl shadow-xl">
//       {/* Header + Date Picker */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
//         <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
//           <Calendar className="w-6 h-6 text-blue-500" />
//           Rework Summary
//         </h1>

//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => setSelectedDate(e.target.value)}
//           className="border rounded-lg px-3 py-2 text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
//         />
//       </div>

//       {/* No Data */}
//       {Object.keys(grouped).length === 0 ? (
//         <div className="text-center text-gray-500 italic py-6">
//           No records found for {selectedDate}
//         </div>
//       ) : (
//         // Group by hour
//         Object.keys(grouped)
//           .sort((a, b) => b - a)
//           .map((hour) => (
//             <div
//               key={hour}
//               className="border rounded-xl mb-4 bg-gray-50 hover:bg-gray-100 transition"
//             >
//               <button
//                 onClick={() => toggleHour(hour)}
//                 className="w-full flex justify-between items-center p-4 text-left text-lg font-semibold text-gray-800"
//               >
//                 <div className="flex items-center gap-2">
//                   {expandedHours[hour] ? (
//                     <ChevronDown className="w-5 h-5 text-blue-500" />
//                   ) : (
//                     <ChevronRight className="w-5 h-5 text-gray-500" />
//                   )}
//                   Hour {hour}
//                 </div>
//                 <span className="text-sm text-gray-500">
//                   {Object.keys(grouped[hour]).length} orders
//                 </span>
//               </button>

//               {/* Expand Hour Section */}
//               <AnimatePresence>
//                 {expandedHours[hour] && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="px-6 pb-3"
//                   >
//                     {Object.keys(grouped[hour]).map((order) => (
//                       <div key={order} className="mb-3">
//                         {/* Order Header */}
//                         <button
//                           onClick={() => toggleOrder(hour, order)}
//                           className="flex justify-between w-full text-left font-medium text-gray-700 hover:text-gray-900"
//                         >
//                           <div className="flex items-center gap-2">
//                             {expandedOrders[`${hour}-${order}`] ? (
//                               <ChevronDown className="w-4 h-4 text-blue-400" />
//                             ) : (
//                               <ChevronRight className="w-4 h-4 text-gray-400" />
//                             )}
//                             G_OrderNo: {order}
//                           </div>
//                           <span className="text-sm text-gray-500">
//                             {grouped[hour][order].length} records
//                           </span>
//                         </button>

//                         {/* Expand Order Details */}
//                         <AnimatePresence>
//                           {expandedOrders[`${hour}-${order}`] && (
//                             <motion.table
//                               initial={{ opacity: 0, height: 0 }}
//                               animate={{ opacity: 1, height: "auto" }}
//                               exit={{ opacity: 0, height: 0 }}
//                               transition={{ duration: 0.3 }}
//                               className="ml-6 mt-2 w-full text-sm border-collapse bg-white shadow rounded-lg"
//                             >
//                               <thead>
//                                 <tr className="bg-gray-200 text-left text-gray-600 uppercase text-xs">
//                                   <th className="p-2">Stage Name</th>
//                                   <th className="p-2">Reissued</th>
//                                   <th className="p-2">Delivered</th>
//                                   <th className="p-2">Status</th>
//                                 </tr>
//                               </thead>
//                               <tbody>
//                                 {grouped[hour][order].map((item, idx) => (
//                                   <tr
//                                     key={idx}
//                                     className="border-b hover:bg-gray-50 transition"
//                                   >
//                                     <td className="p-2">
//                                       {item.stageName || item.stagename}
//                                     </td>
//                                     <td className="p-2">
//                                       {item.isReissued ?? item.isreissued}
//                                     </td>
//                                     <td className="p-2">
//                                       {item.isdelivered ?? item.isDelivered}
//                                     </td>
//                                     <td
//                                       className={`p-2 font-semibold ${
//                                         (item.reworkStatus ??
//                                           item.ReworkStatus) === "Fail"
//                                           ? "text-red-600"
//                                           : (item.reworkStatus ??
//                                               item.ReworkStatus) === "Pending"
//                                           ? "text-orange-500"
//                                           : "text-green-600"
//                                       }`}
//                                     >
//                                       {item.reworkStatus ??
//                                         item.ReworkStatus ??
//                                         "—"}
//                                     </td>
//                                   </tr>
//                                 ))}
//                               </tbody>
//                             </motion.table>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     ))}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           ))
//       )}
//     </div>
//   );
// };

// export default ReworkSummary;
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ChevronDown, ChevronRight } from "lucide-react";

const ReworkSummary = () => {
  const [data, setData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [expandedHours, setExpandedHours] = useState({});
  const [expandedDepartments, setExpandedDepartments] = useState({});
  const [expandedOrders, setExpandedOrders] = useState({});

  const formattedDate = selectedDate.replaceAll("-", ""); // yyyy-MM-dd → yyyyMMdd

  // Fetch API data
  useEffect(() => {
    fetch(`http://10.208.183.20:5127/api/ReworkSummary/${formattedDate}`)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("API Error:", err));
  }, [formattedDate]);

  // Identify department based on stageName
  const getDepartment = (stageName = "") => {
    const name = stageName.toUpperCase();
    if (name.includes("HC_") || name.includes("HARDCOAT")) return "HC Department";
    if (name.includes("ARC_")) return "ARC Department";
    if (name.includes("TS_")) return "TS Department";
    if (name.includes("DS_")) return "DS Department";
    return "Other Department";
  };

  // Group → Hour → Department → OrderNo
  const grouped = data.reduce((acc, item) => {
    const hour = item.hour || "Unknown";
    const dept = getDepartment(item.stageName || item.stagename);
    const order = item.g_OrderNo || "Unknown";

    if (!acc[hour]) acc[hour] = {};
    if (!acc[hour][dept]) acc[hour][dept] = {};
    if (!acc[hour][dept][order]) acc[hour][dept][order] = [];

    acc[hour][dept][order].push(item);
    return acc;
  }, {});

  // Toggle helpers
  const toggleHour = (hour) =>
    setExpandedHours((prev) => ({ ...prev, [hour]: !prev[hour] }));

  const toggleDept = (hour, dept) => {
    const key = `${hour}-${dept}`;
    setExpandedDepartments((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleOrder = (hour, dept, order) => {
    const key = `${hour}-${dept}-${order}`;
    setExpandedOrders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-2xl shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-500" />
          Rework Summary
        </h1>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border rounded-lg px-3 py-2 text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      {/* No Data */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center text-gray-500 italic py-6">
          No records found for {selectedDate}
        </div>
      ) : (
        Object.keys(grouped)
          .sort((a, b) => b - a)
          .map((hour) => (
            <div
              key={hour}
              className="border rounded-xl mb-4 bg-gray-50 hover:bg-gray-100 transition"
            >
              {/* Hour Header */}
              <button
                onClick={() => toggleHour(hour)}
                className="w-full flex justify-between items-center p-4 text-left text-lg font-semibold text-gray-800"
              >
                <div className="flex items-center gap-2">
                  {expandedHours[hour] ? (
                    <ChevronDown className="w-5 h-5 text-blue-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  )}
                  Hour {hour}
                </div>
                <span className="text-sm text-gray-500">
                  {Object.keys(grouped[hour]).length} departments
                </span>
              </button>

              {/* Expand Hour */}
              <AnimatePresence>
                {expandedHours[hour] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-3"
                  >
                    {/* Departments */}
                    {Object.keys(grouped[hour]).map((dept) => (
                      <div key={dept} className="mb-3">
                        {/* Department Header */}
                        <button
                          onClick={() => toggleDept(hour, dept)}
                          className="flex justify-between w-full text-left font-semibold text-gray-700 hover:text-gray-900"
                        >
                          <div className="flex items-center gap-2">
                            {expandedDepartments[`${hour}-${dept}`] ? (
                              <ChevronDown className="w-4 h-4 text-green-500" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            )}
                            {dept}
                          </div>
                          <span className="text-sm text-gray-500">
                            {Object.keys(grouped[hour][dept]).length} orders
                          </span>
                        </button>

                        {/* Expand Department */}
                        <AnimatePresence>
                          {expandedDepartments[`${hour}-${dept}`] && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="ml-6 mt-2"
                            >
                              {/* Orders */}
                              {Object.keys(grouped[hour][dept]).map((order) => (
                                <div key={order} className="mb-2">
                                  {/* Order Header */}
                                  <button
                                    onClick={() =>
                                      toggleOrder(hour, dept, order)
                                    }
                                    className="flex justify-between w-full text-left text-gray-700 hover:text-gray-900"
                                  >
                                    <div className="flex items-center gap-2">
                                      {expandedOrders[
                                        `${hour}-${dept}-${order}`
                                      ] ? (
                                        <ChevronDown className="w-4 h-4 text-blue-400" />
                                      ) : (
                                        <ChevronRight className="w-4 h-4 text-gray-400" />
                                      )}
                                      G_OrderNo: {order}
                                    </div>
                                    <span className="text-sm text-gray-500">
                                      {grouped[hour][dept][order].length} records
                                    </span>
                                  </button>

                                  {/* Expand Orders */}
                                  <AnimatePresence>
                                    {expandedOrders[
                                      `${hour}-${dept}-${order}`
                                    ] && (
                                      <motion.table
                                        initial={{
                                          opacity: 0,
                                          height: 0,
                                        }}
                                        animate={{
                                          opacity: 1,
                                          height: "auto",
                                        }}
                                        exit={{
                                          opacity: 0,
                                          height: 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="ml-6 mt-2 w-full text-sm border-collapse bg-white shadow rounded-lg"
                                      >
                                        <thead>
                                          <tr className="bg-gray-200 text-left text-gray-600 uppercase text-xs">
                                            <th className="p-2">Stage Name</th>
                                            <th className="p-2">Reissued</th>
                                            <th className="p-2">Delivered</th>
                                            <th className="p-2">Status</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {grouped[hour][dept][order].map(
                                            (item, idx) => (
                                              <tr
                                                key={idx}
                                                className="border-b hover:bg-gray-50 transition"
                                              >
                                                <td className="p-2">
                                                  {item.stageName ||
                                                    item.stagename}
                                                </td>
                                                <td className="p-2">
                                                  {item.isReissued ??
                                                    item.isreissued}
                                                </td>
                                                <td className="p-2">
                                                  {item.isDelivered ??
                                                    item.isdelivered}
                                                </td>
                                                <td
                                                  className={`p-2 font-semibold ${
                                                    (item.reworkStatus ??
                                                      item.ReworkStatus) ===
                                                    "Fail"
                                                      ? "text-red-600"
                                                      : (item.reworkStatus ??
                                                          item.ReworkStatus) ===
                                                        "Pending"
                                                      ? "text-orange-500"
                                                      : "text-green-600"
                                                  }`}
                                                >
                                                  {item.reworkStatus ??
                                                    item.ReworkStatus ??
                                                    "—"}
                                                </td>
                                              </tr>
                                            )
                                          )}
                                        </tbody>
                                      </motion.table>
                                    )}
                                  </AnimatePresence>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
      )}
    </div>
  );
};

export default ReworkSummary;


