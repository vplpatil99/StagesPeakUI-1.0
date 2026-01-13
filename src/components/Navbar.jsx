import React, { useState } from 'react';
import logo from '../assets/images/logo.png';
import userImage from '../assets/images/user.png'; // Replace with the path to your user image
import { Link, NavLink } from 'react-router-dom';

const Sidebar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isStagesSubMenuOpen, setIsStagesSubMenuOpen] = useState(false);
    const [isStockSubMenuOpen, setIsStockSubMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [username, setUsername] = useState("JohnDoe"); // Replace with actual username logic if needed

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const toggleStagesSubMenu = () => setIsStagesSubMenuOpen(!isStagesSubMenuOpen);
    const toggleStockSubMenu = () => setIsStockSubMenuOpen(!isStockSubMenuOpen);
    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    const linkClass = ({ isActive }) =>
        isActive
            ? 'text-white bg-indigo-700 hover:bg-indigo-600 rounded-md px-3 py-2'
            : 'text-gray-300 hover:bg-indigo-600 hover:text-white rounded-md px-3 py-2';

    return (
        <div className="flex">
            {/* Logo and Title outside the sidebar at the top-left corner */}
            <div
                onClick={toggleSidebar}
                className="fixed top-0 left-0 flex items-center p-4 cursor-pointer bg-white-800"
                title="Toggle Sidebar">
                <img className="h-10 w-auto mr-2" src={logo} alt="OptiTrack Logo" />
                <span className="text-black text-2xl font-bold">OptiTrack</span>
            </div>

                            {/* Login Section */}
            <div className="fixed top-4 right-4 p-4 flex items-center space-x-2">
                    <img
                        src={userImage}
                        alt="User"
                        className="h-12 w-12 rounded-full border-2 border-indigo-600 cursor-pointer"
                        onClick={toggleDropdown}
                    />
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-40 w-48 bg-white border rounded shadow-lg z-50">
                            <div className="px-4 py-2 text-gray-700 hover:bg-indigo-100 cursor-pointer">Profile</div>
                            <div className="px-4 py-2 text-gray-700 hover:bg-indigo-100 cursor-pointer">Settings</div>
                            <div className="border-t" />
                            <div
                                className="px-4 py-2 text-gray-700 hover:bg-indigo-100 cursor-pointer"
                                onClick={() => {
                                    // Add logout logic here
                                    console.log("Logout clicked");
                                }}
                            >
                                Logout
                            </div>
                        </div>
                    )}
                </div>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full bg-indigo-800 p-5 w-64 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* Logo and Title inside the sidebar */}
                <div
                    onClick={toggleSidebar}
                    className="fixed top-0 left-0 flex items-center p-4 cursor-pointer bg-indigo-800"
                    title="Toggle Sidebar"
                >
                    <img className="h-10 w-auto mr-2" src={logo} alt="OptiTrack Logo" />
                    <span className="text-white text-2xl font-bold">OptiTrack</span>
                </div>

                {/* Menu Links */}
                <nav className="flex flex-col space-y-4 mt-16"> {/* Added mt-16 to move links below the logo */}
                    <NavLink to="/" className={linkClass}>Home</NavLink>

                    {/* Stages with Submenu */}
                    <div>
                        <button onClick={toggleStagesSubMenu} className="text-gray-300 hover:bg-indigo-600 hover:text-white rounded-md px-3 py-2 w-full text-left">
                            Stages Completion
                        </button>
                        {isStagesSubMenuOpen && (
                            <div className="ml-4 flex flex-col space-y-2">
                                <NavLink to="/Stages" className={linkClass}>Stages Wise Analysis Report</NavLink>
                                <NavLink to='/Checking' className={linkClass}>Checking</NavLink>
                                <NavLink to='/Rework' className={linkClass}>Rework</NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink to="/Defect" className={linkClass}>Defect</NavLink>
                    {/* <NavLink to="/Spare" className={linkClass}>Spare</NavLink> */}
                    {/* <NavLink to="/Product" className={linkClass}>Product</NavLink> */}

                    {/* Stock with Submenu */}
                    <div>
                        <button onClick={toggleStockSubMenu} className="text-gray-300 hover:bg-indigo-600 hover:text-white rounded-md px-3 py-2 w-full text-left">
                            Stock
                        </button>
                        {isStockSubMenuOpen && (
                            <div className="ml-4 flex flex-col space-y-2">
                                <NavLink to="/StockSS" className={linkClass}>StockSS</NavLink>
                                <NavLink to="/StockSB" className={linkClass}>StockSB</NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink to="/UrgentOrder" className={linkClass}>UrgentOrder</NavLink>
                    <NavLink to="/Query" className={linkClass}>Query</NavLink>

                    <NavLink to="/about" className={linkClass}>About</NavLink>
                </nav>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-4 ml-64 relative">

            </div>
        </div>
    );
};

export default Sidebar;
