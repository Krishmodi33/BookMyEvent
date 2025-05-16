import React, { useState, useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

// MUI Icons
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import { DarkModeContext } from '../context/darkModeContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userType, setUserType] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { currentUser, logout } = useContext(AuthContext);
  const { darkMode } = useContext(DarkModeContext);
  const location = useLocation();

  useEffect(() => {
    if (currentUser?.uid) {
      fetchUserData();
    }
    
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentUser, scrolled]);

  useEffect(() => {
    // Close mobile menu when changing routes
    setMenuOpen(false);
  }, [location]);

  const fetchUserData = async () => {
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const userDoc = await getDoc(userRef);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        setUserType(userData.accType);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Define navigation links based on user authentication
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: currentUser ? `/dashboard/StudentDashboard/${currentUser?.uid || ''}` : '/login' },
    { name: 'Colleges', path: '/college' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-neutral-900 shadow-md py-2' : 'bg-transparent py-4'
      } dark:bg-neutral-900 dark:text-white`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-light to-accent-light text-transparent bg-clip-text">
            BookMyEvent
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                location.pathname === link.path 
                  ? 'text-primary font-semibold' 
                  : 'text-neutral-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Buttons / User Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {currentUser ? (
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-full hover:bg-neutral-800 transition-colors">
                <NotificationsNoneIcon />
              </button>
              
              <div className="relative group">
                <button className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-neutral-800 transition-colors">
                  <AccountCircleOutlinedIcon />
                  <span className="text-sm font-medium">
                    {currentUser.displayName || 'User'}
                  </span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-neutral-800 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-neutral-200 hover:bg-neutral-700">
                    Profile
                  </Link>
                  <Link to={`/dashboard/${userType}/${currentUser.uid}`} className="block px-4 py-2 text-sm text-neutral-200 hover:bg-neutral-700">
                    Dashboard
                  </Link>
                  <Link to="/registered-events" className="block px-4 py-2 text-sm text-neutral-200 hover:bg-neutral-700">
                    My Events
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-neutral-700"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link 
                to="/login" 
                className="btn btn-secondary text-sm px-5 py-2"
              >
                Log in
              </Link>
              <Link 
                to="/signup" 
                className="btn btn-primary text-sm px-5 py-2"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-md hover:bg-neutral-800 transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-neutral-900 shadow-lg transition-all duration-300 ${
        menuOpen ? 'max-h-screen py-4' : 'max-h-0 overflow-hidden py-0'
      }`}>
        <div className="container mx-auto px-4 flex flex-col">
          <nav className="flex flex-col space-y-4 mb-6 pb-6 border-b border-neutral-700">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base py-2 ${
                  location.pathname === link.path 
                    ? 'text-primary font-semibold' 
                    : 'text-neutral-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          {currentUser ? (
            <div className="flex flex-col space-y-4">
              <Link to="/profile" className="flex items-center py-2 space-x-3">
                <AccountCircleOutlinedIcon />
                <span>Profile</span>
              </Link>
              <Link to={`/dashboard/${userType}/${currentUser.uid}`} className="py-2">Dashboard</Link>
              <Link to="/registered-events" className="py-2">My Events</Link>
              <button 
                onClick={handleLogout}
                className="py-2 text-left text-red-600"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-col space-y-3">
              <Link 
                to="/login" 
                className="btn btn-secondary text-center py-2.5"
              >
                Log in
              </Link>
              <Link 
                to="/signup" 
                className="btn btn-primary text-center py-2.5"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar; 