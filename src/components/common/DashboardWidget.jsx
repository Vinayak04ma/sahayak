const DashboardWidget = ({ title, children, className }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-4 flex flex-col ${className}`}>
      <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
};

export default DashboardWidget;