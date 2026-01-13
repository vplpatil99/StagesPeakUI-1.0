import { useEffect, useState } from "react";
import axios from "axios";

export default function UrgentOrder() {
  // Get today's date in yyyy-MM-dd format
  const getToday = () => new Date().toISOString().split("T")[0];

  const [selectedDate, setSelectedDate] = useState(getToday());
  const [selectedUser, setSelectedUser] = useState("ALL");
  const [selectedParty, setSelectedParty] = useState("ALL");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGOrderNo, setSelectedGOrderNo] = useState(null);
  const [stagesData, setStagesData] = useState([]);

  // Fetch urgent orders
  const fetchData = async (date) => {
    setLoading(true);
    setError("");
    try {
      const apiDate = date.replaceAll("-", "");
      const res = await fetch(`http://10.208.183.20:5127/api/UrgentOrders/${apiDate}`);
      if (!res.ok) throw new Error("Failed to fetch data");
      const result = await res.json();
      setData(result);
      setSelectedUser("ALL");
      setSelectedParty("ALL");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(selectedDate);
  }, [selectedDate]);

  // Unique users & parties
  const users = ["ALL", ...new Set(data.map(d => d.userName).filter(Boolean))];

  // Parties filtered by selected user
  const parties = [
    "ALL",
    ...new Set(
      data
        .filter(d => selectedUser === "ALL" || d.userName === selectedUser)
        .map(d => d.party_Code)
        .filter(Boolean)
    )
  ];

  // Filtered data based on user & party
  const filteredData = data.filter(row => {
    const userMatch = selectedUser === "ALL" || row.userName === selectedUser;
    const partyMatch = selectedParty === "ALL" || row.party_Code === selectedParty;
    return userMatch && partyMatch;
  });

  // Fetch stages for modal
  const fetchStagesData = async (gOrderNo) => {
    try {
      const response = await axios.get(`http://10.208.183.20:5127/api/StagesCompleted/${gOrderNo}`);
      setStagesData(response.data);
    } catch (error) {
      console.error("Error fetching stages data:", error);
      setStagesData([]);
    }
  };

  const handleOpenModal = (gOrderNo) => {
    setSelectedGOrderNo(gOrderNo);
    setModalOpen(true);
    fetchStagesData(gOrderNo);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedGOrderNo(null);
    setStagesData([]);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Urgent Orders</h2>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-4 items-center">
        {/* Date */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>

        {/* User */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">User:</label>
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            {users.map(user => (
              <option key={user} value={user}>{user}</option>
            ))}
          </select>
        </div>

        {/* Party */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Party:</label>
          <select
            value={selectedParty}
            onChange={(e) => setSelectedParty(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            {parties.map(party => (
              <option key={party} value={party}>{party}</option>
            ))}
          </select>
        </div>

        {/* Total count */}
        <div className="ml-auto font-semibold text-gray-700">
          Total Orders: {filteredData.length}
        </div>
      </div>

      {/* Status */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Table */}
      {!loading && filteredData.length > 0 && (
        <div className="overflow-auto">
          <table className="border w-full text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-2 py-1">User</th>
                <th className="border px-2 py-1">Party Code</th>
                <th className="border px-2 py-1">G Order No</th>
                <th className="border px-2 py-1">Lens Type</th>
                <th className="border px-2 py-1">Coat Color</th>
                <th className="border px-2 py-1">Current Stage</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="border px-2 py-1">{row.userName}</td>
                  <td className="border px-2 py-1">{row.party_Code}</td>
                  <td
                    className="border px-2 py-1 font-semibold text-blue-600 cursor-pointer hover:underline"
                    onClick={() => handleOpenModal(row.g_orderNo)}
                  >
                    {row.g_orderNo}
                  </td>
                  <td className="border px-2 py-1">{row.lens_Type}</td>
                  <td className="border px-2 py-1">{row.coatColor || "-"}</td>
                  <td className="border px-2 py-1">{row.currentStage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && filteredData.length === 0 && (
        <p className="text-gray-600">No urgent orders found.</p>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-2/3 max-h-[90vh] overflow-auto">
            <h3 className="text-xl font-semibold mb-4">
              Stages for GOrderNo: {selectedGOrderNo}
            </h3>

            <table className="min-w-full bg-white border border-gray-300 text-sm">
              <thead className="bg-gray-200">
                <tr>
                  <th className="py-2 px-4 border-b">Stage Name</th>
                  <th className="py-2 px-4 border-b">Completion Time</th>
                  <th className="py-2 px-4 border-b">Stage Number</th>
                  <th className="py-2 px-4 border-b">User Name</th>
                </tr>
              </thead>
              <tbody>
                {stagesData.length > 0 ? (
                  stagesData.map((stage, index) => (
                    <tr key={index} className="hover:bg-gray-100">
                      <td className="py-2 px-4 border-b">{stage.stageName}</td>
                      <td className="py-2 px-4 border-b">{stage.completionTime}</td>
                      <td className="py-2 px-4 border-b">{stage.stageNumber}</td>
                      <td className="py-2 px-4 border-b">{stage.userName}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-gray-500">
                      No stages found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="text-right mt-4">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handleCloseModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}