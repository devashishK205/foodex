import React, { useState, useEffect } from 'react';
import { MapPin, User, LogOut, ChevronDown, ChevronRight, Navigation } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../../store/userSlice';
import { serverUrl } from '../../utils/config';

const Navbar = () => {
  const { userdata } = useSelector(state => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [location, setLocation] = useState('Fetching location...');
  const [showDropdown, setShowDropdown] = useState(false);

  // Fetch Live Location using browser Geolocation and free Nominatim API
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            
            const address = data.address;
            let shortLocation = 'Current Location';
            
            if (address) {
                shortLocation = address.suburb || address.city || address.town || address.village || address.state || 'Current Location';
                if (address.road) {
                    shortLocation = `${address.road}, ${shortLocation}`;
                }
            }
            setLocation(shortLocation);
          } catch (error) {
            setLocation('Location unavailable');
          }
        },
        (error) => {
          setLocation('Location disabled');
        }
      );
    } else {
      setLocation('Geolocation not supported');
    }
  }, []);

  const handleLogout = () => {
    // Ping backend to clear cookie safely
    fetch(`${serverUrl}/api/auth/signout`, { credentials: 'include' }).catch(err => console.log(err));

    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 px-4 md:px-8 h-[72px] flex items-center justify-between font-sans shadow-sm">
      
      {/* Left side: Logo & Location */}
      <div className="flex items-center gap-4 md:gap-8">
        <h1 
          className="text-3xl font-bold tracking-tight text-black cursor-pointer flex-shrink-0" 
          onClick={() => navigate('/home')}
        >
          FooDeX
        </h1>
        
        <div className="hidden lg:flex items-center gap-2 bg-[#eeeeee] hover:bg-[#e2e2e2] transition px-4 py-2.5 rounded-full cursor-pointer max-w-sm">
          <MapPin size={20} className="text-black shrink-0" />
          <span className="text-sm font-medium text-black truncate max-w-[200px]">
            {location}
          </span>
          <ChevronDown size={16} className="text-gray-600 shrink-0 ml-1" />
        </div>
      </div>

      {/* Mobile Location Badge (Optional alternative for smaller screens) */}
      <div className="lg:hidden flex items-center bg-[#eeeeee] px-3 py-2 rounded-full max-w-[140px]">
         <Navigation size={14} className="text-black shrink-0 mr-1.5" />
         <span className="text-xs font-semibold text-black truncate">{location}</span>
      </div>

      {/* Right side: User Dropdown */}
      <div className="relative">
        <button 
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 md:gap-3 hover:bg-gray-50 p-1.5 md:p-2 rounded-full transition"
        >
          <div className="bg-black text-white w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base border border-gray-200">
            {userdata?.fullName ? userdata.fullName.charAt(0).toUpperCase() : <User size={20} />}
          </div>
          <span className="hidden md:block font-medium text-black text-sm max-w-[120px] truncate">
            {userdata?.fullName || 'User'}
          </span>
          <ChevronDown size={16} className={`text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 overflow-hidden font-sans">
            
            {/* Header info */}
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
              <p className="font-semibold text-black truncate text-sm">{userdata?.fullName}</p>
              <p className="text-sm text-gray-500 truncate mt-0.5">{userdata?.email}</p>
              <div className="mt-2.5 inline-block px-2.5 py-1 text-[10px] font-bold bg-black text-white rounded-[4px] uppercase tracking-wider">
                {userdata?.role || 'Guest'}
              </div>
            </div>
            
            <div className="p-2">
              <button className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-black hover:bg-gray-100 rounded-lg transition">
                <div className="flex items-center gap-3">
                  <User size={18} className="text-gray-600" />
                  Account settings
                </div>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
            </div>

            <div className="p-2 border-t border-gray-100">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <LogOut size={18} />
                Sign out
              </button>
            </div>

          </div>
        )}
      </div>

    </nav>
  );
};

export default Navbar;
