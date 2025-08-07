import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredContent, setFilter } from '../features/education/educationSlice';

// A reusable Modal component
const ContentModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-11/12 md:w-2/3 lg:w-1/2 max-w-4xl" onClick={e => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
        {item.type === 'video' ? (
          <div className="aspect-w-16 aspect-h-9 bg-black rounded-md">
            <iframe
              src={item.source}
              title={item.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        ) : (
          <p className="text-gray-700 whitespace-pre-wrap">{item.source}</p>
        )}
        <button onClick={onClose} className="mt-6 bg-emerald-600 text-white font-bold py-2 px-4 rounded hover:bg-emerald-700">
          Close
        </button>
      </div>
    </div>
  );
};

const EducationPage = () => {
  const dispatch = useDispatch();
  const content = useSelector(selectFilteredContent);
  const currentFilter = useSelector(state => state.education.filter);
  const [selectedItem, setSelectedItem] = useState(null);

  const getButtonClass = (filter) => {
    return currentFilter === filter
      ? "bg-green-600 text-white"
      : "bg-gray-200 text-gray-800 hover:bg-gray-300";
  };

  // This function will be called when the new button is clicked
  const handleAiTutorClick = () => {
    alert('This feature is coming soon and will be powered by a real AI!');
  };

  return (
    <div className="space-y-8">
      <ContentModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      {/* --- MODIFIED FILTER SECTION --- */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Resource Library</h2>
        <div className="flex justify-center flex-wrap gap-4 mb-6">
          {/* Filer Buttons */}
          <button onClick={() => dispatch(setFilter('all'))} className={`font-bold py-2 px-4 rounded transition-colors ${getButtonClass('all')}`}>All</button>
          <button onClick={() => dispatch(setFilter('video'))} className={`font-bold py-2 px-4 rounded transition-colors ${getButtonClass('video')}`}>Videos</button>
          <button onClick={() => dispatch(setFilter('article'))} className={`font-bold py-2 px-4 rounded transition-colors ${getButtonClass('article')}`}>Articles</button>
          
          {/* AI Tutor Button */}
          <button 
            onClick={handleAiTutorClick} 
            className="flex items-center gap-2 font-bold py-2 px-4 rounded transition-colors bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
          >
            <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            AI Tutor
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.map(item => (
            <div key={item.id} className="bg-gray-50 border border-gray-200 p-6 rounded-lg shadow-sm flex flex-col cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedItem(item)}>
              <span className={`inline-block text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full mb-2 self-start ${item.type === 'video' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm flex-grow">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationPage;