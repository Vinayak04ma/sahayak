// import React, { useState } from 'react';
// import { Routes, Route, Link, NavLink } from 'react-router-dom';
// import DashboardPage from './pages/DashboardPage';
// import MarketplacePage from './pages/MarketplacePage';
// import FinancePage from './pages/FinancePage';
// import EducationPage from './pages/EducationPage';
// import CalendarPage from './pages/CalenderPage';

// function App() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Use NavLink for active styling
//   const navLinkClasses = ({ isActive }) => 
//     `block px-4 py-2 rounded transition-colors ${isActive ? 'bg-green-700' : 'hover:bg-green-700'}`;

//   return (
//     <div className="min-h-screen bg-gray-100 font-sans">
//       {/* Main Navigation */}
//       <nav className="bg-green-600 text-white p-4 shadow-md sticky top-0 z-10">
//         <div className="container mx-auto flex justify-between items-center">
//           <Link to="/" className="text-xl font-bold">Gramin Sahayak</Link>
          
//           {/* Desktop Menu */}
//           <div className="hidden md:flex gap-2">
//             <NavLink to="/" className={navLinkClasses}>Dashboard</NavLink>
//             <NavLink to="/marketplace" className={navLinkClasses}>Marketplace</NavLink>
//             <NavLink to="/calendar" className={navLinkClasses}>Calendar</NavLink>
//             <NavLink to="/finance" className={navLinkClasses}>Finance</NavLink>
//             <NavLink to="/education" className={navLinkClasses}>Education</NavLink>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
//               {/* Hamburger Icon */}
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
//             </button>
//           </div>
//         </div>
        
//         {/* Mobile Menu Dropdown */}
//         {isMenuOpen && (
//           <div className="md:hidden mt-4">
//             <NavLink to="/" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
//             <NavLink to="/marketplace" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Marketplace</NavLink>
//             <NavLink to="/calendar" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Calendar</NavLink>
//             <NavLink to="/finance" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Finance</NavLink>
//             <NavLink to="/education" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Education</NavLink>
//           </div>
//         )}
//       </nav>

//       {/* Page Content */}
//       <main className="container mx-auto p-4 md:p-6">
//         <Routes>
//           <Route path="/" element={<DashboardPage />} />
//           <Route path="/marketplace" element={<MarketplacePage />} />
//           <Route path="/calendar" element={<CalendarPage />} />
//           <Route path="/finance" element={<FinancePage />} />
//           <Route path="/education" element={<EducationPage />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;
// src/App.jsx
// src/App.jsx

// src/App.jsx

import React from 'react';
import { Routes, Route, Outlet, NavLink } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import MarketplacePage from './pages/MarketplacePage';
import FinancePage from './pages/FinancePage';
import EducationPage from './pages/EducationPage';
import CalendarPage from './pages/CalenderPage';
import LoginPage from './pages/LoginPage';

const AppLayout = () => {
  const auth = useAuth();

  // Updated styles to match the login page theme
  const navLinkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-green-100 text-green-700' // Active link style
        : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900' // Inactive link style
    }`;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* --- STYLES UPDATED TO MATCH LOGIN PAGE --- */}
      <nav className="bg-white text-gray-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Left Side: Title and Page Links */}
            <div className="flex items-center space-x-8">
              {/* Title style now matches the login page */}
              <h1 className="text-3xl font-bold text-green-600">Gramin Sahayak</h1>
              <div className="hidden md:flex items-center space-x-2">
                <NavLink to="/" className={navLinkClasses}>Dashboard</NavLink>
                <NavLink to="/marketplace" className={navLinkClasses}>Marketplace</NavLink>
                <NavLink to="/calendar" className={navLinkClasses}>Calendar</NavLink>
                <NavLink to="/finance" className={navLinkClasses}>Finance</NavLink>
                <NavLink to="/education" className={navLinkClasses}>Education</NavLink>
              </div>
            </div>

            {/* Right Side: Logout Button */}
            <div className="flex items-center">
              {/* Button style now matches the login page button */}
              <button onClick={auth.logout} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md text-sm transition-colors">
                Logout
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="finance" element={<FinancePage />} />
        <Route path="education" element={<EducationPage />} />
      </Route>
    </Routes>
  );
}
    
export default App;