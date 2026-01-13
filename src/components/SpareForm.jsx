import { useState, useEffect } from 'react';

export default function SpareForm() {
  const [formData, setFormData] = useState({
    date: '',
    sourceOfPurchase: '',
    category: '',
    itemsDescription: '',
    partCode: '',
    localImported: '',
    quantity: 0,
    rate: 0,
    totalValue: 0,
    department: '',
    machineType: '',
    machineNumber: 0,
    timeOfBreakdown: '',
    timeOfRestart: '',
    durationOfBreakdown: '',
    reasonOfBreakdown: '',
    actionTaken: ''
  });

  const [itemsOptions, setItemsOptions] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });



    
    // Show dropdown for Items Description only when typing in that input
    if (name === 'itemsDescription') {
      if (value.length > 0) {
        fetchItems(value);
      } else {
        setItemsOptions([]);
        setIsDropdownVisible(false);
      }
    }
  };

  const handleQuantityChange = (e) => {
        const { name, value } = e.target;
        const qty = Number(value); // Convert quantity to a number
        // Calculate total value based on the updated quantity and the current rate
        const rate = Number(formData.rate); // Get current rate from formData
        const total = qty * rate; // Calculate total value
        setFormData({
        ...formData,
        quantity:qty,
        totalValue: total,
        });
    };

  const fetchItems = async (query) => {
    try {
      const response = await fetch(`http://10.208.183.20:5127/api/Product/search?query=${query}`);
      const data = await response.json();
      setItemsOptions(data); // Assuming data is an array of items
    //   console.log(data);
    //   console.log(itemsOptions);
      setIsDropdownVisible(true);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const handleItemSelect = (item) => {
    console.log(item);
    setFormData({
      ...formData,
      itemsDescription: item.partName, // Set selected item as the description
      partCode: item.partNumber,
      rate:item.rate,
      department:item.departmentName,
      category:item.category   
    });
    setItemsOptions([]); // Clear options after selection
    setIsDropdownVisible(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('http://localhost:5000/api/SpareConsumptions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert('Data submitted successfully');
      // Reset form data
      setFormData({
        date: '',
        sourceOfPurchase: '',
        category: '',
        itemsDescription: '',
        partCode: '',
        localImported: '',
        quantity: 0,
        rate: 0,
        totalValue: 0,
        department: '',
        machineType: '',
        machineNumber: 0,
        timeOfBreakdown: '',
        timeOfRestart: '',
        durationOfBreakdown: '',
        reasonOfBreakdown: '',
        actionTaken: ''
      });
    } else {
      alert('Failed to submit data');
    }
  };

  return (
    <>
      <div className="max-w-lg mx-auto p-6 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Source of Purchase</label>
            <input
              type="text"
              name="sourceOfPurchase"
              value={formData.sourceOfPurchase}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Items Description</label>
            <input
              type="text"
              name="itemsDescription"
              value={formData.itemsDescription}
              onChange={handleChange}
              onFocus={() => setIsDropdownVisible(true)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
            {isDropdownVisible && itemsOptions.length > 0 && (
              <ul className="border border-gray-300 bg-white z-10 max-h-48 overflow-y-auto">
                {itemsOptions.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => handleItemSelect(item)}
                    className="p-2 cursor-pointer hover:bg-gray-200"
                  >
                    {item.partName}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Part Code</label>
            <input
              type="text"
              name="partCode"
              value={formData.partCode}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Local/Imported</label>
            <input
              type="text"
              name="localImported"
              value={formData.localImported}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleQuantityChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Rate</label>
            <input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Total Value</label>
            <input
              type="number"
              name="totalValue"
              value={formData.totalValue}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Machine Type</label>
            <input
              type="text"
              name="machineType"
              value={formData.machineType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Machine Number</label>
            <input
              type="number"
              name="machineNumber"
              value={formData.machineNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Time of Breakdown</label>
            <input
              type="text"
              name="timeOfBreakdown"
              value={formData.timeOfBreakdown}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Time of Restart</label>
            <input
              type="text"
              name="timeOfRestart"
              value={formData.timeOfRestart}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Duration of Breakdown</label>
            <input
              type="text"
              name="durationOfBreakdown"
              value={formData.durationOfBreakdown}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Reason of Breakdown</label>
            <input
              type="text"
              name="reasonOfBreakdown"
              value={formData.reasonOfBreakdown}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium">Action Taken</label>
            <input
              type="text"
              name="actionTaken"
              value={formData.actionTaken}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
