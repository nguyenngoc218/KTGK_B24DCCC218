import React from 'react';
import {Link, NavLink} from "react-router-dom";

const Navbar = ()=>{
    return (
        <nav className="bg-blue-600 text-white shadow-lg"> 
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-2xl">Blog Management</span>
                </div>
                <span className="text-2xl font-bold">Blog</span>
              </Link>
              <div className="flex space-x-6">
                <NavLink 
                  to="/" 
                  end
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-lg transition ${isActive ? 'bg-white text-blue-600 font-semibold' : 'hover:bg-blue-500'}`
                  }
                >
                Trang chủ
                </NavLink>
                <NavLink 
                  to="/create"
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-lg transition ${isActive ? 'bg-white text-blue-600 font-semibold' : 'hover:bg-blue-500'}`
                  }
                >
                  Viết bài mới
                </NavLink>
              </div>
            </div>
          </div>
        </nav>
      );
}

export default Navbar;