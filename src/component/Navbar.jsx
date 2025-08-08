import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { motion } from 'framer-motion';
import logo from '../assets/logo.jpg';
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {
  const { logOut, user } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then((result) => {
        console.log('sign out', result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Animation variants for links
  const linkVariants = {
    hover: {
      scale: 1.1,
      color: '#1E40AF', // Matches text-blue-800
      transition: { duration: 0.2 },
    },
  };

  const links = (
    <>
      <motion.li
        className="text-black font-bold text-xl"
        whileHover="hover"
        variants={linkVariants}
      >
        <NavLink
          className={({ isActive }) =>
            isActive ? 'text-blue-700 underline' : null
          }
          to="/"
        >
          Home
        </NavLink>
      </motion.li>

      {user ? (
        <motion.li
          whileHover="hover"
          variants={linkVariants}
        >
          <button className='text-black font-bold text-xl'onClick={handleLogout} >Log out </button>
        </motion.li>     
      ) : (
        <>
          <motion.li
            className="text-black font-bold text-xl"
            whileHover="hover"
            variants={linkVariants}
          >
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? 'underline text-blue-800 text-xl'
                  : 'text-black font-bold text-xl'
              }
              to="/login"
            >
              Login
            </NavLink>
          </motion.li>
          <motion.li
            className="text-black font-bold text-xl"
            whileHover="hover"
            variants={linkVariants}
          >
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? 'underline text-blue-800 text-xl'
                  : 'text-black font-bold text-xl'
              }
              to="/register"
            >
              Register
            </NavLink>
          </motion.li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar sticky top-0 backdrop-blur-sm mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow list-none"
          >
            {links}
            {user && (
              <li>
                <Link to="/companyDetails/profile" className="text-black font-bold text-xl">
                  Profile
                </Link>
              </li>
            )}
          </ul>
        </div>
        <img className="w-16 h-10" src={logo} alt="JobQuest Logo" />
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu gap-6 menu-horizontal px-1 list-none">
          {links}
          {user && user.email && (
            <li>
              <div className="avatar">
                <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                  <Link to="/companyDetails/profile">
                    <img
                      className="rounded-full"
                      src={user.photoURL}
                      alt={user.displayName || 'User Profile'}
                    />
                  </Link>
                </div>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;