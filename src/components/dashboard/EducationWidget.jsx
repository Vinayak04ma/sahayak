// src/components/dashboard/EducationWidget.jsx
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import DashboardWidget from "../common/DashboardWidget";

const EducationWidget = () => {
  const allContent = useSelector(state => state.education.content);

  // useMemo ensures we get a new random tip only when the content changes, not on every render.
  const randomTip = useMemo(() => {
    if (allContent.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * allContent.length);
    return allContent[randomIndex];
  }, [allContent]);

  return (
    <DashboardWidget title="Tip of the Day">
      {randomTip ? (
        <div className="flex flex-col h-full">
          <p className="text-gray-700 font-semibold flex-grow">{randomTip.title}</p>
          <Link to="/education" className="font-bold text-green-600 hover:text-green-800 self-start mt-4">
            Learn More &rarr;
          </Link>
        </div>
      ) : (
        <p className="text-gray-600">No tips available.</p>
      )}
    </DashboardWidget>
  );
};

export default EducationWidget;