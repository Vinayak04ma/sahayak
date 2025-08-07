// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { selectAllItems, addItem, removeItem, updateItem } from '../features/inventory/inventorySlice';

// const MarketplacePage = () => {
//   const inventoryItems = useSelector(selectAllItems);
//   const dispatch = useDispatch();

//   // --- Local state for the "Add Item" form ---
//   const [itemName, setItemName] = useState('');
//   const [quantity, setQuantity] = useState('');

//   // --- PART 1: State for tracking the item being edited ---
//   const [editingId, setEditingId] = useState(null); // ID of the item being edited
//   const [editFormData, setEditFormData] = useState({ name: '', quantity: '' });

//   const handleAddItem = (e) => {
//     e.preventDefault();
//     if (itemName && quantity) {
//       dispatch(addItem(itemName, Number(quantity), 'kg'));
//       setItemName('');
//       setQuantity('');
//     }
//   };

//   const handleEditClick = (item) => {
//     setEditingId(String(item.id));
//     setEditFormData({ name: item.name, quantity: item.quantity });
//   };
  
//   const handleCancelClick = () => {
//     setEditingId(null);
//   };

//   const handleUpdateSubmit = (e) => {
//     e.preventDefault();
//     dispatch(updateItem({ id: editingId, ...editFormData, quantity: Number(editFormData.quantity) }));
//     setEditingId(null);
//   };

//   // --- PART 2: The handler that updates the state as you type ---
//   // This function is crucial. It takes the input's 'name' and 'value'
//   // and updates the editFormData state on every keystroke.
//   const handleEditFormChange = (e) => {
//     const { name, value } = e.target;
//     setEditFormData({
//       ...editFormData,
//       [name]: value,
//     });
//   };

//   return (
//     <div className="space-y-8">
//       {/* Add New Item Form */}
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-2xl font-bold mb-4">Add to Inventory</h2>
//         <form onSubmit={handleAddItem} className="flex flex-col md:flex-row gap-4 items-end">
//           <div className="flex-grow w-full">
//             <label htmlFor="itemName" className="block text-sm font-medium text-gray-700">Commodity Name</label>
//             <input
//               type="text"
//               id="itemName"
//               value={itemName}
//               onChange={(e) => setItemName(e.target.value)}
//               className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
//               placeholder="e.g., Tomatoes"
//             />
//           </div>
//           <div className="flex-grow w-full">
//             <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity (in kg)</label>
//             <input
//               type="number"
//               id="quantity"
//               value={quantity}
//               onChange={(e) => setQuantity(e.target.value)}
//               className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
//               placeholder="e.g., 100"
//             />
//           </div>
//           <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 w-full md:w-auto shrink-0">
//             Add Item
//           </button>
//         </form>
//       </div>

//       {/* Inventory List */}
//       <div className="bg-white p-6 rounded-lg shadow-md">
//         <h2 className="text-2xl font-bold mb-4">My Inventory</h2>
//         <form onSubmit={handleUpdateSubmit}>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commodity</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
//                   <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {inventoryItems.map((item) => (
//                   <tr key={item.id}>
//                     {editingId === item.id ? (
//                       // --- Editing State Row ---
//                       <>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {/* --- PART 3: Connecting the handler to the input --- */}
//                           <input
//                             type="text"
//                             name="name"
//                             value={editFormData.name}
//                             onChange={handleEditFormChange}
//                             className="w-full px-2 py-1 border border-gray-300 rounded-md"
//                           />
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <input
//                             type="number"
//                             name="quantity"
//                             value={editFormData.quantity}
//                             onChange={handleEditFormChange}
//                             className="w-full px-2 py-1 border border-gray-300 rounded-md"
//                           />
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                           <button type="submit" className="text-green-600 hover:text-green-900 mr-4">Save</button>
//                           <button type="button" onClick={handleCancelClick} className="text-gray-600 hover:text-gray-900">Cancel</button>
//                         </td>
//                       </>
//                     ) : (
//                       // --- Normal Display Row ---
//                       <>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.quantity} {item.unit}</td>
//                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                           <button type="button" onClick={() => handleEditClick(item)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
//                           <button type="button" onClick={() => dispatch(removeItem(item.id))} className="text-red-600 hover:text-red-900">Delete</button>
//                         </td>
//                       </>
//                     )}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default MarketplacePage;

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllItems, addItem, removeItem, updateItem } from '../features/inventory/inventorySlice';

const MarketplacePage = () => {
  const inventoryItems = useSelector(selectAllItems);
  const dispatch = useDispatch();

  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: '', quantity: '' });

  const handleAddItem = (e) => {
    e.preventDefault();
    if (itemName && quantity) {
      dispatch(addItem(itemName, Number(quantity), 'kg'));
      setItemName('');
      setQuantity('');
    }
  };

  // LOG 1: Check what happens when you click "Edit"
  const handleEditClick = (item) => {
    console.log("LOG 1: Edit button clicked for item:", item);
    setEditingId(item.id);
    setEditFormData({ name: item.name, quantity: item.quantity });
  };

  const handleCancelClick = () => {
    setEditingId(null);
  };

  // LOG 2: Check if the state is updating as you type
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    console.log(`LOG 2: Typing in input. Name: ${name}, Value: ${value}`);
    setEditFormData({ ...editFormData, [name]: value });
  };

  // LOG 3: Check the data right before you save
  const handleUpdateItem = () => {
    console.log("LOG 3: Save button clicked. Sending this data to Redux:", { id: editingId, ...editFormData });
    if (editFormData.name && editFormData.quantity) {
      dispatch(updateItem({ id: editingId, ...editFormData, quantity: Number(editFormData.quantity) }));
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Add New Item Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* ... The "Add Item" form code is unchanged ... */}
        <h2 className="text-2xl font-bold mb-4">Add to Inventory</h2>
        <form onSubmit={handleAddItem} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-grow w-full">
            <label htmlFor="itemName" className="block text-sm font-medium text-gray-700">Commodity Name</label>
            <input type="text" id="itemName" value={itemName} onChange={(e) => setItemName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., Tomatoes" />
          </div>
          <div className="flex-grow w-full">
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity (in kg)</label>
            <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="e.g., 100" />
          </div>
          <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded-md hover:bg-green-700 w-full md:w-auto shrink-0">Add Item</button>
        </form>
      </div>

      {/* Inventory List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">My Inventory</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commodity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inventoryItems.map((item) => (
                <tr key={item.id}>
                  {editingId === item.id ? (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap"><input type="text" name="name" value={editFormData.name} onChange={handleEditFormChange} className="w-full px-2 py-1 border border-gray-300 rounded-md" /></td>
                      <td className="px-6 py-4 whitespace-nowrap"><input type="number" name="quantity" value={editFormData.quantity} onChange={handleEditFormChange} className="w-full px-2 py-1 border border-gray-300 rounded-md" /></td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button type="button" onClick={handleUpdateItem} className="text-green-600 hover:text-green-900 mr-4">Save</button>
                        <button type="button" onClick={handleCancelClick} className="text-gray-600 hover:text-gray-900">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.quantity} {item.unit}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button type="button" onClick={() => handleEditClick(item)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                        <button type="button" onClick={() => dispatch(removeItem(item.id))} className="text-red-600 hover:text-red-900">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;